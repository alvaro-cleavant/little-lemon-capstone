import salad from "../assets/greek-salad.jpg";
import bruschetta from "../assets/bruschetta.jpg";
import pasta from "../assets/pasta.jpg";
import { Link } from "react-router-dom";

const dishes = [
  { name: "Greek salad", price: "$12.99", image: salad, alt: "Greek salad with tomatoes, cucumber, olives and feta", description: "Crisp vegetables, olives and feta with a bright Mediterranean dressing." },
  { name: "Bruschetta", price: "$7.99", image: bruschetta, alt: "Toasted bread topped with chopped tomatoes and herbs", description: "Grilled bread rubbed with garlic and topped with tomatoes, olive oil and herbs." },
  { name: "Penne pomodoro", price: "$14.99", image: pasta, alt: "Penne pasta in tomato sauce with fresh basil", description: "Penne tossed in a rich tomato sauce and finished with fresh basil." },
];

function MenuCard({ dish }) {
  return (
    <article className="menu-card">
      <img src={dish.image} alt={dish.alt} loading="lazy" />
      <div className="menu-card-body">
        <div className="dish-heading"><h3>{dish.name}</h3><span>{dish.price}</span></div>
        <p>{dish.description}</p>
      </div>
    </article>
  );
}

export default function Specials() {
  return (
    <section id="menu" tabIndex={-1} className="container page-section" aria-labelledby="menu-heading">
      <div className="section-heading">
        <div><p className="eyebrow">From our kitchen</p><h2 id="menu-heading">This week's specials</h2></div>
        <Link to="/booking" className="button">Book your visit</Link>
      </div>
      <div className="menu-grid">
        {dishes.map((dish) => <MenuCard key={dish.name} dish={dish} />)}
      </div>
    </section>
  );
}
