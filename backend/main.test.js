const request = require("supertest");
const express = require("express");


describe("Test", () => {
  it("validated with transaction works", async () => {

    const payload = {amount: 1, description: "description"}
    const response = await request(app)
      .post("/transaction")
      .send(payload)

      expect(response.status).toBeEqual(201)
      expect(response.body).toBeEqual(payload)
  });
});
