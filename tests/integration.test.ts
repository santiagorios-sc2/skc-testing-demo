import { it, expect } from "vitest";
import request from "supertest";
import app from "../src/server";

it("API Integration - Crear tarea", async () => {
  const res = await request(app)
    .post("/api/tasks")
    .send({ title: "Test Integracion", days: 3 });

  expect(res.status).toBe(201);
  expect(res.body.priority).toBe("Media");
});
