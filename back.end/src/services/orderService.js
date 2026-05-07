const { pool } = require("../config/database");
const customerRepository = require("../repositories/customerRepository");
const orderRepository = require("../repositories/orderRepository");
const productRepository = require("../repositories/productRepository");
const { AppError } = require("../utils/AppError");

async function createOrder(data) {
  if (!Array.isArray(data.itens) || data.itens.length === 0) {
    throw new AppError("O pedido precisa ter pelo menos um item.");
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const customer = await customerRepository.findOrCreate(data.cliente, connection);
    const normalizedItems = [];

    for (const item of data.itens) {
      if (!item.produtoId || !item.tamanho) {
        throw new AppError("Cada item precisa ter produtoId e tamanho.");
      }

      const product = await productRepository.findById(item.produtoId);

      if (!product) {
        throw new AppError(`Produto ${item.produtoId} não encontrado.`, 404);
      }

      if (product.tipo !== "compra") {
        throw new AppError(`${product.nome} não é um produto de compra.`);
      }

      const quantidade = Number(item.quantidade) || 1;

      if (product.estoque < quantidade) {
        throw new AppError(`Estoque insuficiente para ${product.nome}.`);
      }

      normalizedItems.push({
        produtoId: product.id,
        nome: product.nome,
        tamanho: item.tamanho,
        quantidade,
        precoUnitario: product.preco
      });
    }

    const total = normalizedItems.reduce((sum, item) => {
      return sum + item.precoUnitario * item.quantidade;
    }, 0);

    const pedidoId = await orderRepository.createOrder(connection, {
      clienteId: customer ? customer.id : null,
      total
    });

    for (const item of normalizedItems) {
      await orderRepository.createOrderItem(connection, {
        pedidoId,
        ...item
      });

      await productRepository.updateStock(connection, item.produtoId, item.quantidade);
    }

    await connection.commit();

    return orderRepository.findById(pedidoId);
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function listOrders() {
  return orderRepository.findAll();
}

async function getOrder(id) {
  const order = await orderRepository.findById(id);

  if (!order) {
    throw new AppError("Pedido não encontrado.", 404);
  }

  return order;
}

module.exports = {
  createOrder,
  listOrders,
  getOrder
};
