import React, { useState } from 'react';
import { PageRoute } from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigatePage: (page: PageRoute) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigatePage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    onNavigatePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="brand-logo"
        >
          <img src="/logo.jpg" alt="Hamacats Logo" className="logo-img" />
          <span className="brand-name">Hamacats</span>
        </a>

        <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <li>
            <button
              onClick={() => handleNav('home')}
              className={`nav-link-btn ${currentPage === 'home' ? 'active' : ''}`}
            >
              Inicio
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNav('quienes-somos')}
              className={`nav-link-btn ${currentPage === 'quienes-somos' ? 'active' : ''}`}
            >
              Quiénes Somos
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNav('productos')}
              className={`nav-link-btn ${currentPage === 'productos' ? 'active' : ''}`}
            >
              Productos
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNav('mayoristas')}
              className={`nav-link-btn highlight-b2b ${currentPage === 'mayoristas' ? 'active' : ''}`}
            >
              Mayoristas
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNav('preguntas')}
              className={`nav-link-btn ${currentPage === 'preguntas' ? 'active' : ''}`}
            >
              Preguntas
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNav('contacto')}
              className={`nav-link-btn ${currentPage === 'contacto' ? 'active' : ''}`}
            >
              Contacto
            </button>
          </li>
        </ul>

        <div className="nav-actions">
          <a
            href="https://www.instagram.com/hamacats_"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn instagram-btn"
            title="Instagram @hamacats_"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir Menú"
          >
            <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>
    </nav>
  );
};
