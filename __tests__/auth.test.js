// __tests__/auth.test.js
const chai = require("chai");
const expect = chai.expect;
const request = require("supertest");
const app = require("../rest/app");

describe("Auth Endpoints", function () {
  const testUser = {
    name: "Teste Usuário",
    email: "teste@email.com",
    password: "123456",
  };

  it("Deve registrar um novo usuário", async function () {
    const res = await request(app).post("/api/users/register").send(testUser);

    // Ajuste: depende do que a rota retorna
    // Se retornar usuário:
    if (res.body.email) {
      expect(res.status).to.equal(201);
      expect(res.body.email).to.equal(testUser.email);
    } else {
      expect(res.status).to.equal(201);
    }
  });

  it("Deve logar o usuário e retornar token JWT", async function () {
    const res = await request(app).post("/api/users/login").send({
      email: testUser.email,
      password: testUser.password,
    });

    expect(res.status).to.equal(200);
    expect(res.body.token).to.exist;
  });
});
