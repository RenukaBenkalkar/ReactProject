import { render, screen, fireEvent } from "@testing-library/react";
import { test, expect } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import BudgetTracker from "../pages/BudgetTracker";


test("Displays the budget tracker page", () => {
    render(<BudgetTracker />);

expect(
    screen.getByText("Budget Tracker")
).toBeInTheDocument();

expect(
    screen.getByText("Budget your trip & manage your finances here")
).toBeInTheDocument();

expect(
    screen.getByText("Recent expenses")
).toBeInTheDocument();

});

//

test("Displays the budgets input", () => {
    render(<BudgetTracker />);

    expect(
        screen.getByPlaceholderText("£0.00")
    ).toBeInTheDocument();
    });


test("Displays the expense description", () => {
    render(<BudgetTracker />);

    expect(
        screen.getByPlaceholderText("Expense description")
    ).toBeInTheDocument();
    });

    test ("Displays the expense amount inputted", () => {
render(<BudgetTracker />);

expect(
    screen.getByPlaceholderText("Expense amount")
).toBeInTheDocument();
    });

test("Displays the add expense button", () => {
    render(<BudgetTracker />);

    expect (
        screen.getByRole("button", {name: /Add expense/i})
    ).toBeInTheDocument();
});


test ("Shows an error when the expense fields are empty", () => {
    render(<BudgetTracker />);

    fireEvent.click(
        screen.getByRole("button", {name: /Add expense/i})
    );

    expect(
        screen.getByText("Please fill in all fields")
    ).toBeInTheDocument();
});

//to check that a valid expense is added to the 'Recent Expenses'
test ("Adds an expense to recent expenses", () => {
    render(<BudgetTracker />);

    fireEvent.change(
        screen.getByPlaceholderText("Expense description"),
        {target: {value: "Chips"},}
    );

    fireEvent.change(
        screen.getByPlaceholderText("Expense amount"),
        {target: {value: "15"},}
    );

    fireEvent.change(
        screen.getByRole("combobox"),
        {target: {value: "Food"},}
    );


fireEvent.click(screen.getByRole("button", {name: /Add expense/i}));
expect (screen.getByText("Chips")).toBeInTheDocument();

});










