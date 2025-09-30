const pool = require("../config/db");

const getBalance = async (req, res) => {
  try {
    const entradasQuery = await pool.query(
      "SELECT COALESCE(SUM(value), 0) AS total_entradas FROM tb_transactions WHERE id_users = $1 AND type = 'entrada'",
      [req.userId]
    );
    const saidasQuery = await pool.query(
      "SELECT COALESCE(SUM(value), 0) AS total_saidas FROM tb_transactions WHERE id_users = $1 AND type = 'saida'",
      [req.userId]
    );

    const total_entradas = parseFloat(entradasQuery.rows[0].total_entradas);
    const total_saidas = parseFloat(saidasQuery.rows[0].total_saidas);
    const saldo = total_entradas - total_saidas;

    res.status(200).json({ total_entradas, total_saidas, saldo });
  } catch (err) {
    console.error("Erro ao calcular saldo:", err);
    res.status(500).json({ error: "Erro ao calcular saldo" });
  }
};

module.exports = { getBalance };
