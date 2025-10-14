require("dotenv").config();
const express = require("express");
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const authRoutes = require("./src/routes/authRoutes");
const userRoutes = require("./src/routes/userRoutes");
const transactionRoutes = require("./src/routes/transactionsRoutes");
const balanceRoutes = require("./src/routes/balanceRoutes");
const categoryRoutes = require("./src/routes/categoryRoutes");

const app = express();
app.use(express.json());

const Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API de Controle Financeiro',
            version: '1.0.0',
            description: 'API para controle financeiro  pessoal, incluindo autenticação, gerenciamento de usuários, transações, saldo e categorias.',
        },
        servers: [
            {
                url: 'http://localhost:3000',
            },
        ],
    },
    apis: ['./src/routes/*.js'], // Caminho para os arquivos de rota
}; 

const specs = swaggerJsdoc(Options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/transactions", transactionRoutes);
app.use("/balance", balanceRoutes);
app.use("/categories", categoryRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));


module.exports = app