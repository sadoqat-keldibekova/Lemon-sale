import { Leaf, Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

export default function Navbar({ onOrder }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Asosiy navigatsiya">
        <a className="brand" href="#bosh-sahifa" onClick={closeMenu}>
          <span className="brand-mark"><Leaf size={19} strokeWidth={2.2} /></span>
          <span>Limon<span className="brand-light">bog‘i</span></span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Menyuni yopish" : "Menyuni ochish"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div className={`nav-content${menuOpen ? " nav-content-open" : ""}`}>
          <div className="nav-links">
            <a href="#hikoya" onClick={closeMenu}>Bizning hikoya</a>
            <a href="#mahsulotlar" onClick={closeMenu}>Mahsulotlar</a>
            <a href="#aloqa" onClick={closeMenu}>Aloqa</a>
          </div>
          <button
            className="button button-dark nav-order"
            type="button"
            onClick={() => {
              closeMenu();
              onOrder();
            }}
          >
            <ShoppingBag size={16} />
            Buyurtma berish
          </button>
        </div>
      </nav>
    </header>
  );
}
