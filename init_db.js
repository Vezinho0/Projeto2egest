const mysql = require('mysql2/promise');

async function initializeDatabase() {
    console.log("Iniciando configuração do Banco de Dados MySQL (dashboard_energia)...");

    let tempPool;
    try {
        // 1. Criar conexão inicial sem especificar o banco de dados
        tempPool = mysql.createPool({
            host: 'localhost',
            user: 'root',
            password: ''
        });

        // 2. Criar o Banco de Dados se não existir
        await tempPool.query("CREATE DATABASE IF NOT EXISTS dashboard_energia");
        console.log("Banco de dados 'dashboard_energia' criado ou já existente.");

        await tempPool.end(); // Fechar conexão temporária

        // 3. Conectar ao banco criado
        const pool = mysql.createPool({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'dashboard_energia'
        });

        // 4. Estrutura SQL das Tabelas
        const tabelas = {
            "energia": `CREATE TABLE IF NOT EXISTS energia (
                id INT AUTO_INCREMENT PRIMARY KEY,
                mes VARCHAR(20) NOT NULL,
                mesIdx INT NOT NULL,
                ano INT NOT NULL,
                valorRS DECIMAL(10,2),
                kwh DECIMAL(10,2),
                dias INT,
                rsKwh DECIMAL(10,4),
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`,
            "agua": `CREATE TABLE IF NOT EXISTS agua (
                id INT AUTO_INCREMENT PRIMARY KEY,
                mes VARCHAR(20) NOT NULL,
                mesIdx INT NOT NULL,
                ano INT NOT NULL,
                consumoM3 DECIMAL(10,2),
                valorRS DECIMAL(10,2),
                dias INT,
                m3Dia DECIMAL(10,2),
                rsPorM3 DECIMAL(10,2),
                anexoBase64 LONGTEXT,
                anexoFilename VARCHAR(255),
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`,
            "glp_cozinha": `CREATE TABLE IF NOT EXISTS glp_cozinha (
                id INT AUTO_INCREMENT PRIMARY KEY,
                data_registro VARCHAR(50) NOT NULL,
                empresa VARCHAR(100),
                nf VARCHAR(50),
                qtdKg DECIMAL(10,2),
                especie VARCHAR(50),
                valorRS DECIMAL(10,2),
                dias INT,
                rsPorKg DECIMAL(10,3),
                anexoBase64 LONGTEXT,
                anexoFilename VARCHAR(255),
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`,
            "glp_empilhadeira": `CREATE TABLE IF NOT EXISTS glp_empilhadeira (
                id INT AUTO_INCREMENT PRIMARY KEY,
                data_registro VARCHAR(50) NOT NULL,
                empresa VARCHAR(100),
                nf VARCHAR(50),
                especie VARCHAR(50),
                qtdKg DECIMAL(10,2),
                valorRS DECIMAL(10,2),
                dias INT,
                quantidade INT,
                rsPorKg DECIMAL(10,2),
                anexoBase64 LONGTEXT,
                anexoFilename VARCHAR(255),
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`,
            "oleo_gerador": `CREATE TABLE IF NOT EXISTS oleo_gerador (
                id INT AUTO_INCREMENT PRIMARY KEY,
                data_registro VARCHAR(50) NOT NULL,
                fornecedor VARCHAR(100),
                quantidade VARCHAR(50),
                valor DECIMAL(10,2),
                horasFuncionamento VARCHAR(50),
                consumoLitrosAcum DECIMAL(10,2),
                despesaOleoGerador DECIMAL(10,2),
                anexoBase64 LONGTEXT,
                anexoFilename VARCHAR(255),
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`,
            "impressoes": `CREATE TABLE IF NOT EXISTS impressoes (
                id INT AUTO_INCREMENT PRIMARY KEY,
                setor VARCHAR(100) NOT NULL,
                mes VARCHAR(20) NOT NULL,
                mesIdx INT NOT NULL,
                ano INT NOT NULL,
                valor DECIMAL(10,2),
                qtdColorida INT DEFAULT 0,
                qtdPB INT DEFAULT 0,
                anexoBase64 LONGTEXT,
                anexoFilename VARCHAR(255),
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`,
            "metas": `CREATE TABLE IF NOT EXISTS metas (
                id INT AUTO_INCREMENT PRIMARY KEY,
                categoria VARCHAR(50) NOT NULL,
                ano INT NOT NULL,
                mesIdx INT NOT NULL,
                valor DECIMAL(10,2) NOT NULL,
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE KEY unique_meta (categoria, ano, mesIdx)
            )`,
            "energia_faturas": `CREATE TABLE IF NOT EXISTS energia_faturas (
                id INT AUTO_INCREMENT PRIMARY KEY,
                energia_id INT NOT NULL,
                fornecedor VARCHAR(100) NOT NULL,
                valor DECIMAL(10,2) NOT NULL,
                kwh DECIMAL(10,2) DEFAULT 0,
                anexoBase64 LONGTEXT,
                anexoFilename VARCHAR(255),
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (energia_id) REFERENCES energia(id) ON DELETE CASCADE
            )`
        };

        // 5. Executar criação das tabelas
        for (const [name, sql] of Object.entries(tabelas)) {
            await pool.query(sql);
            console.log(`Tabela '${name}' estruturada com sucesso.`);
        }

        // 6. Limpar tabelas existentes para garantir que o sistema inicie zerado
        const reset_tables = ['energia_faturas', 'energia', 'agua', 'glp_cozinha', 'glp_empilhadeira', 'oleo_gerador', 'impressoes', 'metas'];
        for (const table of reset_tables) {
            await pool.query(`TRUNCATE TABLE ${table}`);
            console.log(`Tabela '${table}' foi zerada com sucesso.`);
        }

        await pool.end();
        console.log("\n✅ Inicialização Completa! O Banco de Dados está configurado e vazio, pronto para uso.\nVocê pode iniciar o servidor rodando: node server.js");

    } catch (err) {
        console.error("Erro fatal durante a inicialização:", err);
    }
}

initializeDatabase();
