import { fetchAPI } from "./api";

export const occasions = ["Birthday", "Anniversary"];

export function localDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function parseDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return null;
  const date = new Date(value + "T00:00:00");
  return !Number.isNaN(date.getTime()) && localDate(date) === value ? date : null;
}

export function initializeTimes() {
  return fetchAPI(new Date());
}

// The date is supplied by BookingForm; a fresh list replaces the old one.
export function updateTimes(state, selectedDate) {
  const date = parseDate(selectedDate);
  return date && selectedDate >= localDate() ? fetchAPI(date) : [];
}

export function validateBooking(values, availableTimes, today = localDate()) {
  const errors = {};
  if (!values.date) errors.date = "Choose a reservation date.";
  else if (!parseDate(values.date)) errors.date = "Enter a valid date.";
  else if (values.date < today) errors.date = "Choose today or a future date.";
  if (!availableTimes.length && !errors.date) errors.time = "No times are available for this date. Choose another date.";
  else if (!values.time || !availableTimes.includes(values.time)) errors.time = "Choose an available reservation time.";
  if (values.guests === "" || !Number.isInteger(Number(values.guests)) || Number(values.guests) < 1 || Number(values.guests) > 10) {
    errors.guests = "Enter a whole number from 1 to 10.";
  }
  if (!occasions.includes(values.occasion)) errors.occasion = "Choose Birthday or Anniversary.";
  return errors;
}

const storageKey = "little-lemon-last-booking";
export function saveBooking(booking) {
  try { sessionStorage.setItem(storageKey, JSON.stringify(booking)); } catch { /* Booking still works if browser storage is disabled. */ }
}
export function readBooking() {
  try { return JSON.parse(sessionStorage.getItem(storageKey) || "null"); } catch { return null; }
}

export function formatBookingDate(value) {
  const date = parseDate(value);
  return date ? new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(date) : value;
}
