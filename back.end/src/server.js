const app = require("./app");
const { env } = require("./config/env");
const { testConnection } = require("./config/database");

async function startServer() {
  try {
    await testConnection();

    app.listen(env.port, () => {
      console.log(`API LunaCloset rodando em http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error("Erro ao iniciar a API:", error.message);
    process.exit(1);
  }
}

startServer();
