import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "../pages/Login";


function renderLogin() {
  render(
    <MemoryRouter>
      <Login onLogin={jest.fn()} />
    </MemoryRouter>
  );
}

test("shows an error when login fields are empty", () => {
  renderLogin();

   fireEvent.click(screen.getByRole("button", { name: "Login" }));

  expect(
    screen.getByText("Please fill in all fields")
  ).toBeInTheDocument();
});


