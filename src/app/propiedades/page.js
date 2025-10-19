import PropertyList from '@/components/PropertyList';
import MapSection from '@/components/MapSection';
import ContactSection from '@/components/ContactSection';

export default function PropiedadesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Título de la página */}
      <h1 className="text-3xl font-bold mb-6">Propiedades</h1>

      {/* Lista de propiedades con filtros, paginado y destacadas */}
      <PropertyList />

      {/* Sección de mapa */}
      <MapSection
        address="Calle Falsa 123, Ciudad, País"
        googleMapsLink="https://www.google.com/maps/embed?pb=TU_EMBED_AQUI"
      />

      {/* Sección de contacto */}
      <ContactSection
        whatsappNumber="5491123456789"
        email="contacto@inmobiliaria.com"
      />
    </div>
  );
}
