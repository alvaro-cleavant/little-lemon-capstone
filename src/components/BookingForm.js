import { useRef, useState } from "react";
import { localDate, occasions, validateBooking } from "../utils/booking";

export default function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [values, setValues] = useState({ date: localDate(), time: "", guests: "1", occasion: "Birthday" });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const submitting = useRef(false);
  const errors = validateBooking(values, availableTimes);

  function handleChange(event) {
    const { name, value } = event.target;
    setSubmitError("");
    if (name === "date") {
      // A previously selected time may not be offered on the new date.
      setValues((previous) => ({ ...previous, date: value, time: "" }));
      dispatch(value);
      setTouched((previous) => ({ ...previous, time: false }));
    } else {
      setValues((previous) => ({ ...previous, [name]: value }));
    }
  }

  function handleBlur(event) {
    setTouched((previous) => ({ ...previous, [event.target.name]: true }));
  }

  function visibleError(name) {
    return (submitted || touched[name]) && errors[name];
  }

  function fieldProps(name, id) {
    return {
      id, name, value: values[name], onChange: handleChange, onBlur: handleBlur,
      "aria-invalid": Boolean(visibleError(name)),
      "aria-describedby": visibleError(name) ? `${id}-error` : undefined,
    };
  }

  function errorMessage(name, id) {
    return visibleError(name) ? <p className="field-error" id={`${id}-error`} role="alert">{errors[name]}</p> : null;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (submitting.current || Object.keys(errors).length) {
      if (Object.keys(errors).length) {
        const ids = { date: "res-date", time: "res-time", guests: "guests", occasion: "occasion" };
        const field = document.getElementById(ids[Object.keys(errors)[0]]);
        if (field && !field.disabled) field.focus();
      }
      return;
    }
    submitting.current = true;
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const success = await submitForm({ ...values, guests: Number(values.guests) });
      if (!success) setSubmitError("We couldn't complete your reservation. Please try again.");
    } catch {
      setSubmitError("We couldn't complete your reservation. Please try again.");
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-label="Table reservation">
      <p className="form-note">All fields are required.</p>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="res-date">Choose date</label>
          <input type="date" min={localDate()} required {...fieldProps("date", "res-date")} />
          {errorMessage("date", "res-date")}
        </div>
        <div className="form-field">
          <label htmlFor="res-time">Choose time</label>
          <select required disabled={!availableTimes.length} {...fieldProps("time", "res-time")} aria-describedby={!availableTimes.length && !visibleError("time") ? "availability-note" : fieldProps("time", "res-time")["aria-describedby"]}>
            <option value="">Select a time</option>
            {availableTimes.map((time) => <option value={time} key={time}>{time}</option>)}
          </select>
          {!availableTimes.length && !visibleError("time") && <p id="availability-note" className="field-error" role="status">{errors.date ? "Choose a valid date to see times." : "No available times. Choose another date."}</p>}
          {errorMessage("time", "res-time")}
        </div>
        <div className="form-field">
          <label htmlFor="guests">Number of guests</label>
          <input type="number" min="1" max="10" step="1" required {...fieldProps("guests", "guests")} />
          {errorMessage("guests", "guests")}
        </div>
        <div className="form-field">
          <label htmlFor="occasion">Occasion</label>
          <select required {...fieldProps("occasion", "occasion")}>
            {occasions.map((occasion) => <option key={occasion} value={occasion}>{occasion}</option>)}
          </select>
          {errorMessage("occasion", "occasion")}
        </div>
      </div>
      {submitError && <p className="field-error submission-error" role="alert">{submitError}</p>}
      <button className="button submit-button" type="submit" disabled={isSubmitting || !availableTimes.length} aria-busy={isSubmitting}>
        {isSubmitting ? "Submitting…" : "Make Your Reservation"}
      </button>
    </form>
  );
}
