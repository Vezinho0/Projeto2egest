const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
// Sirva a pasta atual como estática
app.use(express.static(path.join(__dirname)));
// Sirva a pasta uploads para download de PDFs
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Configuração do Banco de Dados
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'dashboard_energia',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Rota GET para buscar todos os dados formatados
app.get('/api/data', async (req, res) => {
    try {
        const response = {
            energia: { records: [] },
            agua: { records: [] },
            glpCozinha: { records: [] },
            glpEmpilhadeira: { records: [] },
            oleoGerador: { records: [] },
            impressoes: { sectors: [], records: [] },
            metas: { energia: [], agua: [] }
        };

        // Energia
        const [energiaRows] = await pool.query('SELECT * FROM energia ORDER BY ano ASC, mesIdx ASC');
        response.energia.records = energiaRows.map(row => ({
            id: row.id, mes: row.mes, mesIdx: row.mesIdx, ano: row.ano,
            valorRS: parseFloat(row.valorRS), kwh: parseFloat(row.kwh),
            dias: row.dias, rsKwh: parseFloat(row.rsKwh),
            anexo: row.anexo || null
        }));

        // Agua
        const [aguaRows] = await pool.query('SELECT * FROM agua ORDER BY ano ASC, mesIdx ASC');
        response.agua.records = aguaRows.map(row => ({
            id: row.id, mes: row.mes, mesIdx: row.mesIdx, ano: row.ano,
            consumoM3: parseFloat(row.consumoM3), valorRS: parseFloat(row.valorRS),
            dias: row.dias, m3Dia: parseFloat(row.m3Dia), rsPorM3: parseFloat(row.rsPorM3),
            anexo: row.anexo || null
        }));

        // GLP Cozinha
        const [glpCozRows] = await pool.query('SELECT * FROM glp_cozinha ORDER BY data_registro ASC');
        response.glpCozinha.records = glpCozRows.map(row => ({
            id: row.id, data: row.data_registro, empresa: row.empresa,
            nf: row.nf, qtdKg: parseFloat(row.qtdKg), especie: row.especie,
            valorRS: parseFloat(row.valorRS), dias: row.dias, rsPorKg: parseFloat(row.rsPorKg)
        }));

        // GLP Empilhadeira
        const [glpEmpRows] = await pool.query('SELECT * FROM glp_empilhadeira ORDER BY data_registro ASC');
        response.glpEmpilhadeira.records = glpEmpRows.map(row => ({
            id: row.id, data: row.data_registro, empresa: row.empresa,
            nf: row.nf, especie: row.especie, qtdKg: parseFloat(row.qtdKg),
            valorRS: parseFloat(row.valorRS), dias: row.dias,
            quantidade: row.quantidade, rsPorKg: parseFloat(row.rsPorKg)
        }));

        // Oleo Gerador
        const [oleoRows] = await pool.query('SELECT * FROM oleo_gerador ORDER BY data_registro ASC');
        response.oleoGerador.records = oleoRows.map(row => ({
            id: row.id, data: row.data_registro, fornecedor: row.fornecedor,
            quantidade: row.quantidade, valor: parseFloat(row.valor),
            horasFuncionamento: row.horasFuncionamento,
            consumoLitrosAcum: parseFloat(row.consumoLitrosAcum),
            despesaOleoGerador: parseFloat(row.despesaOleoGerador)
        }));

        // Impressoes
        const [impressoesRows] = await pool.query('SELECT * FROM impressoes ORDER BY ano ASC, mesIdx ASC');
        const sectorsSet = new Set();
        response.impressoes.records = impressoesRows.map(row => {
            sectorsSet.add(row.setor);
            return {
                id: row.id, setor: row.setor, mes: row.mes,
                mesIdx: row.mesIdx, ano: row.ano, valor: parseFloat(row.valor),
                qtdColorida: parseInt(row.qtdColorida) || 0,
                qtdPB: parseInt(row.qtdPB) || 0
            };
        });

        const defaultSectors = [
            "Almoxarifado", "Compras", "Contabilidade", "Diretoria",
            "DP", "Faturamento", "Financeiro", "Logistica",
            "Manutencao", "Recepcao", "RH", "TI", "Vendas"
        ];
        // Sempre mescla setores padrão com setores extras encontrados nos registros
        const allSectors = new Set([...defaultSectors, ...sectorsSet]);
        response.impressoes.sectors = Array.from(allSectors).sort();

        // Metas
        const [metasRows] = await pool.query('SELECT * FROM metas ORDER BY ano ASC, mesIdx ASC');
        metasRows.forEach(row => {
            if (row.categoria === 'energia' || row.categoria === 'agua') {
                response.metas[row.categoria].push({
                    id: row.id, categoria: row.categoria, ano: row.ano, mesIdx: row.mesIdx, valor: parseFloat(row.valor)
                });
            }
        });

        res.json(response);

    } catch (error) {
        console.error('Erro na rota GET /api/data:', error);
        res.status(500).json({ error: 'Erro ao buscar dados do banco de dados' });
    }
});

