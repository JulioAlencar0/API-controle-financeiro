const pool = require("../config/db");

const getCategories = async (req, res) => {
  try {
    const result = await pool.query("SELECT id, name FROM tb_categories");
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Erro ao buscar categorias:", err);
    res.status(500).json({ error: "Erro ao buscar categorias" });
  }
};

module.exports = { getCategories };
