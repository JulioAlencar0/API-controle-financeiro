const pool = require("../config/db");

const getTransactions = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT t.id, t.name, t.value, t.date, t.type, c.name AS category
       FROM tb_transactions t
       LEFT JOIN tb_categories c ON t.id_categories = c.id
       WHERE t.id_users = $1
       ORDER BY t.date DESC`,
      [req.userId]
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Erro ao buscar transações:", err);
    res.status(500).json({ error: "Erro ao buscar transações" });
  }
};

const createTransaction = async (req, res) => {
  const { name, value, type, id_categories } = req.body;

  try {
    await pool.query(
      `INSERT INTO tb_transactions (name, value, type, id_users, id_categories, date)
       VALUES ($1, $2, $3, $4, $5, NOW())`,
      [name, value, type, req.userId, id_categories]
    );
    res.status(201).json({ message: "Transação cadastrada com sucesso!" });
  } catch (err) {
    console.error("Erro ao cadastrar transação:", err);
    res.status(500).json({ error: "Erro ao cadastrar transação" });
  }
};

module.exports = { getTransactions, createTransaction };
