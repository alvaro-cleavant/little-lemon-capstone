import { Link } from "react-router-dom";
import hero from "../assets/restaurant-hero.jpg";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Family-owned Mediterranean restaurant</p>
          <h1 id="hero-title">Little Lemon</h1>
          <p className="hero-city">Chicago</p>
          <p className="hero-description">Traditional recipes, fresh ingredients and a modern twist. Join us for a relaxed meal inspired by Italy, Greece and Turkey.</p>
          <Link className="button" to="/booking">Reserve a table <span aria-hidden="true">↗</span></Link>
        </div>
        <img className="hero-image" src={hero} alt="A chef presenting freshly prepared Mediterranean bruschetta" />
      </div>
    </section>
  );
}
