import mockProperties from '@/data/mockProperties';
import WhatsAppButton from '@/components/WhatsAppButton';
import Link from 'next/link';

export default async function PropertyPage({ params }) {
  const { id } = await params; // ✅ Se espera params antes de usarlo
  const property = mockProperties.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="p-6 text-center text-gray-500">
        Propiedad no encontrada.
      </div>
    );
  }

  return (
  <div className="max-w-5xl mx-auto p-6 space-y-6 mt-8">
    <img
      src={property.image}
      alt={property.name}
      className="w-full rounded-2xl shadow-lg"
    />
    <h1 className="text-3xl font-bold mt-6">{property.name}</h1>
    <p className="text-gray-700">{property.descripcion}</p>

    {/* Botones */}
    <div className="flex flex-col sm:flex-row gap-4 mt-8">
      <Link
        href="/"
        className="text-center bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-full hover:bg-gray-100 transition-all shadow-sm"
      >
        ← Volver al inicio
      </Link>

      <WhatsAppButton property={property} />
    </div>

    {/* Info adicional */}
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8 text-gray-700">
      <div><strong>Tipo:</strong> {property.type}</div>
      <div><strong>Categoría:</strong> {property.category}</div>
      <div><strong>Precio:</strong> USD {property.price.toLocaleString()}</div>
      <div><strong>Habitaciones:</strong> {property.habitaciones}</div>
      <div><strong>Baños:</strong> {property.banos}</div>
      <div><strong>Superficie Total:</strong> {property.m2Totales} m²</div>
    </div>

    {/* Mapa */}
    {property.mapa && (
      <div className="mt-10">
        <iframe
          src={property.mapa}
          className="w-full h-72 rounded-2xl"
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    )}
  </div>
);
}