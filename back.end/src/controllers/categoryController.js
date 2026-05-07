const categoryRepository = require("../repositories/categoryRepository");

async function index(request, response) {
  const categories = await categoryRepository.findAll();
  response.json(categories);
}

module.exports = {
  index
};
