const { pool } = require("../config/database");

async function findByEmail(email) {
  if (!email) {
    return null;
  }

  const [rows] = await pool.execute(`
    SELECT id, nome, email, telefone, criado_em AS criadoEm
    FROM clientes
    WHERE email = ?
  `, [email]);

  return rows[0] || null;
}

async function findById(id) {
  const [rows] = await pool.execute(`
    SELECT id, nome, email, telefone, criado_em AS criadoEm
    FROM clientes
    WHERE id = ?
  `, [id]);

  return rows[0] || null;
}

async function create(customer, connection = pool) {
  const [result] = await connection.execute(`
    INSERT INTO clientes (nome, email, telefone)
    VALUES (?, ?, ?)
  `, [
    customer.nome,
    customer.email || null,
    customer.telefone || null
  ]);

  return {
    id: result.insertId,
    nome: customer.nome,
    email: customer.email || null,
    telefone: customer.telefone || null
  };
}

async function findOrCreate(customer, connection = pool) {
  if (!customer) {
    return null;
  }

  const existingCustomer = await findByEmail(customer.email);

  if (existingCustomer) {
    return existingCustomer;
  }

  return create(customer, connection);
}

module.exports = {
  findByEmail,
  findById,
  create,
  findOrCreate
};
