import { Link } from "react-router-dom";
import logo from "../assets/little-lemon-logo.png";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div><Link to="/" aria-label="Little Lemon home"><img className="logo" src={logo} alt="Little Lemon" /></Link><p>Chicago, Illinois<br />Mediterranean dining</p></div>
        <div><h2>Explore</h2><nav aria-label="Footer navigation"><ul><li><Link to="/">Home</Link></li><li><Link to="/#menu">Menu</Link></li><li><Link to="/booking">Reservations</Link></li></ul></nav></div>
        <div><h2>Little Lemon</h2><p>Capstone demonstration<br />No real reservations are made.</p><small>© {new Date().getFullYear()} Little Lemon</small></div>
      </div>
    </footer>
  );
}
