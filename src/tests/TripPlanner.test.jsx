import { render, screen, fireEvent } from "@testing-library/react";
import TripPlanner from "../pages/TripPlanner";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
}));

test("Find activities button opens activity search", () => {
  render(<TripPlanner />);

  const budgetInput = screen.getByLabelText(
    "How much would you like to spend? (£)",
  );

  fireEvent.change(budgetInput, {
    target: { value: "50" },
  });

  const button = screen.getByRole("button", {
    name: "Find activities",
  });

  fireEvent.click(button);

  expect(mockNavigate).toHaveBeenCalledWith("/ActivitySearch");
});
