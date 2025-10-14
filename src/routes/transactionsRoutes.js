/**
 * @swagger
 * /transactions:
 *   get:
 *     summary: Retorna todas as transações do usuário autenticado
 *     tags: [Transações]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de transações
 *   post:
 *     summary: Cadastra uma nova transação
 *     tags: [Transações]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               value:
 *                 type: number
 *               type:
 *                 type: string
 *                 enum: [entrada, saida]
 *               id_categories:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Transação criada com sucesso
 */

const express = require("express");
const { getTransactions, createTransaction } = require("../controllers/controleTransactions");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, getTransactions);
router.post("/", authMiddleware, createTransaction);

module.exports = router;
