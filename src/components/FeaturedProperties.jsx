import React from 'react';
import PropertyCard from './PropertyCard';

export default function FeaturedProperties({ properties }) {
  if (!properties || properties.length === 0) return null;

  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold mb-4">Propiedades Destacadas</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {properties.map((prop) => (
          <PropertyCard key={prop.id} property={prop} />
        ))}
      </div>
    </section>
  );
}
