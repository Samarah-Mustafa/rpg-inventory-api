import { pool } from './config/database.js';

const itensIniciais = [
    {
        nome: 'Espada de Aço',
        tipo: 'Arma',
        raridade: 'Comum',
        peso: 3.5,
        preco: 50.0
    },
    {
        nome: 'Poção de Vida Menor',
        tipo: 'Consumível',
        raridade: 'Comum',
        peso: 0.5,
        preco: 10.0
    },
    {
        nome: 'Escudo de Carvalho',
        tipo: 'Armadura',
        raridade: 'Incomum',
        peso: 5.0,
        preco: 75.0
    },
    {
        nome: 'Anel de Regeneração',
        tipo: 'Acessório',
        raridade: 'Raro',
        peso: 0.1,
        preco: 500.0
    },
    {
        nome: 'Machado de Batalha',
        tipo: 'Arma',
        raridade: 'Incomum',
        peso: 6.0,
        preco: 120.0
    }
];

async function seed() {
    console.log('🌱 Iniciando o seed do banco de dados...');

    try {
        // Limpa a tabela antes de inserir (opcional)
        await pool.query('DELETE FROM itens');
        
        // Reseta o ID autoincrement (específico do SQLite)
        try {
            await pool.query("DELETE FROM sqlite_sequence WHERE name='itens'");
        } catch (error) {
            // Ignora se a tabela de sequência não existir
        }

        for (const item of itensIniciais) {
            const query = `
                INSERT INTO itens (nome, tipo, raridade, peso, preco)
                VALUES (?, ?, ?, ?, ?)
            `;
            await pool.query(query, [item.nome, item.tipo, item.raridade, item.peso, item.preco]);
        }

        console.log('✅ Banco de dados populado com sucesso!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Erro ao popular o banco:', error);
        process.exit(1);
    }
}

seed();
