import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { fetchAPI, submitAPI } from "./utils/api";

jest.mock("./utils/api", () => ({
  fetchAPI: jest.fn(),
  submitAPI: jest.fn(),
}));

beforeEach(() => {
  sessionStorage.clear();

  fetchAPI.mockReset();
  submitAPI.mockReset();

  fetchAPI.mockReturnValue(["17:00", "18:00"]);
  submitAPI.mockReturnValue(true);
});

test("homepage reservation link navigates to the booking page", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  );

  fireEvent.click(screen.getByRole("link", { name: /reserve a table/i }));

  expect(
    screen.getByRole("heading", { name: /reserve a table/i }),
  ).toBeInTheDocument();

  expect(
    screen.getByRole("form", { name: /table reservation/i }),
  ).toBeInTheDocument();
});

test("submitting a booking shows a confirmation with reservation details", async () => {
  render(
    <MemoryRouter initialEntries={["/booking"]}>
      <App />
    </MemoryRouter>,
  );

  fireEvent.change(screen.getByLabelText(/choose time/i), {
    target: { value: "17:00" },
  });

  fireEvent.click(
    screen.getByRole("button", { name: /make your reservation/i }),
  );

  expect(
    await screen.findByRole("heading", {
      name: /reservation confirmed/i,
    }),
  ).toBeInTheDocument();

  expect(submitAPI).toHaveBeenCalledTimes(1);
  expect(screen.getByText("17:00")).toBeInTheDocument();
});
