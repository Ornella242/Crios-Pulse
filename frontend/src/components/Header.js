import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="flex justify-between items-center p-4 bg-white shadow-md">
      <div className="logo">Mon Logo</div>
      <div className="hamburger" onClick={toggleMenu}>
        <div className="w-6 h-0.5 bg-black mb-1"></div>
        <div className="w-6 h-0.5 bg-black mb-1"></div>
        <div className="w-6 h-0.5 bg-black"></div>
      </div>
      {isMenuOpen && (
        <nav className="fixed inset-0 bg-white flex flex-col items-center justify-center">
          <div className="absolute top-4 left-4 cursor-pointer" onClick={closeMenu}>
            Mon Logo
          </div>
          <ul className="space-y-4">
            <li onClick={closeMenu}><a href="#sites-realises">Sites Réalisés</a></li>
            <li onClick={closeMenu}><a href="#agence-web">Agence Web</a></li>
            <li onClick={closeMenu}><a href="#tarifs">Tarifs</a></li>
            <li onClick={closeMenu}><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