// Helper para tratar valor null no SQL
const valOrNull = (val) => (val === '' || val === null || val === undefined) ? null : val;

// Rota POST para adicionar registro (adaptada para anexos em Água, GLP, Óleo e Impressões)
app.post('/api/add', async (req, res) => {
    try {
        const { category, data: d } = req.body;
        let query = '';
        let params = [];
        let anexoPath = null;
        let anexoFileName = null;
        let anexoBase64 = null;

        if (d.anexoBase64 && d.anexoFilename) {
            anexoBase64 = d.anexoBase64;
            anexoFileName = d.anexoFilename;

            // Só salva em disco fisicamente se for Light PDF Antigo, mas vamos transicionar tudo para base64 direto no banco para facilitar backup.
            // Para manter compatibilidade com a coluna 'anexo' física antiga da Energia e Água:
            if (category === 'agua' || category === 'energia') {
                const uploadDir = path.join(__dirname, 'uploads');
                if (!fs.existsSync(uploadDir)) {
                    fs.mkdirSync(uploadDir);
                }
                const uniqueFilename = Date.now() + '_' + d.anexoFilename.replace(/[^a-zA-Z0-9.\-_]/g, '');
                const filePath = path.join(uploadDir, uniqueFilename);
                const rawData = d.anexoBase64.replace(/^data:application\/pdf;base64,/, "");
                fs.writeFileSync(filePath, rawData, 'base64');
                anexoPath = 'uploads/' + uniqueFilename;
            }
        }

        switch (category) {
            case 'energia':
                query = 'INSERT INTO energia (mes, mesIdx, ano, valorRS, kwh, dias, rsKwh, anexo) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
                params = [valOrNull(d.mes), valOrNull(d.mesIdx), valOrNull(d.ano), valOrNull(d.valorRS), valOrNull(d.kwh), valOrNull(d.dias), valOrNull(d.rsKwh), anexoPath];
                break;
            case 'agua':
                query = 'INSERT INTO agua (mes, mesIdx, ano, consumoM3, valorRS, dias, m3Dia, rsPorM3, anexo, anexoBase64, anexoFilename) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
                params = [valOrNull(d.mes), valOrNull(d.mesIdx), valOrNull(d.ano), valOrNull(d.consumoM3), valOrNull(d.valorRS), valOrNull(d.dias), valOrNull(d.m3Dia), valOrNull(d.rsPorM3), anexoPath, anexoBase64, anexoFileName];
                break;
            case 'glpCozinha':
                query = 'INSERT INTO glp_cozinha (data_registro, empresa, nf, qtdKg, especie, valorRS, dias, rsPorKg, anexoBase64, anexoFilename) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
                params = [valOrNull(d.data), valOrNull(d.empresa), valOrNull(d.nf), valOrNull(d.qtdKg), valOrNull(d.especie), valOrNull(d.valorRS), valOrNull(d.dias), valOrNull(d.rsPorKg), anexoBase64, anexoFileName];
                break;
            case 'glpEmpilhadeira':
                query = 'INSERT INTO glp_empilhadeira (data_registro, empresa, nf, especie, qtdKg, valorRS, dias, quantidade, rsPorKg, anexoBase64, anexoFilename) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
                params = [valOrNull(d.data), valOrNull(d.empresa), valOrNull(d.nf), valOrNull(d.especie), valOrNull(d.qtdKg), valOrNull(d.valorRS), valOrNull(d.dias), valOrNull(d.quantidade), valOrNull(d.rsPorKg), anexoBase64, anexoFileName];
                break;
            case 'oleoGerador':
            case 'oleo':
                query = 'INSERT INTO oleo_gerador (data_registro, fornecedor, quantidade, valor, horasFuncionamento, consumoLitrosAcum, despesaOleoGerador, anexoBase64, anexoFilename) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
                params = [valOrNull(d.data), valOrNull(d.fornecedor), valOrNull(d.quantidade), valOrNull(d.valor), valOrNull(d.horasFuncionamento), valOrNull(d.consumoLitrosAcum), valOrNull(d.despesaOleoGerador), anexoBase64, anexoFileName];
                break;
            case 'impressoes':
                query = 'INSERT INTO impressoes (setor, mes, mesIdx, ano, valor, qtdColorida, qtdPB, anexoBase64, anexoFilename) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
                params = [valOrNull(d.setor), valOrNull(d.mes), valOrNull(d.mesIdx), valOrNull(d.ano), valOrNull(d.valor), valOrNull(d.qtdColorida), valOrNull(d.qtdPB), anexoBase64, anexoFileName];
                break;
            default:
                return res.status(400).json({ status: 'error', message: 'Categoria invalida' });
        }

        const [result] = await pool.query(query, params);
        res.json({ status: 'success', id: result.insertId });

    } catch (error) {
        console.error('Erro na rota POST /api/add:', error);
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// Rota POST para deletar registro
app.post('/api/delete', async (req, res) => {
    try {
        const { category, id } = req.body;
        let table = '';

        switch (category) {
            case 'energia': table = 'energia'; break;
            case 'agua': table = 'agua'; break;
            case 'glpCozinha': table = 'glp_cozinha'; break;
            case 'glpEmpilhadeira': table = 'glp_empilhadeira'; break;
            case 'oleoGerador':
            case 'oleo': table = 'oleo_gerador'; break;
            case 'impressoes': table = 'impressoes'; break;
            default: return res.status(400).json({ status: 'error', message: 'Categoria invalida' });
        }

        await pool.query(`DELETE FROM ${table} WHERE id = ?`, [id]);
        res.json({ status: 'success' });

    } catch (error) {
        console.error('Erro na rota POST /api/delete:', error);
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// Rota POST para atualizar metas (lote de 12 meses)
app.post('/api/metas', async (req, res) => {
    try {
        const { categoria, ano, meses } = req.body;
        // meses é um array de 12 posições [valorJan, valorFev, ...]
        if (!categoria || !ano || !meses || meses.length !== 12) {
            return res.status(400).json({ status: 'error', message: 'Dados inválidos para metas.' });
        }

        // INSERT ... ON DUPLICATE KEY UPDATE
        for (let i = 0; i < 12; i++) {
            const val = parseFloat(meses[i]) || 0;
            await pool.query(
                `INSERT INTO metas (categoria, ano, mesIdx, valor) 
                 VALUES (?, ?, ?, ?) 
                 ON DUPLICATE KEY UPDATE valor = ?`,
                [categoria, ano, i, val, val]
            );
        }

        res.json({ status: 'success' });
    } catch (error) {
        console.error('Erro na rota POST /api/metas:', error);
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// Rota POST para deletar meta individual
app.post('/api/metas/delete', async (req, res) => {
    try {
        const { categoria, ano, mesIdx } = req.body;
        if (!categoria || !ano || mesIdx === undefined) {
            return res.status(400).json({ status: 'error', message: 'Dados inválidos para exclusão de meta.' });
        }
        await pool.query('DELETE FROM metas WHERE categoria = ? AND ano = ? AND mesIdx = ?', [categoria, ano, mesIdx]);
        res.json({ status: 'success' });
    } catch (error) {
        console.error('Erro na rota POST /api/metas/delete:', error);
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// ==========================================
// ROTAS DE ENERGIA - FATURAS MÚLTIPLAS
// ==========================================

// Obter faturas de um mês específico
app.get('/api/energia/faturas/:energiaId', async (req, res) => {
    try {
        const { energiaId } = req.params;
        const [rows] = await pool.query('SELECT * FROM energia_faturas WHERE energia_id = ? ORDER BY criado_em DESC', [energiaId]);
        res.json({ status: 'success', data: rows });
    } catch (error) {
        console.error('Erro na rota GET /api/energia/faturas:', error);
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// Adicionar uma nova fatura e atualizar o master
app.post('/api/energia/faturas', async (req, res) => {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();
        const { energia_id, fornecedor, valor, kwh, anexoBase64, anexoFilename } = req.body;

        if (!energia_id || !fornecedor || valor === undefined) {
            throw new Error('Dados incompletos para a fatura.');
        }

        // 1. Inserir a fatura na tabela filha
        await connection.query(
            `INSERT INTO energia_faturas (energia_id, fornecedor, valor, kwh, anexoBase64, anexoFilename) 
             VALUES (?, ?, ?, ?, ?, ?)`,
            [energia_id, fornecedor, valor, kwh || 0, anexoBase64 || null, anexoFilename || null]
        );

        // 2. Atualizar a tabela mestre (somar os novos valores e recalcular rsKwh)
        await connection.query(
            `UPDATE energia 
             SET valorRS = IFNULL(valorRS, 0) + ?, 
                 kwh = IFNULL(kwh, 0) + ?,
                 rsKwh = (IFNULL(valorRS, 0) + ?) / NULLIF(IFNULL(kwh, 0) + ?, 0)
             WHERE id = ?`,
            [valor, kwh || 0, valor, kwh || 0, energia_id]
        );

        await connection.commit();
        res.json({ status: 'success' });
    } catch (error) {
        await connection.rollback();
        console.error('Erro na rota POST /api/energia/faturas:', error);
        res.status(500).json({ status: 'error', message: error.message });
    } finally {
        connection.release();
    }
});

// Excluir fatura e subtrair do master
app.post('/api/energia/faturas/delete', async (req, res) => {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();
        const { fatura_id } = req.body;

        // 1. Encontrar a fatura
        const [faturas] = await connection.query('SELECT energia_id, valor, kwh FROM energia_faturas WHERE id = ?', [fatura_id]);
        if (faturas.length === 0) throw new Error('Fatura não encontrada.');

        const fatura = faturas[0];

        // 2. Excluir a fatura
        await connection.query('DELETE FROM energia_faturas WHERE id = ?', [fatura_id]);

        // 3. Subtrair do mestre e recalcular
        await connection.query(
            `UPDATE energia 
             SET valorRS = GREATEST(IFNULL(valorRS, 0) - ?, 0), 
                 kwh = GREATEST(IFNULL(kwh, 0) - ?, 0),
                 rsKwh = IF(GREATEST(IFNULL(kwh, 0) - ?, 0) > 0, 
                            GREATEST(IFNULL(valorRS, 0) - ?, 0) / GREATEST(IFNULL(kwh, 0) - ?, 0), 
                            0)
             WHERE id = ?`,
            [fatura.valor, fatura.kwh, fatura.kwh, fatura.valor, fatura.kwh, fatura.energia_id]
        );

        await connection.commit();
        res.json({ status: 'success' });
    } catch (error) {
        await connection.rollback();
        console.error('Erro na rota POST /api/energia/faturas/delete:', error);
        res.status(500).json({ status: 'error', message: error.message });
    } finally {
        connection.release();
    }
});

// Auto-migração: criar tabela metas e garantir que coluna 'anexo' exista em agua/energia
async function autoMigrate() {
    // 1. Criar tabela metas se não existir
    try {
        await pool.query(`CREATE TABLE IF NOT EXISTS metas (
            id INT AUTO_INCREMENT PRIMARY KEY,
            categoria VARCHAR(50) NOT NULL,
            ano INT NOT NULL,
            mesIdx INT NOT NULL,
            valor DECIMAL(10,2) NOT NULL,
            criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            UNIQUE KEY unique_meta (categoria, ano, mesIdx)
        )`);
        console.log(`✅ Tabela "metas" verificada/criada com sucesso.`);
    } catch (e) {
        console.error(`Aviso: não foi possível criar tabela metas:`, e.message);
    }

    const tables = ['agua', 'energia'];
    for (const table of tables) {
        try {
            const [cols] = await pool.query(`SHOW COLUMNS FROM ${table} LIKE 'anexo'`);
            if (cols.length === 0) {
                await pool.query(`ALTER TABLE ${table} ADD COLUMN anexo VARCHAR(255) NULL`);
                console.log(`✅ Coluna "anexo" adicionada à tabela "${table}".`);
            }
        } catch (e) {
            console.error(`Aviso: não foi possível verificar/criar coluna anexo em ${table}:`, e.message);
        }
    }

    // 3. Adicionar colunas qtdColorida e qtdPB em impressoes se não existirem
    const impressoesCols = ['qtdColorida', 'qtdPB'];
    for (const col of impressoesCols) {
        try {
            const [cols] = await pool.query(`SHOW COLUMNS FROM impressoes LIKE '${col}'`);
            if (cols.length === 0) {
                await pool.query(`ALTER TABLE impressoes ADD COLUMN ${col} INT DEFAULT 0`);
                console.log(`✅ Coluna "${col}" adicionada à tabela "impressoes".`);
            }
        } catch (e) {
            console.error(`Aviso: não foi possível verificar/criar coluna ${col} em impressoes:`, e.message);
        }
    }

    // 4. Adicionar colunas anexoBase64 e anexoFilename em todas as categorias (menos metas e energia_faturas)
    const tablesAnexos = ['agua', 'glp_cozinha', 'glp_empilhadeira', 'oleo_gerador', 'impressoes'];
    const anexoCols = {
        'anexoBase64': 'LONGTEXT',
        'anexoFilename': 'VARCHAR(255)'
    };

    for (const table of tablesAnexos) {
        for (const [colName, colType] of Object.entries(anexoCols)) {
            try {
                const [cols] = await pool.query(`SHOW COLUMNS FROM ${table} LIKE '${colName}'`);
                if (cols.length === 0) {
                    await pool.query(`ALTER TABLE ${table} ADD COLUMN ${colName} ${colType}`);
                    console.log(`✅ Coluna "${colName}" adicionada à tabela "${table}".`);
                }
            } catch (e) {
                console.error(`Aviso: não foi possível verificar/criar coluna ${colName} em ${table}:`, e.message);
            }
        }
    }

    // 5. Criar tabela energia_faturas (se não existir)
    try {
        await pool.query(`CREATE TABLE IF NOT EXISTS energia_faturas (
            id INT AUTO_INCREMENT PRIMARY KEY,
            energia_id INT NOT NULL,
            fornecedor VARCHAR(100) NOT NULL,
            valor DECIMAL(10,2) NOT NULL,
            kwh DECIMAL(10,2) DEFAULT 0,
            anexoBase64 LONGTEXT,
            anexoFilename VARCHAR(255),
            criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (energia_id) REFERENCES energia(id) ON DELETE CASCADE
        )`);
        console.log(`✅ Tabela "energia_faturas" verificada/criada com sucesso.`);
    } catch (e) {
        console.error(`Aviso: não foi possível criar tabela energia_faturas:`, e.message);
    }
}

// Criar pasta uploads se não existir
const fs = require('fs');
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

autoMigrate().then(() => {
    app.listen(port, '0.0.0.0', () => {
        console.log(`🚀 Servidor Dashboard rodando em http://localhost:${port}`);
        console.log(`Para uso em rede, acesse via IP do PC (ex: http://192.168.x.x:${port})`);
    });
});
