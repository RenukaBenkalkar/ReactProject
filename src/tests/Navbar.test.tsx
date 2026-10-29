import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, test, expect } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import Navbar from "../components/Navbar";

test("shows the navigation links on the Home page", () => {
    render(
        <MemoryRouter initialEntries={["/"]}>
            <Navbar />
        </MemoryRouter>
    );

    expect(
        screen.getByRole("link", { name: "Home" })
    ).toBeInTheDocument();
});