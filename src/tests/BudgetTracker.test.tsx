import { MemoryRouter } from "react-router-dom";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { test, expect, beforeEach, jest} from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import BudgetTracker from "../pages/BudgetTracker";


beforeEach(() => {
    Object.defineProperty(globalThis, "fetch", {
        configurable: true,
        value: jest.fn (async(_url: string, options?: RequestInit) => ({
            ok: true,
            json: async () => {
                if (options?.method === "POST") {
                    return {expenseId: 1};
                }
                return [];
            },
        })),
    })
}

)


test("Displays the budget tracker page", async () => {
await act(async () => {
    render (<BudgetTracker userId={1} tripId={1} />, {
        wrapper: MemoryRouter,
    });
});

expect(screen.getByText("Budget Tracker")).toBeInTheDocument();
expect (
    screen.getByText("Budget your trip & manage your finances here")
).toBeInTheDocument();

expect(screen.getByText("Recent expenses")).toBeInTheDocument();
});



//

test("Displays the budgets input", async () => {
    await act(async () => {
        render (<BudgetTracker userId={1} tripId={1} />, {
            wrapper: MemoryRouter,
        });
    });
    
    expect(
        screen.getByPlaceholderText("£0.00")
    ).toBeInTheDocument();
    });


test("Displays the expense description", async () => {
    await act(async () => {
        render (<BudgetTracker userId={1} tripId={1} />, {
            wrapper: MemoryRouter,
        });
    });
    

    expect(
        screen.getByPlaceholderText("Expense description")
    ).toBeInTheDocument();
    });

    test ("Displays the expense amount inputted", async () => {
        await act(async () => {
            render (<BudgetTracker userId={1} tripId={1} />, {
                wrapper: MemoryRouter,
            });
        });

expect(
    screen.getByPlaceholderText("Expense amount")
).toBeInTheDocument();
    });

test("Displays the add expense button", async () => {
    await act(async () => {
        render (<BudgetTracker userId={1} tripId={1} />, {
            wrapper: MemoryRouter,
        });
    });
    

    expect (
        screen.getByRole("button", {name: /Add expense/i})
    ).toBeInTheDocument();
});


test ("Shows an error when the expense fields are empty", async () => {
    await act(async () => {
        render (<BudgetTracker userId={1} tripId={1} />, {
            wrapper: MemoryRouter,
        });
    });
    

    fireEvent.click(
        screen.getByRole("button", {name: /Add expense/i})
    );

    expect(
        screen.getByText("Please fill in all fields")
    ).toBeInTheDocument();
});

//to check that a valid expense is added to the 'Recent Expenses'
test ("Adds an expense to recent expenses", async () => {
    await act(async () => {
        render (<BudgetTracker userId={1} tripId={1} />, {
            wrapper: MemoryRouter,
        });
    });
    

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
expect (await screen.findByText("Chips")).toBeInTheDocument();

});

test("Displays the budget passed from trip planner", async () => {
    await act(async () => {
    render(
        <MemoryRouter initialEntries={[
            {
                pathname: "/BudgetTracker",
                state: {budget: "1000"},
            },
        ]}>
            <BudgetTracker userId={1} tripId={1} />
        </MemoryRouter>
    );
});
    expect(screen.getByPlaceholderText("£0.00")).toHaveValue(1000);
});



test("Allow the transferred budget to be edited", async () => {
    await act(async () => {
    render(
        <MemoryRouter initialEntries={[
            {
                pathname: "/BudgetTracker",
                state: {budget: "1000"},
            },
        ]}>
            <BudgetTracker userId={1} tripId={1} />
        </MemoryRouter>
    );
});
    const budgetInput = screen.getByPlaceholderText("£0.00");

    fireEvent.change(budgetInput, {
        target: {value: "1500"}, 
    });
    expect(budgetInput).toHaveValue(1500); 
});






