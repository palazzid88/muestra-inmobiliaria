import React from 'react';

export default function Navbar() {
  const primaryColor = process.env.NEXT_PUBLIC_CLIENT_COLOR_PRIMARY;
  const logo = process.env.NEXT_PUBLIC_CLIENT_LOGO;

  return (
    <nav className="fixed w-full z-10 shadow-md" style={{ backgroundColor: primaryColor }}>
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-xl font-bold text-white">
          <img src={logo} alt="Logo" className="h-8" />
        </div>
        <div className="space-x-6">
          <a href="#propiedades" className="text-white hover:opacity-80">Propiedades</a>
          <a href="#destacadas" className="text-white hover:opacity-80">Destacadas</a>
          <a href="#contacto" className="text-white hover:opacity-80">Contacto</a>
        </div>
      </div>
    </nav>
  );
}
