function notFoundHandler(request, response) {
  response.status(404).json({
    erro: "Rota não encontrada."
  });
}

module.exports = { notFoundHandler };
