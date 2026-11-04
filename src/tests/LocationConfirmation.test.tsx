import { MemoryRouter } from "react-router-dom";
import {
  render,
  screen,
  fireEvent,
  act,
  getByPlaceholderText,
} from "@testing-library/react";
import { test, expect, beforeEach, jest } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import BudgetTracker from "../pages/BudgetTracker";
import LocationConfirmation from "../components/LocationConfirmation";

beforeEach(() => {
  Object.defineProperty(globalThis, "fetch", {
    configurable: true,
    value: jest.fn(async (_url: string, options?: RequestInit) => ({
      ok: true,
      json: async () => {
        return {
          results: [
            {
              name: "London",
              country_code: "GB",
              admin1: "England",
            },
            {
              name: "London",
              country_code: "CA",
              admin1: "Ontario",
            },
          ],
          generationtime_ms: 0.24557114,
        };
      },
    })),
  });
});

test("Displays the location confirmation component", async () => {
  await act(async () => {
    render(<LocationConfirmation OnLocationClicked={jest.fn()} />, {
      wrapper: MemoryRouter,
    });
  });

  const locationInput = screen.getByPlaceholderText("e.g. London");
  fireEvent.change(locationInput, { target: { value: "London" } });
  const confirmButton = screen.getByText("Confirm location");
  act(() => {
    fireEvent.click(confirmButton);
  });
  expect(await screen.findByText("Close")).toBeInTheDocument();
  expect(await screen.findByText("London, England, GB")).toBeInTheDocument();
});

test("Test location click works", async () => {
  const mockLocationClick = jest.fn();
  await act(async () => {
    render(<LocationConfirmation OnLocationClicked={mockLocationClick} />, {
      wrapper: MemoryRouter,
    });
  });

  const locationInput = screen.getByPlaceholderText("e.g. London");
  fireEvent.change(locationInput, { target: { value: "London" } });
  const confirmButton = screen.getByText("Confirm location");
  act(() => {
    fireEvent.click(confirmButton);
  });
  expect(await screen.findByText("Close")).toBeInTheDocument();
  const locationButton = await screen.findByText("London, England, GB");
  fireEvent.click(locationButton);
  expect(mockLocationClick).toHaveBeenCalled();
});
