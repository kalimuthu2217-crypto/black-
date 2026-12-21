import { useState } from "react";
import { CONTACT, NAV_LINKS, WHATSAPP_URL } from "../data/siteContent.js";
import { GoldAction } from "./GoldAction.jsx";
import { CloseIcon, MenuIcon } from "./Icons.jsx";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${menuOpen ? " is-open" : ""}`} id="site-header">
      <div className="header-inner">
        <div className="brand-and-menu">
          <a href="#home" className="brand" aria-label="BLACK CONSTRUCTION Home" onClick={closeMenu}>
            <span className="brand-title">{CONTACT.brandTitle}</span>
            <span className="brand-subtitle">{CONTACT.brandSubtitle}</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="nav-panel"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>

        <nav className="nav-panel" id="nav-panel" aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <GoldAction label="Get Free Quote" href={WHATSAPP_URL} external onClick={closeMenu} />
        </nav>
      </div>
    </header>
  );
}
