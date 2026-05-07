const CHAVE_CARRINHO_COMPRAS = "lunaClosetCarrinhoCompras";

const catalogo = document.getElementById("catalogo-compras");
const listaCarrinho = document.getElementById("carrinho");
const totalCarrinho = document.getElementById("total-carrinho");

function buscarCarrinho() {
  return JSON.parse(localStorage.getItem(CHAVE_CARRINHO_COMPRAS)) || [];
}

function salvarCarrinho(carrinho) {
  localStorage.setItem(CHAVE_CARRINHO_COMPRAS, JSON.stringify(carrinho));
}

function gerarId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function criarOpcoes(tamanhos) {
  return tamanhos.map((tamanho) => `<option value="${tamanho}">${tamanho}</option>`).join("");
}

function renderizarCatalogo() {
  const produtosCompra = produtos.filter((produto) => produto.tipo === "compra");
  const categorias = [...new Set(produtosCompra.map((produto) => produto.categoria))];

  catalogo.innerHTML = categorias.map((categoria) => {
    const cards = produtosCompra
      .filter((produto) => produto.categoria === categoria)
      .map((produto) => `
        <article class="product-card">
          <div class="product-visual color-${produto.cor}" aria-hidden="true"></div>
          <div class="product-info">
            <span class="product-category">${produto.categoria}</span>
            <h3>${produto.nome}</h3>
            <p class="price">${formatarMoeda(produto.preco)}</p>
            <div class="product-controls">
              <label for="tamanho-${produto.id}">Tamanho</label>
              <select id="tamanho-${produto.id}" data-size="${produto.id}">
                ${criarOpcoes(produto.tamanhos)}
              </select>
            </div>
            <button class="button product-button" type="button" data-buy="${produto.id}">Adicionar ao carrinho</button>
          </div>
        </article>
      `)
      .join("");

    return `
      <section class="category-block">
        <h2>${categoria}</h2>
        <div class="products-grid">${cards}</div>
      </section>
    `;
  }).join("");
}

function adicionarAoCarrinho(produtoId) {
  const produto = produtos.find((item) => item.id === produtoId);
  const tamanho = document.querySelector(`[data-size="${produtoId}"]`).value;
  const carrinho = buscarCarrinho();

  carrinho.push({
    id: gerarId(),
    produtoId: produto.id,
    nome: produto.nome,
    preco: produto.preco,
    tamanho
  });

  salvarCarrinho(carrinho);
  renderizarCarrinho();
}

function removerItem(itemId) {
  const carrinhoAtualizado = buscarCarrinho().filter((item) => item.id !== itemId);
  salvarCarrinho(carrinhoAtualizado);
  renderizarCarrinho();
}

function limparCarrinho() {
  salvarCarrinho([]);
  renderizarCarrinho();
}

function renderizarCarrinho() {
  const carrinho = buscarCarrinho();
  const total = carrinho.reduce((soma, item) => soma + item.preco, 0);

  listaCarrinho.innerHTML = carrinho.length
    ? carrinho.map((item) => `
        <li>
          <span>${item.nome} - Tam. ${item.tamanho}</span>
          <strong>${formatarMoeda(item.preco)}</strong>
          <button type="button" aria-label="Remover ${item.nome}" data-remove="${item.id}">Remover</button>
        </li>
      `).join("")
    : "<li class=\"empty-cart\">Seu carrinho está vazio.</li>";

  totalCarrinho.textContent = `Total: ${formatarMoeda(total)}`;
}

catalogo.addEventListener("click", (event) => {
  const botaoComprar = event.target.closest("[data-buy]");

  if (botaoComprar) {
    adicionarAoCarrinho(Number(botaoComprar.dataset.buy));
  }
});

listaCarrinho.addEventListener("click", (event) => {
  const botaoRemover = event.target.closest("[data-remove]");

  if (botaoRemover) {
    removerItem(botaoRemover.dataset.remove);
  }
});

document.querySelector("[data-clear-cart]").addEventListener("click", limparCarrinho);

renderizarCatalogo();
renderizarCarrinho();
