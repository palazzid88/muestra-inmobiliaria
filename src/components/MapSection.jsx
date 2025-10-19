import React from 'react';

export default function MapSection({ address, googleMapsLink }) {
  return (
    <section className="my-10">
      <h2 className="text-2xl font-bold mb-4">Ubicación</h2>
      <div className="w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-md">
        <iframe
          src={googleMapsLink}
          width="100%"
          height="100%"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="border-0"
          title="Mapa de ubicación"
        ></iframe>
      </div>
      <p className="mt-2 text-gray-600">{address}</p>
    </section>
  );
}
