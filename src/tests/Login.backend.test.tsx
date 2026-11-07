/**
 * @jest-environment node
 */

import { test, expect, jest, beforeEach } from "@jest/globals";

//Mock secret for the session, instead of using the real secret session
process.env.SESSION_SECRET = "test-session-secret";


//Mock MySQL package
jest.mock("../../backend/node_modules/mysql2", () => {
    const execute = jest.fn();

    return {
    createPool: jest.fn(() => ({
        promise: () => ({ execute }),
    })),
    };
});


const request = require("supertest");
const app = require("../../backend/server");
const mysql = require("../../backend/node_modules/mysql2");
const execute = mysql.createPool().promise().execute;

beforeEach(() => {
    execute.mockReset();
});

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


test("return 401 when the email is unknown", async () => {
    execute.mockResolvedValueOnce([[]]);

    const response = await request(app)
        .post("/api/login")
        .send({
            email: "example@example.com",
            password: "test-password",
        });

        expect(response.status).toBe(401);
        expect(response.body.message).toBe("Invalid email or password");
});

