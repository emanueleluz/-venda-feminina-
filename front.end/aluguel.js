const CHAVE_CARRINHO_ALUGUEL = "lunaClosetCarrinhoAluguel";

const catalogoAluguel = document.getElementById("catalogo-aluguel");
const listaCarrinhoAluguel = document.getElementById("carrinho");
const totalCarrinhoAluguel = document.getElementById("total-carrinho");

function buscarReservas() {
  return JSON.parse(localStorage.getItem(CHAVE_CARRINHO_ALUGUEL)) || [];
}

function salvarReservas(reservas) {
  localStorage.setItem(CHAVE_CARRINHO_ALUGUEL, JSON.stringify(reservas));
}

function gerarId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function criarOpcoes(tamanhos) {
  return tamanhos.map((tamanho) => `<option value="${tamanho}">${tamanho}</option>`).join("");
}

function dataMinima() {
  return new Date().toISOString().split("T")[0];
}

function renderizarCatalogoAluguel() {
  const vestidos = produtos.filter((produto) => produto.tipo === "aluguel");

  catalogoAluguel.innerHTML = `
    <div class="products-grid">
      ${vestidos.map((produto) => {
        const statusClasse = produto.disponivel ? "available" : "unavailable";
        const statusTexto = produto.disponivel ? "Disponível" : "Indisponível";

        return `
          <article class="product-card">
            <div class="product-visual color-${produto.cor}" aria-hidden="true"></div>
            <div class="product-info">
              <span class="product-category">${produto.categoria}</span>
              <h3>${produto.nome}</h3>
              <p class="price">${formatarMoeda(produto.preco)} / diária</p>
              <p class="status ${statusClasse}">${statusTexto}</p>
              <div class="product-controls">
                <label for="tamanho-${produto.id}">Tamanho</label>
                <select id="tamanho-${produto.id}" data-size="${produto.id}" ${produto.disponivel ? "" : "disabled"}>
                  ${criarOpcoes(produto.tamanhos)}
                </select>
              </div>
              <div class="product-controls">
                <label for="data-${produto.id}">Data do evento</label>
                <input id="data-${produto.id}" type="date" min="${dataMinima()}" data-date="${produto.id}" ${produto.disponivel ? "" : "disabled"}>
              </div>
              <button class="button product-button" type="button" data-rent="${produto.id}" ${produto.disponivel ? "" : "disabled"}>
                Reservar
              </button>
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function adicionarReserva(produtoId) {
  const produto = produtos.find((item) => item.id === produtoId);
  const tamanho = document.querySelector(`[data-size="${produtoId}"]`).value;
  const data = document.querySelector(`[data-date="${produtoId}"]`).value;

  if (!data) {
    alert("Escolha a data do evento para continuar.");
    return;
  }

  const reservas = buscarReservas();

  reservas.push({
    id: gerarId(),
    produtoId: produto.id,
    nome: produto.nome,
    preco: produto.preco,
    tamanho,
    data
  });

  salvarReservas(reservas);
  renderizarCarrinhoAluguel();
}

function removerReserva(itemId) {
  const reservasAtualizadas = buscarReservas().filter((item) => item.id !== itemId);
  salvarReservas(reservasAtualizadas);
  renderizarCarrinhoAluguel();
}

function limparReservas() {
  salvarReservas([]);
  renderizarCarrinhoAluguel();
}

function renderizarCarrinhoAluguel() {
  const reservas = buscarReservas();
  const total = reservas.reduce((soma, item) => soma + item.preco, 0);

  listaCarrinhoAluguel.innerHTML = reservas.length
    ? reservas.map((item) => `
        <li>
          <span>${item.nome} - Tam. ${item.tamanho} - ${item.data}</span>
          <strong>${formatarMoeda(item.preco)}</strong>
          <button type="button" aria-label="Remover ${item.nome}" data-remove="${item.id}">Remover</button>
        </li>
      `).join("")
    : "<li class=\"empty-cart\">Nenhuma reserva adicionada.</li>";

  totalCarrinhoAluguel.textContent = `Total: ${formatarMoeda(total)}`;
}

catalogoAluguel.addEventListener("click", (event) => {
  const botaoReserva = event.target.closest("[data-rent]");

  if (botaoReserva) {
    adicionarReserva(Number(botaoReserva.dataset.rent));
  }
});

listaCarrinhoAluguel.addEventListener("click", (event) => {
  const botaoRemover = event.target.closest("[data-remove]");

  if (botaoRemover) {
    removerReserva(botaoRemover.dataset.remove);
  }
});

document.querySelector("[data-clear-rentals]").addEventListener("click", limparReservas);

renderizarCatalogoAluguel();
renderizarCarrinhoAluguel();
