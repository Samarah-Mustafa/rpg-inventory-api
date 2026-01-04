import type { Request, Response } from 'express';
import { pool } from '../config/database.js';
import type { Item } from '../models/Item.js';

export class ItemController {

    // 1. CREATE (Criar item)
    async criarItem(req: Request, res: Response) {
        try {
            // Desestrutura os dados que vieram do corpo da requisição (JSON)
            const { nome, tipo, raridade, peso, preco }: Item = req.body;

            // Validação básica: Garante que campos obrigatórios não sejam nulos ou vazios
            if (!nome || !tipo || !raridade) {
                return res.status(400).json({ error: 'Campos obrigatórios faltando: nome, tipo, raridade' });
            }

            // SQL puro para inserir
            const query = `
                INSERT INTO itens (nome, tipo, raridade, peso, preco)
                VALUES ($1, $2, $3, $4, $5)
                RETURNING *
            `;
            
            const values = [nome, tipo, raridade, peso, preco];
            const resultado = await pool.query(query, values);

            return res.status(201).json(resultado.rows[0]);
        } catch (error) {
            console.error('❌ ERRO DETALHADO:', error); // <--- ADICIONE ESTA LINHA
            return res.status(500).json({ error: 'Erro ao criar item', details: (error as any).message });
        }
    }

    // 2. READ (Listar todos)
    async listarItens(req: Request, res: Response) {
        try {
            const resultado = await pool.query('SELECT * FROM itens');
            return res.status(200).json(resultado.rows);
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao buscar itens' });
        }
    }

    // 3. UPDATE (Atualizar item)
    async atualizarItem(req: Request, res: Response) {
        try {
            const { id } = req.params; // Pega o ID da URL (ex: /itens/1)
            const { nome, preco } = req.body; // Pega o que vai mudar

            const query = 'UPDATE itens SET nome = $1, preco = $2 WHERE id = $3 RETURNING *';
            const values = [nome, preco, id];
            
            const resultado = await pool.query(query, values);

            if (resultado.rowCount === 0) {
                return res.status(404).json({ error: 'Item não encontrado' });
            }

            return res.json(resultado.rows[0]);
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao atualizar item' });
        }
    }

    // 4. DELETE (Remover item)
    async deletarItem(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const query = 'DELETE FROM itens WHERE id = $1';
            await pool.query(query, [id]);
            
            return res.status(204).send(); // 204 = Sucesso sem conteúdo
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao deletar item' });
        }
    }
}