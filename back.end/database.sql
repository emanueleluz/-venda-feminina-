CREATE DATABASE IF NOT EXISTS luna_closet
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE luna_closet;

DROP TABLE IF EXISTS alugueis;
DROP TABLE IF EXISTS pedido_itens;
DROP TABLE IF EXISTS pedidos;
DROP TABLE IF EXISTS clientes;
DROP TABLE IF EXISTS produtos;
DROP TABLE IF EXISTS categorias;

CREATE TABLE categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(80) NOT NULL UNIQUE,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE produtos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  categoria_id INT NOT NULL,
  nome VARCHAR(120) NOT NULL,
  tipo ENUM('compra', 'aluguel') NOT NULL,
  preco DECIMAL(10, 2) NOT NULL,
  tamanhos VARCHAR(80) NOT NULL,
  cor_referencia VARCHAR(40),
  disponivel BOOLEAN NOT NULL DEFAULT TRUE,
  estoque INT NOT NULL DEFAULT 0,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_produtos_categorias
    FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

CREATE TABLE clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(160) UNIQUE,
  telefone VARCHAR(30),
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pedidos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente_id INT,
  status ENUM('rascunho', 'confirmado', 'pago', 'cancelado') NOT NULL DEFAULT 'confirmado',
  total DECIMAL(10, 2) NOT NULL DEFAULT 0,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pedidos_clientes
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

CREATE TABLE pedido_itens (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pedido_id INT NOT NULL,
  produto_id INT NOT NULL,
  tamanho VARCHAR(10) NOT NULL,
  quantidade INT NOT NULL DEFAULT 1,
  preco_unitario DECIMAL(10, 2) NOT NULL,
  CONSTRAINT fk_itens_pedidos
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
  CONSTRAINT fk_itens_produtos
    FOREIGN KEY (produto_id) REFERENCES produtos(id)
);

CREATE TABLE alugueis (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente_id INT,
  produto_id INT NOT NULL,
  tamanho VARCHAR(10) NOT NULL,
  data_evento DATE NOT NULL,
  status ENUM('reservado', 'retirado', 'devolvido', 'cancelado') NOT NULL DEFAULT 'reservado',
  valor DECIMAL(10, 2) NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_alugueis_clientes
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
  CONSTRAINT fk_alugueis_produtos
    FOREIGN KEY (produto_id) REFERENCES produtos(id)
);

INSERT INTO categorias (nome) VALUES
  ('Blusas'),
  ('Shorts'),
  ('Tênis'),
  ('Jaquetas'),
  ('Sandálias'),
  ('Vestidos');

INSERT INTO produtos (categoria_id, nome, tipo, preco, tamanhos, cor_referencia, disponivel, estoque) VALUES
  (1, 'Blusa Moderna', 'compra', 60.00, 'P,M,G', 'rose', TRUE, 12),
  (1, 'Blusa Social', 'compra', 80.00, 'P,M,G', 'lilac', TRUE, 8),
  (2, 'Short Jeans', 'compra', 95.00, 'P,M,G', 'denim', TRUE, 10),
  (2, 'Short Alfaiataria', 'compra', 100.00, 'P,M,G', 'olive', TRUE, 7),
  (3, 'Tênis Casual', 'compra', 200.00, '36,37,38,39,40', 'sand', TRUE, 9),
  (4, 'Jaqueta Oversized', 'compra', 200.00, 'P,M,G', 'graphite', TRUE, 5),
  (5, 'Sandália Elegante', 'compra', 120.00, '34,35,36,37,38', 'gold', TRUE, 6),
  (6, 'Vestido Elegante', 'aluguel', 150.00, 'P,M,G', 'emerald', TRUE, 1),
  (6, 'Vestido Luxo', 'aluguel', 200.00, 'P,M,G', 'wine', FALSE, 1),
  (6, 'Vestido Midi', 'aluguel', 170.00, 'P,M,G,GG', 'navy', TRUE, 1);
