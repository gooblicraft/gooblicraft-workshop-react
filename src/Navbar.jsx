import { NavLink, Link } from 'react-router-dom';
import goobliIcon from './assets/goobli_icon.png';
import './Navbar.css';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/downloadpacks', label: 'Downloads' },
  { to: '/about', label: 'Portfolio' },
];

function Navbar() {
  return (
    <header className="navbar">
      <Link className="branding" to="/">
        <img src={goobliIcon} alt="" />
        <span>Goobli’s Workshop</span>
      </Link>
      <nav className="nav_links">
        {LINKS.map(({ to, label }) => (
          <NavLink key={to} to={to} end>{label}</NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
