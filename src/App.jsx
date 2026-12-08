import { useMemo, useState } from "react";
import ProductCard from "./components/ProductCard.jsx";
import { products } from "./data/products.js";

const categories = ["All", ...new Set(products.map((p) => p.category))];

export default function App() {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const visible = useMemo(() => {
    let list = category === "All" ? products : products.filter((p) => p.category === category);
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, sort]);

  return (
    <>
      <header className="hero">
        <h1>One Gram Gold Jewellery</h1>
        <p>Traditional designs with a gold finish, from ₹{Math.min(...products.map((p) => p.price))}.</p>
      </header>

      <main className="wrap">
        <div className="toolbar">
          <div className="chips" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                className={c === category ? "chip active" : "chip"}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="sort">
            Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="default">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>

        <section className="grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </section>
      </main>

      <footer className="footer">© {new Date().getFullYear()} One Gram Gold Jewellery</footer>
    </>
  );
}
