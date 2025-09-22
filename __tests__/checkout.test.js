const request = require("supertest");
const app = require("../rest/app");

describe("Checkout Endpoints", () => {
  let token;

  beforeAll(async () => {
    // Cria o usuário antes do login
    await request(app).post("/api/users/register").send({
      name: "Usuário Checkout",
      email: "checkout@email.com",
      password: "senha123",
    });

    // Faz login para pegar o token
    const res = await request(app).post("/api/users/login").send({
      email: "checkout@email.com",
      password: "senha123",
    });

    console.log("Login response:", res.body);

    token =
      res.body.token ||
      res.body.accessToken ||
      res.body.jwt ||
      res.body.data?.token ||
      null;

    console.log("Token usado nos testes:", token);

    if (!token) {
      throw new Error("Token JWT não encontrado na resposta de login.");
    }
  });

  it("Deve realizar checkout com boleto", async () => {
    const res = await request(app)
      .post("/api/checkout")
      .set("Authorization", `Bearer ${token}`)
      .send({
        items: [{ productId: 1, quantity: 2 }],
        freight: 20,
        paymentMethod: "boleto",
      });

    console.log("Checkout boleto response:", res.body);

    expect(res.statusCode).toBe(200);
    expect(res.body.paymentMethod).toBe("boleto");
    expect(res.body.items).toHaveLength(1);
    expect(res.body.total).toBe(220); // ou o valor esperado do cálculo
  });

  it("Deve realizar checkout com cartão de crédito", async () => {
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

    console.log("Checkout cartão response:", res.body);

    expect(res.statusCode).toBe(200);
    expect(res.body.paymentMethod).toBe("credit_card");
    expect(res.body.items).toHaveLength(1);
    expect(res.body.total).toBe(204.25); // ou o valor esperado do cálculo
  });
});
