const productService = require("../services/productService");

async function index(request, response) {
  const filters = {
    tipo: request.query.tipo,
    categoriaId: request.query.categoriaId ? Number(request.query.categoriaId) : undefined,
    disponivel: request.query.disponivel === undefined
      ? undefined
      : request.query.disponivel === "true"
  };

  const products = await productService.listProducts(filters);
  response.json(products);
}

async function show(request, response) {
  const product = await productService.getProduct(Number(request.params.id));
  response.json(product);
}

async function store(request, response) {
  const product = await productService.createProduct(request.body);
  response.status(201).json(product);
}

module.exports = {
  index,
  show,
  store
};
