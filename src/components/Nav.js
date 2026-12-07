import { Link, NavLink } from "react-router-dom";

export default function Nav() {
  return (
    <nav aria-label="Main navigation">
      <ul className="nav-list">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><Link to="/#about">About</Link></li>
        <li><Link to="/#menu">Menu</Link></li>
        <li><NavLink to="/booking">Reservations</NavLink></li>
      </ul>
    </nav>
  );
}
