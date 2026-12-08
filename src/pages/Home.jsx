import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { products } from "../data/products.js";

export default function Home() {
  const lowest = Math.min(...products.map((p) => p.price));
  return (
    <>
      <div className="hero hero-home">
        <h1>One gram gold jewellery for every occasion</h1>
        <p>Necklaces, earrings, bangles and rings from ₹{lowest}.</p>
        <Link to="/shop" className="btn">Shop all jewellery</Link>
      </div>

      <main className="wrap">
        <h2 className="section-title">New arrivals</h2>
        <section className="grid">
          {products.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
        </section>
        <p className="center"><Link to="/shop" className="btn btn-outline">See all {products.length} designs</Link></p>

        <h2 className="section-title">Why buy from us</h2>
        <section className="facts">
          <div><h3>Gold finish that lasts</h3><p>Each piece is plated with a thick gold layer, so the shine holds with regular wear.</p></div>
          <div><h3>Traditional designs</h3><p>Temple, kemp and antique patterns made for weddings and festivals.</p></div>
          <div><h3>Order on WhatsApp</h3><p>Send us the design you like and we confirm price and delivery.</p></div>
        </section>
      </main>
    </>
  );
}
