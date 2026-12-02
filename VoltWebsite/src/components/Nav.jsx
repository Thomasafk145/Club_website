import { NavLink } from "react-router-dom";
import "./Nav.css";

function Nav() {
  return (
    <header className="site-header">
      <nav className="navbar">
        <NavLink to="/" className="nav-brand">
          <span className="brand-name">
            VOLT<span>:</span>
          </span>
          <span className="brand-subtitle">ENGINEERING</span>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/drones">Drones</NavLink>
          <NavLink to="/robobots">Robobots</NavLink>
        </div>

        <NavLink to="/#HomeJoin" className="nav-contact">
          Get Involved <span>↗</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Nav;
