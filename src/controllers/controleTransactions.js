const pool = require("../config/db");


const getTransactions = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM tb_transactions WHERE user_id = $1 ORDER BY created_at DESC",
      [req.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao buscar transações" });
  }
};

// Cadastrar entrada/saída
const createTransaction = async (req, res) => {
  const { type, value, categoria } = req.body;

  try {
    await pool.query(
      "INSERT INTO tb_transactions (user_id, type, valor, descricao, created_at) VALUES ($1, $2, $3, $4, NOW())",
      [req.userId, type, value, categoria]
    );

    res.status(201).json({ message: "Transação cadastrada com sucesso!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao cadastrar transação" });
  }
};

module.exports = { getTransactions, createTransaction };
