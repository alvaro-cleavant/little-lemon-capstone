import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { localDate } from "../utils/booking";
import BookingForm from "./BookingForm";

function renderForm(overrides = {}) {
  const props = {
    availableTimes: ["17:00", "18:00"],
    dispatch: jest.fn(),
    submitForm: jest.fn().mockResolvedValue(true),
    ...overrides,
  };
  render(<BookingForm {...props} />);
  return props;
}

test("renders all accessible fields and the submit button", () => {
  renderForm();

  expect(screen.getByLabelText(/choose date/i)).toHaveValue(localDate());

  expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();

  expect(screen.getByLabelText(/number of guests/i)).toHaveValue(1);

  expect(screen.getByLabelText(/occasion/i)).toHaveValue("Birthday");

  expect(
    screen.getByRole("button", {
      name: /make your reservation/i,
    }),
  ).toBeInTheDocument();
});

test("date change dispatches the selected date and clears the selected time", () => {
  const { dispatch } = renderForm();
  fireEvent.change(screen.getByLabelText(/choose time/i), {
    target: { value: "17:00" },
  });
  fireEvent.change(screen.getByLabelText(/choose date/i), {
    target: { value: "2099-06-15" },
  });
  expect(dispatch).toHaveBeenCalledWith("2099-06-15");
  expect(screen.getByLabelText(/choose time/i)).toHaveValue("");
});

test("invalid guest count displays an accessible message and blocks submission", () => {
  const { submitForm } = renderForm();
  const guests = screen.getByLabelText(/number of guests/i);
  fireEvent.change(guests, { target: { value: "11" } });
  fireEvent.blur(guests);
  expect(guests).toHaveAttribute("aria-invalid", "true");
  expect(screen.getByText(/whole number from 1 to 10/i)).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", { name: /make your reservation/i }),
  );
  expect(submitForm).not.toHaveBeenCalled();
});

test("a past date cannot be submitted", () => {
  const { submitForm } = renderForm();
  const date = screen.getByLabelText(/choose date/i);
  fireEvent.change(date, { target: { value: "2000-01-01" } });
  fireEvent.blur(date);
  expect(screen.getByText(/today or a future date/i)).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", { name: /make your reservation/i }),
  );
  expect(submitForm).not.toHaveBeenCalled();
});

test("a valid form submits its values", async () => {
  const { submitForm } = renderForm();
  fireEvent.change(screen.getByLabelText(/choose time/i), {
    target: { value: "18:00" },
  });
  fireEvent.change(screen.getByLabelText(/number of guests/i), {
    target: { value: "4" },
  });
  fireEvent.change(screen.getByLabelText(/occasion/i), {
    target: { value: "Anniversary" },
  });
  fireEvent.click(
    screen.getByRole("button", { name: /make your reservation/i }),
  );
  await waitFor(() =>
    expect(submitForm).toHaveBeenCalledWith({
      date: localDate(),
      time: "18:00",
      guests: 4,
      occasion: "Anniversary",
    }),
  );
  await waitFor(() =>
    expect(
      screen.getByRole("button", { name: /make your reservation/i }),
    ).toBeEnabled(),
  );
});

test("failed submission provides feedback and enables retry", async () => {
  renderForm({ submitForm: jest.fn().mockResolvedValue(false) });
  fireEvent.change(screen.getByLabelText(/choose time/i), {
    target: { value: "17:00" },
  });
  fireEvent.click(
    screen.getByRole("button", { name: /make your reservation/i }),
  );
  expect(await screen.findByText(/please try again/i)).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /make your reservation/i }),
  ).toBeEnabled();
});

test("no available times disables booking", () => {
  renderForm({ availableTimes: [] });
  expect(screen.getByLabelText(/choose time/i)).toBeDisabled();
  expect(screen.getByText(/no available times/i)).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /make your reservation/i }),
  ).toBeDisabled();
});
