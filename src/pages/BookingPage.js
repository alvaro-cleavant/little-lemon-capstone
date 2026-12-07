import { useReducer } from "react";
import { Link, useNavigate } from "react-router-dom";
import BookingForm from "../components/BookingForm";
import { submitAPI } from "../utils/api";
import { initializeTimes, updateTimes, saveBooking } from "../utils/booking";
import image from "../assets/grilled-fish.jpg";

export default function BookingPage() {
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, initializeTimes);
  const navigate = useNavigate();

  async function submitForm(formData) {
    const success = await submitAPI(formData);
    if (success) {
      saveBooking(formData);
      navigate("/confirmed-booking", { state: { booking: formData } });
    }
    return success;
  }

  return (
    <>
      <section className="page-banner"><div className="container"><p className="eyebrow">Little Lemon · Chicago</p><h1>Reserve a table</h1><p>Good food is better together. Choose the details of your visit.</p></div></section>
      <section className="container page-section booking-layout" aria-label="Reservation details">
        <div className="booking-panel">
          <Link className="back-link" to="/">← Back to home</Link>
          <h2>Your reservation</h2>
          <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />
          <p className="demo-note">This is a course demonstration. No real reservation will be made.</p>
        </div>
        <aside className="booking-aside" aria-label="About dining at Little Lemon">
          <img src={image} alt="Mediterranean fish and vegetables on a grill" />
          <div><h2>Make it a special evening.</h2><p>Fresh seasonal dishes, a relaxed atmosphere and a little Mediterranean sunshine.</p></div>
        </aside>
      </section>
    </>
  );
}
