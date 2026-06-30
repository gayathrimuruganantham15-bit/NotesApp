import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  NotebookPen,
  Home,
  PlusCircle,
  Info,
  Sparkles,
  Menu,
  X,
} from "lucide-react";

import "../styles/navbar.css";

function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <NotebookPen size={34} />
        <h2>NotesFlow</h2>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Navigation */}
      <div className={`nav-links ${menuOpen ? "show-menu" : ""}`}>

        <Link
          to="/"
          className={location.pathname === "/" ? "active" : ""}
          onClick={() => setMenuOpen(false)}
        >
          <Home size={18} />
          Home
        </Link>

        <Link
          to="/add"
          className={location.pathname === "/add" ? "active" : ""}
          onClick={() => setMenuOpen(false)}
        >
          <PlusCircle size={18} />
          Add Note
        </Link>

        <Link
          to="/about"
          className={location.pathname === "/about" ? "active" : ""}
          onClick={() => setMenuOpen(false)}
        >
          <Info size={18} />
          About
        </Link>

      </div>

      {/* CTA */}
      <button className="premium-btn">
        <Sparkles size={18} />
        Stay Inspired
      </button>

    </nav>
  );
}

export default Navbar;