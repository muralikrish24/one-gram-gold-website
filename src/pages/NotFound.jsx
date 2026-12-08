import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="wrap center">
      <h2>Page not found</h2>
      <Link to="/" className="btn">Go to home</Link>
    </main>
  );
}
