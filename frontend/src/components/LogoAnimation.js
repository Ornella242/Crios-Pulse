import React, { useState, useEffect } from 'react';
// Composant LogoAnimation
function LogoAnimation({ logoSrc }) {
  const [scrollY, setScrollY] = useState(0);
  // Suivi du scroll
  const handleScroll = () => {
    setScrollY(window.scrollY);
  };
  // Ajouter l'écouteur d'événement de scroll
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  // Taille et opacité du logo : grandit et se repositionne au défilement
  const logoSize = Math.min(100 + scrollY * 4, 400);
  const logoOpacity = Math.max(1 - scrollY / window.innerHeight, 0);
  const headerHeight = scrollY > window.innerHeight ? '60px' : '30vh'; // Réduit la hauteur du header après scroll
  return (
    <header
      className="App-header"
      style={{
        backgroundColor: scrollY > window.innerHeight * 0.8 ,
        height: headerHeight,
        transition: 'background-color 0.5s ease, height 0.5s ease',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <img
        src={logoSrc}
        alt="logo"
        style={{
          width: `${logoSize}px`,
          height: `${logoSize}px`,
          opacity: logoOpacity,
          transition: 'width 0.5s ease, height 0.5s ease, opacity 0.5s ease',
        }}
      />
    </header>
  );
}
export default LogoAnimation;

