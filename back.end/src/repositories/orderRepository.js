const { pool } = require("../config/database");

async function createOrder(connection, { clienteId, total }) {
  const [result] = await connection.execute(`
    INSERT INTO pedidos (cliente_id, total, status)
    VALUES (?, ?, 'confirmado')
  `, [clienteId || null, total]);

  return result.insertId;
}

async function createOrderItem(connection, item) {
  await connection.execute(`
    INSERT INTO pedido_itens (
      pedido_id,
      produto_id,
      tamanho,
      quantidade,
      preco_unitario
    ) VALUES (?, ?, ?, ?, ?)
  `, [
    item.pedidoId,
    item.produtoId,
    item.tamanho,
    item.quantidade,
    item.precoUnitario
  ]);
}

async function findById(id) {
  const [orders] = await pool.execute(`
    SELECT
      p.id,
      p.cliente_id AS clienteId,
      c.nome AS clienteNome,
      c.email AS clienteEmail,
      c.telefone AS clienteTelefone,
      p.status,
      p.total,
      p.criado_em AS criadoEm
    FROM pedidos p
    LEFT JOIN clientes c ON c.id = p.cliente_id
    WHERE p.id = ?
  `, [id]);

  if (!orders[0]) {
    return null;
  }

  const [items] = await pool.execute(`
    SELECT
      pi.id,
      pi.produto_id AS produtoId,
      pr.nome AS produtoNome,
      pi.tamanho,
      pi.quantidade,
      pi.preco_unitario AS precoUnitario
    FROM pedido_itens pi
    INNER JOIN produtos pr ON pr.id = pi.produto_id
    WHERE pi.pedido_id = ?
  `, [id]);

  return {
    ...orders[0],
    total: Number(orders[0].total),
    itens: items.map((item) => ({
      ...item,
      precoUnitario: Number(item.precoUnitario)
    }))
  };
}

async function findAll() {
  const [rows] = await pool.query(`
    SELECT
      p.id,
      p.status,
      p.total,
      p.criado_em AS criadoEm,
      c.nome AS clienteNome
    FROM pedidos p
    LEFT JOIN clientes c ON c.id = p.cliente_id
    ORDER BY p.criado_em DESC
  `);

  return rows.map((row) => ({
    ...row,
    total: Number(row.total)
  }));
}

module.exports = {
  createOrder,
  createOrderItem,
  findById,
  findAll
};
