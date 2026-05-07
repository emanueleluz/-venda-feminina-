const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { env } = require("./config/env");
const routes = require("./routes");
const { notFoundHandler } = require("./middlewares/notFoundHandler");
const { errorHandler } = require("./middlewares/errorHandler");

const app = express();

app.use(helmet());
app.use(cors({
  origin: env.frontendOrigin || true
}));
app.use(express.json());

app.get("/", (request, response) => {
  response.json({
    nome: "LunaCloset API",
    status: "online",
    versao: "1.0.0"
  });
});

app.use("/api", routes);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
