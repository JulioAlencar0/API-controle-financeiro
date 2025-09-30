const pool = require("../config/db");

const getBalance = async (req, res) => {
  try {
    const entradasQuery = await pool.query(
      "SELECT COALESCE(SUM(valor), 0) AS total_entradas FROM tb_transactions WHERE user_id = $1 AND type = 'in'",
      [req.userId]
    );
    const saidasQuery = await pool.query(
      "SELECT COALESCE(SUM(valor), 0) AS total_saidas FROM tb_transactions WHERE user_id = $1 AND type = 'out'",
      [req.userId]
    );

    const total_entradas = parseFloat(entradasQuery.rows[0].total_entradas);
    const total_saidas = parseFloat(saidasQuery.rows[0].total_saidas);
    const saldo = total_entradas - total_saidas;

    res.status(200).json({ total_entradas, total_saidas, saldo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao calcular saldo" });
  }
};

module.exports = { getBalance };
