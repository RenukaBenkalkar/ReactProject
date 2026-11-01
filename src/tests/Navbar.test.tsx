import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, test, expect, jest } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import Navbar from "../components/Navbar";

jest.mock("../assets/wise-wander-logo.svg", () => "test-logo.svg");


test("shows the navigation links on the Home page", () => {
    render(
        <MemoryRouter initialEntries={["/"]}>
            <Navbar />
        </MemoryRouter>
    );

    expect(
        screen.getByRole("link", { name: "Home" })
    ).toBeInTheDocument();

    expect(
        screen.getByRole("link", { name: "Home" })
    ).toHaveAttribute("href", "/");

    expect(
        screen.getByRole("link", { name: "Trip Planner" })
    ).toBeInTheDocument();

    expect(
        screen.getByRole("link", { name: "Trip Planner" })
    ).toHaveAttribute("href", "/TripPlanner");

    expect(
        screen.getByRole("link", { name: "Budget Tracker" })
    ).toBeInTheDocument();

    expect(
        screen.getByRole("link", { name: "Budget Tracker" })
    ).toHaveAttribute("href", "/BudgetTracker");


    expect(
        screen.getByRole("link", { name: "Activity Search" })
    ).toBeInTheDocument();

    expect(
        screen.getByRole("link", { name: "Activity Search" })
    ).toHaveAttribute("href", "/ActivitySearch");
});


test("hides the navigation links on the Login page", () => {
    render(
        <MemoryRouter initialEntries={["/Login"]}>
            <Navbar />
        </MemoryRouter>
    );

    expect(
        screen.queryByRole("navigation", { name: "Main navigation" })
    ).not.toBeInTheDocument();
});