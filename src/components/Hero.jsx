import React from 'react';

export default function Hero() {
  const primaryColor = process.env.NEXT_PUBLIC_CLIENT_COLOR_PRIMARY;
  const secondaryColor = process.env.NEXT_PUBLIC_CLIENT_COLOR_SECONDARY;
  const font = process.env.NEXT_PUBLIC_CLIENT_FONT;

  return (
    <div
      className="w-full h-[500px] flex flex-col items-center justify-center text-white text-center"
      style={{
        background: `linear-gradient(to right, ${primaryColor}, ${secondaryColor})`,
        fontFamily: font,
      }}
    >
      <h1 className="text-4xl md:text-6xl font-bold mb-6 px-4">
        Encuentra la propiedad de tus sueños
      </h1>

      <a
        href="#propiedades"
        className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
      >
        Buscar propiedades
      </a>
    </div>
  );
}
