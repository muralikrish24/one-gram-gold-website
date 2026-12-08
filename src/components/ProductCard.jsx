const formatPrice = (n) => "₹" + n.toLocaleString("en-IN");

export default function ProductCard({ product }) {
  const { name, category, image, price, mrp } = product;
  const off = mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

  return (
    <article className="card">
      <div className="card-img">
        <img src={`${import.meta.env.BASE_URL}images/${image}`} alt={name} loading="lazy" />
        {off > 0 && <span className="badge">{off}% off</span>}
      </div>
      <div className="card-body">
        <p className="card-cat">{category}</p>
        <h3 className="card-name">{name}</h3>
        <p className="card-price">
          <strong>{formatPrice(price)}</strong>
          {off > 0 && <s>{formatPrice(mrp)}</s>}
        </p>
      </div>
    </article>
  );
}
