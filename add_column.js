const mysql = require('mysql2/promise');

async function run() {
    const pool = mysql.createPool({
        host: '127.0.0.1',
        user: 'root',
        password: '',
        database: 'dashboard_energia'
    });

    try {
        await pool.query('ALTER TABLE agua ADD COLUMN anexo VARCHAR(255) NULL;');
        console.log('Coluna anexo adicionada com sucesso na tabela agua.');
    } catch (e) {
        if (e.code === 'ER_DUP_FIELDNAME') {
            console.log('Coluna anexo já existe.');
        } else {
            console.error('Erro ao adicionar coluna:', e);
        }
    } finally {
        await pool.end();
    }
}

run();
