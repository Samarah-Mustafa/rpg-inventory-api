import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';

// Variável para armazenar a instância do banco
let dbInstance: Database;

async function getDb() {
    if (!dbInstance) {
        dbInstance = await open({
            filename: './rpg.db', // O banco será criado neste arquivo local
            driver: sqlite3.Database
        });

        // Cria a tabela automaticamente se não existir
        await dbInstance.exec(`
            CREATE TABLE IF NOT EXISTS itens (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                tipo TEXT NOT NULL,
                raridade TEXT NOT NULL,
                peso REAL,
                preco REAL
            )
        `);
    }
    return dbInstance;
}

// Simulamos o objeto 'pool' do Postgres para manter compatibilidade com o Controller
export const pool = {
    async query(text: string, params: any[] = []) {
        const db = await getDb();
        
        // Verifica se a query retorna dados (SELECT ou RETURNING)
        const isDataQuery = /^\s*(SELECT|INSERT|UPDATE|DELETE)[\s\S]*RETURNING/i.test(text) || /^\s*SELECT/i.test(text);

        if (isDataQuery) {
            const rows = await db.all(text, params);
            return { rows, rowCount: rows.length };
        } else {
            const result = await db.run(text, params);
            return { rows: [], rowCount: result.changes };
        }
    }
};