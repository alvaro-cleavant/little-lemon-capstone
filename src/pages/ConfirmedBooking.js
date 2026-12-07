import { Link, useLocation } from "react-router-dom";
import { formatBookingDate, readBooking } from "../utils/booking";

export default function ConfirmedBooking() {
  const location = useLocation();
  const booking = location.state?.booking || readBooking();
  return (
    <section className="container page-section confirmation-page">
      <div className="confirmation-panel">
        {booking ? <>
          <span className="confirmation-icon" aria-hidden="true">✓</span>
          <h1>Reservation confirmed!</h1>
          <p>Thank you for choosing Little Lemon. Your demonstration booking was successful.</p>
          <dl className="booking-summary">
            <div><dt>Date</dt><dd>{formatBookingDate(booking.date)}</dd></div>
            <div><dt>Time</dt><dd>{booking.time}</dd></div>
            <div><dt>Guests</dt><dd>{booking.guests}</dd></div>
            <div><dt>Occasion</dt><dd>{booking.occasion}</dd></div>
          </dl>
          <p className="demo-note">No real table has been reserved.</p>
          <Link className="button" to="/">Back to home</Link>
        </> : <>
          <h1>No reservation to display</h1><p>Start a new reservation to see your booking details.</p><Link className="button" to="/booking">Reserve a table</Link>
        </>}
      </div>
    </section>
  );
}
