const { pool } = require("../config/database");

async function createRental(connection, rental) {
  const [result] = await connection.execute(`
    INSERT INTO alugueis (
      cliente_id,
      produto_id,
      tamanho,
      data_evento,
      valor,
      status
    ) VALUES (?, ?, ?, ?, ?, 'reservado')
  `, [
    rental.clienteId || null,
    rental.produtoId,
    rental.tamanho,
    rental.dataEvento,
    rental.valor
  ]);

  return result.insertId;
}

async function hasReservation(produtoId, dataEvento) {
  const [rows] = await pool.execute(`
    SELECT id
    FROM alugueis
    WHERE produto_id = ?
      AND data_evento = ?
      AND status IN ('reservado', 'retirado')
    LIMIT 1
  `, [produtoId, dataEvento]);

  return Boolean(rows[0]);
}

async function findById(id) {
  const [rows] = await pool.execute(`
    SELECT
      a.id,
      a.cliente_id AS clienteId,
      c.nome AS clienteNome,
      c.email AS clienteEmail,
      a.produto_id AS produtoId,
      p.nome AS produtoNome,
      a.tamanho,
      a.data_evento AS dataEvento,
      a.status,
      a.valor,
      a.criado_em AS criadoEm
    FROM alugueis a
    INNER JOIN produtos p ON p.id = a.produto_id
    LEFT JOIN clientes c ON c.id = a.cliente_id
    WHERE a.id = ?
  `, [id]);

  if (!rows[0]) {
    return null;
  }

  return {
    ...rows[0],
    valor: Number(rows[0].valor)
  };
}

async function findAll() {
  const [rows] = await pool.query(`
    SELECT
      a.id,
      a.data_evento AS dataEvento,
      a.status,
      a.valor,
      a.criado_em AS criadoEm,
      p.nome AS produtoNome,
      c.nome AS clienteNome
    FROM alugueis a
    INNER JOIN produtos p ON p.id = a.produto_id
    LEFT JOIN clientes c ON c.id = a.cliente_id
    ORDER BY a.data_evento DESC, a.criado_em DESC
  `);

  return rows.map((row) => ({
    ...row,
    valor: Number(row.valor)
  }));
}

module.exports = {
  createRental,
  hasReservation,
  findById,
  findAll
};
