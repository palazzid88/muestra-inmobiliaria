import React from 'react';

export default function Footer() {
  const font = process.env.NEXT_PUBLIC_CLIENT_FONT;
  const facebook = process.env.NEXT_PUBLIC_CLIENT_FACEBOOK;
  const instagram = process.env.NEXT_PUBLIC_CLIENT_INSTAGRAM;

  return (
    <footer
      className="py-8 mt-16 text-gray-200"
      style={{ fontFamily: font, backgroundColor: '#1f2937' }}
    >
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p>© {new Date().getFullYear()} Inmobiliaria. Todos los derechos reservados.</p>
        <div className="mt-2 space-x-4">
          <a href={facebook} target="_blank" className="hover:text-white">Facebook</a>
          <a href={instagram} target="_blank" className="hover:text-white">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
