import { fetchAPI } from "./api";
import { initializeTimes, updateTimes, localDate, parseDate, validateBooking } from "./booking";

const valid = { date: "2030-06-15", time: "17:00", guests: "2", occasion: "Birthday" };
const today = "2030-06-01";

test("initializeTimes uses today's course API data", () => {
  expect(initializeTimes()).toEqual(fetchAPI(new Date()));
});

test("updateTimes uses the selected date, not the old state", () => {
  const selectedDate = localDate(new Date(2099, 5, 15));
  expect(updateTimes(["not a time"], selectedDate)).toEqual(fetchAPI(new Date(2099, 5, 15)));
});

test("changing the reservation day changes the API time list", () => {
  expect(updateTimes([], "2099-06-15")).not.toEqual(updateTimes([], "2099-06-16"));
});

test("invalid and past dates have no available times", () => {
  expect(updateTimes([], "" )).toEqual([]);
  expect(updateTimes([], "2000-01-01")).toEqual([]);
  expect(parseDate("2030-02-30")).toBeNull();
});

test("accepts a valid reservation", () => {
  expect(validateBooking(valid, ["17:00"], today)).toEqual({});
});

test.each(["", "0", "11", "1.5", "abc"])("rejects guest count %s", (guests) => {
  expect(validateBooking({ ...valid, guests }, ["17:00"], today).guests).toBeTruthy();
});

test("rejects past dates, invalid occasions and unavailable times", () => {
  const errors = validateBooking({ ...valid, date: "2030-05-01", occasion: "Other", time: "18:00" }, ["17:00"], today);
  expect(errors).toHaveProperty("date");
  expect(errors).toHaveProperty("occasion");
  expect(errors).toHaveProperty("time");
});

test("reports a date with no available times", () => {
  expect(validateBooking(valid, [], today).time).toMatch(/no times are available/i);
});
