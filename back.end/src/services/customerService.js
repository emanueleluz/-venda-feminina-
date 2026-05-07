const customerRepository = require("../repositories/customerRepository");
const { AppError } = require("../utils/AppError");

async function createCustomer(data) {
  if (!data.nome) {
    throw new AppError("Nome do cliente é obrigatório.");
  }

  const existingCustomer = await customerRepository.findByEmail(data.email);

  if (existingCustomer) {
    return existingCustomer;
  }

  return customerRepository.create({
    nome: data.nome.trim(),
    email: data.email || null,
    telefone: data.telefone || null
  });
}

module.exports = {
  createCustomer
};
