const { AppError } = require("../utils/AppError");

function errorHandler(error, request, response, next) {
  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      erro: error.message
    });
  }

  console.error(error);

  return response.status(500).json({
    erro: "Erro interno do servidor."
  });
}

module.exports = { errorHandler };
