import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { shop } from "../config.js";

export default function Layout() {
  const { pathname } = useLocation();
 useEffect(() => {
  window.scrollTo(0, 0);
}, [pathname]);

  return (
    <>
      <header className="site-header">
        <div className="bar">
          <Link to="/" className="logo">{shop.name}</Link>
          <nav aria-label="Main">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/care">Jewellery care</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>
      </header>

      <Outlet />

      <footer className="footer">
        <p>{shop.address}</p>
        <p>{shop.hours}</p>
        <p>© {new Date().getFullYear()} {shop.name}</p>
      </footer>
    </>
  );
}
