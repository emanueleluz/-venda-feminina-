const orderService = require("../services/orderService");

async function index(request, response) {
  const orders = await orderService.listOrders();
  response.json(orders);
}

async function show(request, response) {
  const order = await orderService.getOrder(Number(request.params.id));
  response.json(order);
}

async function store(request, response) {
  const order = await orderService.createOrder(request.body);
  response.status(201).json(order);
}

module.exports = {
  index,
  show,
  store
};
