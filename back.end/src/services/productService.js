const categoryRepository = require("../repositories/categoryRepository");
const productRepository = require("../repositories/productRepository");
const { AppError } = require("../utils/AppError");

const TIPOS_VALIDOS = ["compra", "aluguel"];

async function listProducts(filters) {
  return productRepository.findAll(filters);
}

async function getProduct(id) {
  const product = await productRepository.findById(id);

  if (!product) {
    throw new AppError("Produto não encontrado.", 404);
  }

  return product;
}

async function createProduct(data) {
  if (!data.nome || !data.categoriaId || !data.tipo || data.preco === undefined) {
    throw new AppError("Nome, categoriaId, tipo e preço são obrigatórios.");
  }

  if (!TIPOS_VALIDOS.includes(data.tipo)) {
    throw new AppError("Tipo deve ser 'compra' ou 'aluguel'.");
  }

  if (!Array.isArray(data.tamanhos) || data.tamanhos.length === 0) {
    throw new AppError("Informe pelo menos um tamanho.");
  }

  const category = await categoryRepository.findById(data.categoriaId);

  if (!category) {
    throw new AppError("Categoria não encontrada.", 404);
  }

  return productRepository.create({
    nome: data.nome.trim(),
    categoriaId: data.categoriaId,
    tipo: data.tipo,
    preco: Number(data.preco),
    tamanhos: data.tamanhos,
    corReferencia: data.corReferencia,
    disponivel: data.disponivel !== false,
    estoque: Number(data.estoque) || 0
  });
}

module.exports = {
  listProducts,
  getProduct,
  createProduct
};
