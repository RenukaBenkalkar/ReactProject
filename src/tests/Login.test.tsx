import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { test, expect, jest } from "@jest/globals";
import Login from "../pages/Login";


//Front-end tests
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

test("shows an error when the email is invalid", () => {
  render(
    <MemoryRouter>
      <Login onLogin={jest.fn()} />
    </MemoryRouter>
  );
  
  fireEvent.change(
    screen.getByPlaceholderText("you@example.com"),
    { target: { value: "invalid-email "} }
 );

 fireEvent.change(
  screen.getByPlaceholderText("Enter your password"),
  { target: { value: "example-password" } }
 );

 fireEvent.click(
  screen.getByRole("button", { name: "Login" })
 );

 expect(
  screen.getByText("Please enter a valid email address")
 ).toBeInTheDocument();
});


//Back-end tests
