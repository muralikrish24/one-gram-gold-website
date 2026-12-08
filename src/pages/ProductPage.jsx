import { Link, useParams } from "react-router-dom";
import { products } from "../data/products.js";
import ProductCard, { formatPrice } from "../components/ProductCard.jsx";
import { shop } from "../config.js";

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === id);

  if (!product) {
    return (
      <main className="wrap center">
        <h2>We couldn't find that design</h2>
        <Link to="/shop" className="btn">Back to shop</Link>
      </main>
    );
  }

  const { name, category, image, price, mrp, description, details } = product;
  const off = mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  const msg = encodeURIComponent(`Hi, I want to order: ${name} (${formatPrice(price)})`);
  const related = products.filter((p) => p.category === category && p.id !== product.id).slice(0, 4);

  return (
    <main className="wrap">
      <p className="crumbs"><Link to="/shop">Shop</Link> / {category}</p>
      <div className="detail">
        <img src={`${import.meta.env.BASE_URL}images/${image}`} alt={name} />
        <div>
          <h1 className="detail-name">{name}</h1>
          <p className="card-price big">
            <strong>{formatPrice(price)}</strong>
            {off > 0 && (<><s>{formatPrice(mrp)}</s><span className="off">{off}% off</span></>)}
          </p>
          <p>{description}</p>
          <ul className="specs">{details.map((d) => <li key={d}>{d}</li>)}</ul>
          <a className="btn" href={`https://wa.me/${shop.whatsapp}?text=${msg}`} target="_blank" rel="noreferrer">
            Order on WhatsApp
          </a>
        </div>
      </div>

      {related.length > 0 && (
        <>
          <h2 className="section-title">More {category.toLowerCase()}</h2>
          <section className="grid">{related.map((p) => <ProductCard key={p.id} product={p} />)}</section>
        </>
      )}
    </main>
  );
}
