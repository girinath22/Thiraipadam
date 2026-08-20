import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        Thirai<span>padam</span>
      </Link>
      <div className="navbar-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/films" className="nav-link">Films</Link>
        <Link to="/wishlist" className="nav-link">Wishlist</Link>
        <Link to="/profile" className="nav-link">My Orders</Link>
      </div>
    </nav>
  );
}

export default Navbar;