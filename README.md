# 📊 API de Controle Financeiro

Uma API REST construída em **Node.js + Express** para gerenciar usuários, categorias e transações financeiras (entradas e saídas).  
Banco de dados utilizado: **PostgreSQL**.  
Autenticação via **JWT** e segurança de senhas com **bcrypt**.  

---

## 🚀 Tecnologias Utilizadas
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [PostgreSQL](https://www.postgresql.org/)
- [pg](https://node-postgres.com/)
- [bcrypt](https://www.npmjs.com/package/bcrypt)
- [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken)
- [nodemon](https://www.npmjs.com/package/nodemon)

---

## 📂 Estrutura do Projeto
```
📦 api-controle-financeiro
 ┣ 📂 src
 ┃ ┣ 📂 config
 ┃ ┃ ┗ 📜 db.js          # Conexão com o banco
 ┃ ┣ 📂 controllers
 ┃ ┃ ┣ 📜 controleAuth.js
 ┃ ┃ ┣ 📜 controleTransactions.js
 ┃ ┃ ┣ 📜 controleBalance.js
 ┃ ┃ ┣ 📜 controleCategory.js
 ┃ ┃ ┗ 📜 controleUsers.js
 ┃ ┣ 📂 middleware
 ┃ ┃ ┗ 📜 authMiddleware.js
 ┃ ┣ 📂 routes
 ┃ ┃ ┣ 📜 authRoutes.js
 ┃ ┃ ┣ 📜 transactionRoutes.js
 ┃ ┃ ┣ 📜 categoryRoutes.js
 ┃ ┃ ┣ 📜 balanceRoutes.js
 ┃ ┃ ┗ 📜 userRoutes.js
 ┣ 📜 server.js
 ┗ 📜 package.json
 
```

---

## 🛠️ Instalação

### 1️⃣ Clone o repositório
```bash
git clone https://github.com/seu-usuario/API-controle-financeiro.git
cd API-controle-financeiro
```

### 2️⃣ Instale as dependências
```bash
npm install express pg bcrypt jsonwebtoken nodemon
```

### 3️⃣ Configure o banco PostgreSQL
Execute no seu banco:
```sql
CREATE DATABASE controle;

\c controle

CREATE TABLE tb_users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(250) NOT NULL,
  email VARCHAR(250) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  status BOOLEAN DEFAULT TRUE
);

CREATE TABLE tb_categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE tb_transactions (
  id SERIAL PRIMARY KEY,
  name VARCHAR(250) NOT NULL,
  value NUMERIC(10,2) NOT NULL,
  date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  type VARCHAR(7) NOT NULL CHECK (type IN ('entrada', 'saida')),
  id_users INT REFERENCES tb_users(id),
  id_categories INT REFERENCES tb_categories(id)
);
```

### 4️⃣ Configure variáveis de ambiente
Crie um arquivo `.env` na raiz:
```env
PORT=3000
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_HOST=localhost
DB_PORT=5432
DB_NAME=controle_financeiro
JWT_SECRET=sua_chave_secreta
```

### 5️⃣ Inicie o servidor
```bash
npm run dev
```

---

## 📌 Endpoints

### 🔑 Autenticação
#### Registrar usuário
`POST /auth/register`
##### Request
```json
{
  "name": "Júlio",
  "email": "julio@email.com",
  "password": "123456"
}
```
##### Response
```json
{
  "message": "Usuário registrado com sucesso"
}
```

#### Login
`POST /auth/login`
##### Request
```json
{
  "email": "julio@email.com",
  "password": "123456"
}
```
##### Response
```json
{
  "token": "jwt_token_aqui"
}
```

---

### 👤 Usuários
#### Listar usuários
`GET /users`  
🔒 Necessário **token JWT**.  

##### Response
```json
[
  {
    "id": 1,
    "name": "Júlio",
    "email": "julio@email.com",
    "status": true
  }
]
```

---

### 💰 Transações
#### Listar transações
`GET /transactions`  
🔒 Necessário **token JWT**.  

##### Response
```json
[
  {
    "id": 1,
    "name": "Salário",
    "value": 3500.00,
    "date": "2025-09-30T12:00:00.000Z",
    "type": "entrada",
    "id_users": 1,
    "id_categories": 2
  }
]
```

#### Criar transação
`POST /transactions`
##### Request
```json
{
  "name": "Mercado",
  "value": 250.00,
  "type": "saida",
  "id_categories": 1
}
```
##### Response
```json
{
  "message": "Transação cadastrada com sucesso"
}
```

#### Calcular saldo
`GET /balance`  
##### Response
```json
{
  "saldo": 3250.00
}
```

---

### 🏷️ Categorias
#### Listar categorias
`GET /categories`  
##### Response
```json
[
  {
    "id": 1,
    "name": "Alimentação"
  },
  {
    "id": 2,
    "name": "Salário"
  }
]
```

#### Criar categoria
`POST /categories`
##### Request
```json
{
  "name": "Transporte"
}
```
##### Response
```json
{
  "message": "Categoria criada com sucesso"
}
```

---

## 🎨 Exemplo de Fluxo no Insomnia
1. **POST /auth/register** → cria usuário.  
2. **POST /auth/login** → copia o token.  
3. Em rotas protegidas, vá em **Auth → Bearer Token** e cole o token.  
4. Teste as rotas `/transactions`, `/balance` e `/categories`.  

---

## 💡 Dicas
- Sempre criptografe a senha com **bcrypt**.
- Sempre valide o **token JWT** no middleware antes de acessar rotas protegidas.
- Mantenha a chave JWT secreta no `.env`.

---

## ✨ Autor
👨‍💻 Projeto desenvolvido por **Júlio César**  
📚 Estudante de Análise e Desenvolvimento de Sistemas  
