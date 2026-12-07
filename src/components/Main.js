import { useEffect, useRef } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import HomePage from "../pages/HomePage";
import BookingPage from "../pages/BookingPage";
import ConfirmedBooking from "../pages/ConfirmedBooking";

export default function Main() {
  const { pathname, hash } = useLocation();
  const mainRef = useRef(null);

  // Restore a useful reading position after navigation, including keyboard navigation.
  useEffect(() => {
    if (hash) {
      const section = document.getElementById(hash.slice(1));
      if (section) {
        section.focus({ preventScroll: true });
        section.scrollIntoView();
        return;
      }
    }
    if (mainRef.current) mainRef.current.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <main id="main-content" ref={mainRef} tabIndex={-1}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/confirmed-booking" element={<ConfirmedBooking />} />
        <Route path="*" element={<section className="container page-section"><h1>Page not found</h1><Link className="button" to="/">Back to home</Link></section>} />
      </Routes>
    </main>
  );
}
