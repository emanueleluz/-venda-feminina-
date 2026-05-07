const { pool } = require("../config/database");
const customerRepository = require("../repositories/customerRepository");
const productRepository = require("../repositories/productRepository");
const rentalRepository = require("../repositories/rentalRepository");
const { AppError } = require("../utils/AppError");

function isPastDate(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const date = new Date(`${dateString}T00:00:00`);
  return date < today;
}

async function createRental(data) {
  if (!data.produtoId || !data.tamanho || !data.dataEvento) {
    throw new AppError("produtoId, tamanho e dataEvento são obrigatórios.");
  }

  if (isPastDate(data.dataEvento)) {
    throw new AppError("A data do evento não pode estar no passado.");
  }

  const product = await productRepository.findById(data.produtoId);

  if (!product) {
    throw new AppError("Produto não encontrado.", 404);
  }

  if (product.tipo !== "aluguel") {
    throw new AppError(`${product.nome} não é um produto de aluguel.`);
  }

  if (!product.disponivel) {
    throw new AppError(`${product.nome} está indisponível para aluguel.`);
  }

  const reserved = await rentalRepository.hasReservation(product.id, data.dataEvento);

  if (reserved) {
    throw new AppError("Já existe uma reserva para esse produto nessa data.");
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const customer = await customerRepository.findOrCreate(data.cliente, connection);
    const aluguelId = await rentalRepository.createRental(connection, {
      clienteId: customer ? customer.id : null,
      produtoId: product.id,
      tamanho: data.tamanho,
      dataEvento: data.dataEvento,
      valor: product.preco
    });

    await connection.commit();

    return rentalRepository.findById(aluguelId);
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function listRentals() {
  return rentalRepository.findAll();
}

async function getRental(id) {
  const rental = await rentalRepository.findById(id);

  if (!rental) {
    throw new AppError("Aluguel não encontrado.", 404);
  }

  return rental;
}

module.exports = {
  createRental,
  listRentals,
  getRental
};
