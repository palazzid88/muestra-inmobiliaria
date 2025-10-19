import React from 'react';

export default function Hero() {
  const primaryColor = process.env.NEXT_PUBLIC_CLIENT_COLOR_PRIMARY;
  const font = process.env.NEXT_PUBLIC_CLIENT_FONT;

  return (
    <div
      className="w-full h-[400px] flex items-center justify-center text-white"
      style={{
        background: `linear-gradient(to right, ${primaryColor}, ${process.env.NEXT_PUBLIC_CLIENT_COLOR_SECONDARY})`,
        fontFamily: font,
      }}
    >
      <h1 className="text-4xl md:text-6xl font-bold text-center px-4">
        Encuentra la propiedad de tus sueños
      </h1>
    </div>
  );
}
