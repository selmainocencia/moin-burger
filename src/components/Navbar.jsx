import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-orange-600">
          🍔 Moin Burger
        </Link>
        <ul className="flex items-center gap-6 text-stone-700 font-medium">
          <li>
            <Link to="/" className="hover:text-orange-600 transition">
              Home
            </Link>
          </li>
          <li>
            <a href="#menu" className="hover:text-orange-600 transition">
              Menu
            </a>
          </li>
          <li>
            <Link
              to="/cart"
              className="bg-orange-600 text-white px-4 py-2 rounded-full hover:bg-orange-700 transition"
            >
              🛒 Cart ({cartCount})
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
