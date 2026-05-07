const { pool } = require("../config/database");

function mapProduct(row) {
  return {
    id: row.id,
    categoriaId: row.categoriaId,
    categoria: row.categoria,
    nome: row.nome,
    tipo: row.tipo,
    preco: Number(row.preco),
    tamanhos: row.tamanhos ? row.tamanhos.split(",") : [],
    corReferencia: row.corReferencia,
    disponivel: Boolean(row.disponivel),
    estoque: row.estoque,
    criadoEm: row.criadoEm,
    atualizadoEm: row.atualizadoEm
  };
}

async function findAll(filters = {}) {
  const conditions = [];
  const params = [];

  if (filters.tipo) {
    conditions.push("p.tipo = ?");
    params.push(filters.tipo);
  }

  if (filters.categoriaId) {
    conditions.push("p.categoria_id = ?");
    params.push(filters.categoriaId);
  }

  if (filters.disponivel !== undefined) {
    conditions.push("p.disponivel = ?");
    params.push(filters.disponivel ? 1 : 0);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const [rows] = await pool.execute(`
    SELECT
      p.id,
      p.categoria_id AS categoriaId,
      c.nome AS categoria,
      p.nome,
      p.tipo,
      p.preco,
      p.tamanhos,
      p.cor_referencia AS corReferencia,
      p.disponivel,
      p.estoque,
      p.criado_em AS criadoEm,
      p.atualizado_em AS atualizadoEm
    FROM produtos p
    INNER JOIN categorias c ON c.id = p.categoria_id
    ${where}
    ORDER BY c.nome, p.nome
  `, params);

  return rows.map(mapProduct);
}

async function findById(id) {
  const [rows] = await pool.execute(`
    SELECT
      p.id,
      p.categoria_id AS categoriaId,
      c.nome AS categoria,
      p.nome,
      p.tipo,
      p.preco,
      p.tamanhos,
      p.cor_referencia AS corReferencia,
      p.disponivel,
      p.estoque,
      p.criado_em AS criadoEm,
      p.atualizado_em AS atualizadoEm
    FROM produtos p
    INNER JOIN categorias c ON c.id = p.categoria_id
    WHERE p.id = ?
  `, [id]);

  return rows[0] ? mapProduct(rows[0]) : null;
}

async function create(product) {
  const [result] = await pool.execute(`
    INSERT INTO produtos (
      categoria_id,
      nome,
      tipo,
      preco,
      tamanhos,
      cor_referencia,
      disponivel,
      estoque
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    product.categoriaId,
    product.nome,
    product.tipo,
    product.preco,
    product.tamanhos.join(","),
    product.corReferencia || null,
    product.disponivel ? 1 : 0,
    product.estoque
  ]);

  return findById(result.insertId);
}

async function updateStock(connection, produtoId, quantidade) {
  await connection.execute(`
    UPDATE produtos
    SET estoque = estoque - ?
    WHERE id = ? AND estoque >= ?
  `, [quantidade, produtoId, quantidade]);
}

module.exports = {
  findAll,
  findById,
  create,
  updateStock
};
