const request = require("supertest");
const app = require("../rest/app"); // ajuste caminho conforme sua estrutura

describe("Auth Endpoints", () => {
  const user = {
    name: "Novo Usuário",
    email: "novo@email.com",
    password: "senha123",
  };

  it("Deve registrar um novo usuário", async () => {
    const res = await request(app).post("/api/users/register").send(user);
    expect([200, 201, 409]).toContain(res.statusCode);
  });

  it("Deve logar o usuário e retornar token JWT", async () => {
    const res = await request(app).post("/api/users/login").send({
      email: user.email,
      password: user.password,
    });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
  });
});
