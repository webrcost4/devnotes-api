import { Router } from 'express';
import { getHealth } from '../controllers/healthController';

const router = Router();

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Verifica se a API esta respondendo
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: API funcionando corretamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 */
router.get('/', getHealth);

export default router;
