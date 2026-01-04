import express from 'express';
import itemRoutes from './routes/itemRoutes.js';
import dotenv from 'dotenv';
import { pool } from './config/database.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para o Express entender JSON
app.use(express.json());

// Usar as rotas
app.use(itemRoutes);

app.listen(PORT, async () => {
    console.log(`⚔️  Servidor de RPG rodando na porta ${PORT}`);

    try {
        await pool.query('SELECT 1');
        console.log('✅ Conexão com o banco de dados estabelecida com sucesso!');
    } catch (error) {
        console.error('❌ Erro ao conectar com o banco de dados:', error);
    }
});