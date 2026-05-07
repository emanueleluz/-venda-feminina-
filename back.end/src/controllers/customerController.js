const customerService = require("../services/customerService");

async function store(request, response) {
  const customer = await customerService.createCustomer(request.body);
  response.status(201).json(customer);
}

module.exports = {
  store
};
