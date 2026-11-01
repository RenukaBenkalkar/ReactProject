import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "../pages/Login";


test("shows an error when login fields are empty", () => {
  render(
        <MemoryRouter>
            <Login onLogin={jest.fn()} />
        </MemoryRouter>
  );

   fireEvent.click(
    screen.getByRole("button", { name: "Login" })
  );

  expect(
    screen.getByText("Please fill in all fields")
  ).toBeInTheDocument();
});


