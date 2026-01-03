import { Router } from 'express';
import { ItemController } from '../controllers/ItemController.js';

const router = Router();
const itemController = new ItemController();

// Definindo as rotas
router.post('/itens', itemController.criarItem);
router.get('/itens', itemController.listarItens);
router.put('/itens/:id', itemController.atualizarItem);
router.delete('/itens/:id', itemController.deletarItem);

export default router;