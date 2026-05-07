const { pool } = require("../config/database");

async function findAll() {
  const [rows] = await pool.query(`
    SELECT id, nome, criado_em AS criadoEm
    FROM categorias
    ORDER BY nome
  `);

  return rows;
}

async function findById(id) {
  const [rows] = await pool.execute(`
    SELECT id, nome
    FROM categorias
    WHERE id = ?
  `, [id]);

  return rows[0];
}

module.exports = {
  findAll,
  findById
};
