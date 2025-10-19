import Hero from '@/components/Hero';
import FeaturedProperties from '@/components/FeaturedProperties';
import PropertyList from '@/components/PropertyList';
import MapSection from '@/components/MapSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <main className="font-sans">
      {/* Hero */}
      <Hero />

      {/* Propiedades destacadas */}
      <section id="destacadas" className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold mb-6">Propiedades Destacadas</h2>
        <FeaturedProperties />
      </section>

      {/* Lista de propiedades */}
      <section id="propiedades" className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold mb-6">Todas las Propiedades</h2>
        <PropertyList />
      </section>

      {/* Mapa */}
      <MapSection
        address="Calle Falsa 123, Ciudad, País"
        googleMapsLink="https://www.google.com/maps/embed?pb=TU_EMBED_AQUI"
      />

      {/* Contacto */}
      <ContactSection />
    </main>
  );
}
