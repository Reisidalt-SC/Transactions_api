import "./header.scss";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Visão Geral", icon: "bi-grid", end: true },
  { to: "/transactions", label: "Transações", icon: "bi-wallet2" },
  { to: "/tags", label: "Tags", icon: "bi-tags" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header_bar">
      <div className="header_inner">
        <div className="top_row">
          <Link to="/" className="brand_area" onClick={() => setMenuOpen(false)}>
            <i className="bi bi-cash-coin"></i>
            <strong>Painel Financeiro</strong>
            <span>Transactions API</span>
          </Link>

          <button
            type="button"
            className="menu_toggle"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`}></i>
          </button>
        </div>

        <nav
          className={`nav_links ${menuOpen ? "is_open" : ""}`}
          aria-label="Navegação principal"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
