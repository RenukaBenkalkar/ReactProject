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