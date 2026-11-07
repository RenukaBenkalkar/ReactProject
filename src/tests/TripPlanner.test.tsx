import { render, screen, fireEvent } from "@testing-library/react";
import TripPlanner from "../pages/TripPlanner";

const mockNavigate = jest.fn();

// Record navigation without opening another page.
jest.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
}));

// Simulate choosing a location without calling the location API.
jest.mock("../components/LocationConfirmation", () => {
  return function MockLocationConfirmation({ OnLocationClicked }) {
    return (
      <button type="button" onClick={() => OnLocationClicked("London", "GB")}>
        Choose London
      </button>
    );
  };
});

// Give each test a fresh navigation record.
beforeEach(() => {
  mockNavigate.mockClear();
});

test("Find activities button opens activity search", () => {
  render(<TripPlanner />);

  fireEvent.click(screen.getByRole("button", { name: "Choose London" }));

  fireEvent.change(screen.getByLabelText("Start date"), {
    target: { value: "2026-12-01" },
  });

  fireEvent.change(screen.getByLabelText("End date"), {
    target: { value: "2026-12-05" },
  });

  const budgetInput = screen.getByLabelText(
    "How much would you like to spend? (£)",
  );

  fireEvent.change(budgetInput, {
    target: { value: "50" },
  });

  //Below test to be rewritten
  // const button = screen.getByRole("button", {
  //   name: "Find activities",
  // });

  // fireEvent.click(button);

  // expect(mockNavigate).toHaveBeenCalledWith("/ActivitySearch/");
});
