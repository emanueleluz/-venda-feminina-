const produtos = [
  {
    id: 1,
    nome: "Blusa Moderna",
    categoria: "Blusas",
    preco: 60,
    tipo: "compra",
    tamanhos: ["P", "M", "G"],
    cor: "rose"
  },
  {
    id: 2,
    nome: "Blusa Social",
    categoria: "Blusas",
    preco: 80,
    tipo: "compra",
    tamanhos: ["P", "M", "G"],
    cor: "lilac"
  },
  {
    id: 3,
    nome: "Short Jeans",
    categoria: "Shorts",
    preco: 95,
    tipo: "compra",
    tamanhos: ["P", "M", "G"],
    cor: "denim"
  },
  {
    id: 4,
    nome: "Short Alfaiataria",
    categoria: "Shorts",
    preco: 100,
    tipo: "compra",
    tamanhos: ["P", "M", "G"],
    cor: "olive"
  },
  {
    id: 5,
    nome: "Tênis Casual",
    categoria: "Tênis",
    preco: 200,
    tipo: "compra",
    tamanhos: ["36", "37", "38", "39", "40"],
    cor: "sand"
  },
  {
    id: 6,
    nome: "Jaqueta Oversized",
    categoria: "Jaquetas",
    preco: 200,
    tipo: "compra",
    tamanhos: ["P", "M", "G"],
    cor: "graphite"
  },
  {
    id: 7,
    nome: "Sandália Elegante",
    categoria: "Sandálias",
    preco: 120,
    tipo: "compra",
    tamanhos: ["34", "35", "36", "37", "38"],
    cor: "gold"
  },
  {
    id: 101,
    nome: "Vestido Elegante",
    categoria: "Vestidos",
    preco: 150,
    tipo: "aluguel",
    tamanhos: ["P", "M", "G"],
    disponivel: true,
    cor: "emerald"
  },
  {
    id: 102,
    nome: "Vestido Luxo",
    categoria: "Vestidos",
    preco: 200,
    tipo: "aluguel",
    tamanhos: ["P", "M", "G"],
    disponivel: false,
    cor: "wine"
  },
  {
    id: 103,
    nome: "Vestido Midi",
    categoria: "Vestidos",
    preco: 170,
    tipo: "aluguel",
    tamanhos: ["P", "M", "G", "GG"],
    disponivel: true,
    cor: "navy"
  }
];

const formatarMoeda = (valor) => {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
};
