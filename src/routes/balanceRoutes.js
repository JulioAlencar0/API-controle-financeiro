/**
 * @swagger
 * /balance:
 *   get:
 *     summary: Retorna o saldo total (entradas, saídas e saldo final)
 *     tags: [Saldo]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Retorna o cálculo do saldo
 */


const express = require("express");
const { getBalance } = require("../controllers/controleBalance");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, getBalance);

module.exports = router;
