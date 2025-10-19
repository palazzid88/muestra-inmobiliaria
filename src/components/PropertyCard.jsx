import React from 'react';

export default function PropertyCard({ property }) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
      {property.image ? (
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-48 object-cover"
        />
      ) : (
        <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
          Sin imagen
        </div>
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold">{property.name}</h3>
        <p className="text-gray-600">{property.type} - {property.category}</p>
        <p className="text-blue-600 font-bold mt-2">${property.price}</p>
      </div>
    </div>
  );
}
