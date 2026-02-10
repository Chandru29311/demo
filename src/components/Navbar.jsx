import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Valthukal <sub>Marketplace</sub></h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/developers">Developers</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/add">Hire Developer</Link>
      </div>
    </nav>
  );
}

export default Navbar;
