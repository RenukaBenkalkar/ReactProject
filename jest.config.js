export default {
    testEnvironment: "jsdom",
    setupFiles: ["<rootDir>/jest.setup.js"],
    setupFilesAfterEnv:["@testing-library/jest-dom"],
}