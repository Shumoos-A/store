import { Link } from "react-router-dom";

function Navbar({ cartCount, setSearchText }) {
  return (
    <nav className="flex items-center justify-between px-6 py-4 shadow-md bg-white">
      <Link to="/" className="text-2xl font-bold text-pink-600">Dahab</Link>

      <div className="flex space-x-6">
        <Link to="/" className="hover:text-pink-600">Home</Link>
        <Link to="/collection" className="hover:text-pink-600">Collection</Link>
        <Link to="/about" className="hover:text-pink-600">About</Link>
        <Link to="/contact" className="hover:text-pink-600">Contact</Link>
      </div>

      <div className="flex items-center space-x-4">
        <input
          type="text"
          placeholder="Search..."
          className="border rounded px-2 py-1"
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Link to="/cart" className="relative">
          🛒
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full px-2">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;


