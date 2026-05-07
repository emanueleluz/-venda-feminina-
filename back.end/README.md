# LunaCloset API

Back-end completo da loja LunaCloset, com API REST para produtos, categorias, clientes, pedidos e aluguéis.

## Tecnologias

- Node.js
- Express
- MySQL
- mysql2
- dotenv
- cors
- helmet

## Preparar o banco

Entre no MySQL e execute:

```sql
SOURCE C:/Users/emanuele_luz/Desktop/loja feminina/back.end/database.sql;
```

## Configurar ambiente

Copie `.env.example` para `.env` e ajuste os dados do MySQL:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=luna_closet
FRONTEND_ORIGIN=http://localhost:5500
```

## Instalar e rodar

```bash
npm install
npm run dev
```

Ou em modo normal:

```bash
npm start
```

API local:

```text
http://localhost:3000
```

## Rotas principais

### Saúde

```http
GET /api/health
```

### Categorias

```http
GET /api/categorias
```

### Produtos

```http
GET /api/produtos
GET /api/produtos?tipo=compra
GET /api/produtos?tipo=aluguel&disponivel=true
GET /api/produtos/:id
POST /api/produtos
```

Exemplo para criar produto:

```json
{
  "nome": "Blusa Canelada",
  "categoriaId": 1,
  "tipo": "compra",
  "preco": 79.9,
  "tamanhos": ["P", "M", "G"],
  "corReferencia": "rose",
  "disponivel": true,
  "estoque": 10
}
```

### Clientes

```http
POST /api/clientes
```

```json
{
  "nome": "Maria Silva",
  "email": "maria@email.com",
  "telefone": "11999999999"
}
```

### Pedidos de compra

```http
GET /api/pedidos
GET /api/pedidos/:id
POST /api/pedidos
```

```json
{
  "cliente": {
    "nome": "Maria Silva",
    "email": "maria@email.com",
    "telefone": "11999999999"
  },
  "itens": [
    {
      "produtoId": 1,
      "tamanho": "M",
      "quantidade": 2
    }
  ]
}
```

### Aluguéis

```http
GET /api/alugueis
GET /api/alugueis/:id
POST /api/alugueis
```

```json
{
  "cliente": {
    "nome": "Maria Silva",
    "email": "maria@email.com",
    "telefone": "11999999999"
  },
  "produtoId": 101,
  "tamanho": "M",
  "dataEvento": "2026-06-15"
}
```

## Estrutura

```text
src/
  config/
  controllers/
  middlewares/
  repositories/
  routes/
  services/
  utils/
```

O front-end ainda pode continuar usando `localStorage`, mas agora já existe API para conectar os carrinhos ao banco.
