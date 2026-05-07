const rentalService = require("../services/rentalService");

async function index(request, response) {
  const rentals = await rentalService.listRentals();
  response.json(rentals);
}

async function show(request, response) {
  const rental = await rentalService.getRental(Number(request.params.id));
  response.json(rental);
}

async function store(request, response) {
  const rental = await rentalService.createRental(request.body);
  response.status(201).json(rental);
}

module.exports = {
  index,
  show,
  store
};
