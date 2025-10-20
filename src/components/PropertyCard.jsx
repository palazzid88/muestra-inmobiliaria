import Link from 'next/link';

export default function PropertyCard({ property }) {
  return (
    <div className="border rounded-xl overflow-hidden shadow-md bg-white">
      <img
        src={property.image}
        alt={property.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-black text-lg font-semibold">{property.name}</h3>
        <p className="text-gray-600">{property.type} - {property.category}</p>
        <p className="text-blue-600 font-bold mt-2">${property.price}</p>

        <Link
          href={`/propiedades/${property.id}`}
          className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Ver más
        </Link>
      </div>
    </div>
  );
}
