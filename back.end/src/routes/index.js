const { Router } = require("express");
const categoryRoutes = require("./categoryRoutes");
const productRoutes = require("./productRoutes");
const customerRoutes = require("./customerRoutes");
const orderRoutes = require("./orderRoutes");
const rentalRoutes = require("./rentalRoutes");

const routes = Router();

routes.get("/health", (request, response) => {
  response.json({ status: "ok" });
});

routes.use("/categorias", categoryRoutes);
routes.use("/produtos", productRoutes);
routes.use("/clientes", customerRoutes);
routes.use("/pedidos", orderRoutes);
routes.use("/alugueis", rentalRoutes);

module.exports = routes;
