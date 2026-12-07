import fish from "../assets/grilled-fish.jpg";

export default function Chicago() {
  return (
    <section className="about" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="container about-grid">
        <div>
          <p className="eyebrow">Our story</p>
          <h2 id="about-title">From our family to your table.</h2>
          <p>Little Lemon is a family-owned restaurant in Chicago, founded by Italian brothers Mario and Adrian. Our seasonal menu brings together family recipes and flavors from across the Mediterranean.</p>
          <p>Whether you are sharing a quick lunch or celebrating with friends, we look forward to welcoming you.</p>
        </div>
        <img src={fish} alt="Fish, vegetables and potatoes cooking over an open grill" loading="lazy" />
      </div>
    </section>
  );
}
