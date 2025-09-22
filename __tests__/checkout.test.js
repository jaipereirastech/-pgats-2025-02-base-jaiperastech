// __tests__/checkout.test.js
const chai = require("chai");
const expect = chai.expect;
const request = require("supertest");
const app = require("../rest/app"); // caminho do seu app

describe("Checkout Endpoints", function () {
  let token;

  // Criar usuário e pegar token antes dos testes
  before(async function () {
    // Registro do usuário
    await request(app).post("/api/users/register").send({
      name: "Usuário Checkout",
      email: "checkout@email.com",
      password: "senha123",
    });

    // Login do usuário
    const res = await request(app).post("/api/users/login").send({
      email: "checkout@email.com",
      password: "senha123",
    });

    expect(res.status).to.equal(200);
    token = res.body.token;
    expect(token).to.exist;
  });

  it("Deve realizar checkout com boleto", async function () {
    const res = await request(app)
      .post("/api/checkout")
      .set("Authorization", `Bearer ${token}`)
      .send({
        items: [{ productId: 1, quantity: 2 }],
        freight: 20,
        paymentMethod: "boleto",
      });

    expect(res.status).to.equal(200);
    expect(res.body.paymentMethod).to.equal("boleto");
    expect(res.body.items).to.have.lengthOf(1);
    expect(res.body.freight).to.equal(20);
  });

  it("Deve realizar checkout com cartão de crédito", async function () {
    const res = await request(app)
      .post("/api/checkout")
      .set("Authorization", `Bearer ${token}`)
      .send({
        items: [{ productId: 2, quantity: 1 }],
        freight: 15,
        paymentMethod: "credit_card",
        cardData: {
          number: "4111111111111111",
          name: "Nome do Titular",
          expiry: "12/30",
          cvv: "123",
        },
      });

    expect(res.status).to.equal(200);
    expect(res.body.paymentMethod).to.equal("credit_card");
    expect(res.body.items).to.have.lengthOf(1);
    expect(res.body.freight).to.equal(15);
  });
});
