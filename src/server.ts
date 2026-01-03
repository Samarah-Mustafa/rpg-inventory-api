import express from 'express';
import itemRoutes from './routes/itemRoutes.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para o Express entender JSON
app.use(express.json());

// Usar as rotas
app.use(itemRoutes);

app.listen(PORT, () => {
    console.log(`⚔️  Servidor de RPG rodando na porta ${PORT}`);
});