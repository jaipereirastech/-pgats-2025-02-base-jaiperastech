# PGATS 2025-02 Base – API REST e GraphQL

Repositório base para a disciplina **Automação de Testes de Software (Turma 2)**.  
Contém endpoints de autenticação e checkout, testes automatizados com **Mocha/Chai/Supertest**, e integração contínua via **GitHub Actions**.

---

## 🚀 Instalação

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/juliodelimas/pgats-2025-02-base.git
cd pgats-2025-02-base
npm install
Dependências principais:

express – framework web

apollo-server-express – servidor GraphQL

graphql – core GraphQL

jsonwebtoken – autenticação JWT

swagger-ui-express – documentação Swagger

Dependências de desenvolvimento:

mocha – framework de testes

chai – assertions

supertest – testes de endpoints HTTP

⚙️ Scripts
Executar os testes:

bash
Copiar código
npm test
Roda todos os testes em __tests__/**/*.test.js com timeout de 5000ms.

🔗 Endpoints REST
Registro de usuário
POST /api/users/register

Body JSON:

json
Copiar código
{
  "name": "Novo Usuário",
  "email": "usuario@email.com",
  "password": "senha123"
}
Retorno: 201 Created com os dados do usuário registrado.

Login
POST /api/users/login

Body JSON:

json
Copiar código
{
  "email": "usuario@email.com",
  "password": "senha123"
}
Retorno: 200 OK com token JWT:

json
Copiar código
{
  "token": "<TOKEN_JWT>"
}
Checkout
POST /api/checkout

Requer header: Authorization: Bearer <TOKEN_JWT>

Body JSON (boleto):

json
Copiar código
{
  "items": [{"productId": 1, "quantity": 2}],
  "freight": 20,
  "paymentMethod": "boleto"
}
Body JSON (cartão de crédito):

json
Copiar código
{
  "items": [{"productId": 2, "quantity": 1}],
  "freight": 15,
  "paymentMethod": "credit_card",
  "cardData": {
    "number": "4111111111111111",
    "name": "Nome do Titular",
    "expiry": "12/30",
    "cvv": "123"
  }
}
Retorno: 200 OK com detalhes do checkout realizado.

💻 Chamadas via curl
Registro de usuário:

bash
Copiar código
curl -X POST http://localhost:3000/api/users/register \
-H "Content-Type: application/json" \
-d '{"name":"Novo Usuário","email":"usuario@email.com","password":"senha123"}'
Login:

bash
Copiar código
curl -X POST http://localhost:3000/api/users/login \
-H "Content-Type: application/json" \
-d '{"email":"usuario@email.com","password":"senha123"}'
Checkout (boleto):

bash
Copiar código
curl -X POST http://localhost:3000/api/checkout \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <TOKEN_JWT>" \
-d '{
  "items": [{"productId":1,"quantity":2}],
  "freight": 20,
  "paymentMethod": "boleto"
}'
Checkout (cartão de crédito):

bash
Copiar código
curl -X POST http://localhost:3000/api/checkout \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <TOKEN_JWT>" \
-d '{
  "items": [{"productId":2,"quantity":1}],
  "freight": 15,
  "paymentMethod": "credit_card",
  "cardData": {
    "number": "4111111111111111",
    "name": "Nome do Titular",
    "expiry": "12/30",
    "cvv": "123"
  }
}'
📊 GraphQL
Registro de usuário
graphql
Copiar código
mutation Register($name: String!, $email: String!, $password: String!) {
  register(name: $name, email: $email, password: $password) {
    email
    name
  }
}
Variables:

json
Copiar código
{
  "name": "Julio",
  "email": "julio@abc.com",
  "password": "123456"
}
Login
graphql
Copiar código
mutation Login($email: String!, $password: String!) {
  login(email: $email, password: $password) {
    token
  }
}
Variables:

json
Copiar código
{
  "email": "julio@abc.com",
  "password": "123456"
}
Checkout (boleto)
graphql
Copiar código
mutation Checkout($items: [CheckoutItemInput!]!, $freight: Float!, $paymentMethod: String!) {
  checkout(items: $items, freight: $freight, paymentMethod: $paymentMethod) {
    freight
    items { productId quantity }
    paymentMethod
    userId
    valorFinal
  }
}
Variables:

json
Copiar código
{
  "items": [{"productId":1,"quantity":2},{"productId":2,"quantity":1}],
  "freight": 10,
  "paymentMethod": "boleto"
}
Checkout (cartão de crédito)
graphql
Copiar código
mutation Checkout($items: [CheckoutItemInput!]!, $freight: Float!, $paymentMethod: String!, $cardData: CardDataInput!) {
  checkout(items: $items, freight: $freight, paymentMethod: $paymentMethod, cardData: $cardData) {
    valorFinal
    paymentMethod
    freight
    items { productId quantity }
  }
}
Variables:

json
Copiar código
{
  "items": [{"productId":1,"quantity":2},{"productId":2,"quantity":1}],
  "freight": 10,
  "paymentMethod": "credit_card",
  "cardData": {
    "cvv": "123",
    "expiry": "10/04",
    "name": "Julio Costa",
    "number": "1234432112344321"
  }
}
Consultar usuários
graphql
Copiar código
query Users {
  users {
    email
    name
  }
}
🧪 Testes Automatizados
Localizados em __tests__/:

Auth Endpoints – registro e login

Checkout Endpoints – checkout com boleto e cartão

Executar:

bash
Copiar código
npm test
⚡ Integração Contínua (CI/CD)
Workflow GitHub Actions configurado para rodar testes automaticamente

Ambiente Node.js 20.x

Serviço Postgres 15 para testes

Variável DATABASE_URL configurada para CI

📌 Observações
Checkout só com token JWT válido

Pagamento com cartão: 5% de desconto

Banco de dados em memória para desenvolvimento

Swagger disponível em: http://localhost:3000/api-docs

Playground GraphQL: http://localhost:4000/graphql

🔗 Links
Repositório GitHub: https://github.com/juliodelimas/pgats-2025-02-base
