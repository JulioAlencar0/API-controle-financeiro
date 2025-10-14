/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Retorna todas as categorias disponíveis
 *     tags: [Categorias]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de categorias
 */


const express = require("express");
const { getCategories } = require("../controllers/controleCategory");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, getCategories);

module.exports = router;
