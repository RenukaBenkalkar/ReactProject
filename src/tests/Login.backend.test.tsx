/**
 * @jest-environment node
 */

import { test, expect, jest } from "@jest/globals";

//Mock secret for the session, instead of using the real secret session
process.env.SESSION_SECRET = "test-session-secret";


//Mock MySQL package
jest.mock("../../backend/node_modules/mysql2", () => ({
    createPool: jest.fn(() => ({
        promise: () => ({
            execute: jest.fn(),
        }),
    })),
}));


const request = require("supertest");
const app = require("../../backend/server");

test("return 400 if login fields are empty", async () => {
    const response = await request (app)
    .post("/api/login")
    .send({ email: "", password: "" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Email and password are required");
});

test("return 400 if email is missing", async () => {
    const response = await request(app)
    .post("/api/login")
    .send({ password: "test-password" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Email and password are required");
});

test("return 400 if password is missing", async () => {
    const response = await request(app)
    .post("/api/login")
    .send({ email: "test@example.com" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Email and password are required");
});