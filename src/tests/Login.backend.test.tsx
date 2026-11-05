/**
 * @jest-environment node
 */

import { test, expect, jest } from "@jest/globals";

//Mock secret for the session, instead of using the real secret session
process.env.SESSION_SECRET = "test-session-secret";


//Mock MySQL package
jest.mock("../../backend/node_modules/mysql12", () => ({
    createPool: jest.fn(() => ({
        promise: () => ({
            execute: jest.fn(),
        }),
    }),
}));


