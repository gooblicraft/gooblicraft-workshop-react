import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import goobliIcon from './assets/goobli_icon.png';
import './Navbar.css';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/', label: 'Downloads', section: 'get-started' },
  { to: '/about', label: 'Portfolio' },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <Link className="branding" to="/">
        <img src={goobliIcon} alt="" />
        <span>Goobli’s Workshop</span>
      </Link>
      <button
        type="button"
        className={`nav_toggle${open ? ' open' : ''}`}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setOpen(!open)}
      >
        <i /><i /><i />
      </button>
      <nav id="main-menu" className={`nav_links${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
        {LINKS.map(({ to, label, section }) =>
          section ? (
            // Opens the home page, which then scrolls to the section.
            <Link key={label} to={to} state={{ section }}>{label}</Link>
          ) : (
            <NavLink key={label} to={to} end>{label}</NavLink>
          ),
        )}
      </nav>
    </header>
  );
}

export default Navbar;
