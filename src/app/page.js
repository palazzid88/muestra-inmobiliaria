import Hero from '@/components/Hero';
import FeaturedProperties from '@/components/FeaturedProperties';
import PropertyList from '@/components/PropertyList';
import MapSection from '@/components/MapSection';
import ContactSection from '@/components/ContactSection';
import mockProperties from '@/data/mockProperties';

const featured = mockProperties.filter(prop => prop.featured);



export default function Home() {
  return (
    <main className="font-sans">
      {/* Hero */}
      <Hero />

      {/* Propiedades destacadas */}
      <section id="destacadas" className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold mb-6">Propiedades Destacadas</h2>
      <FeaturedProperties  properties={featured} />
      </section>

      {/* Lista de propiedades */}
      <section id="propiedades" className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold mb-6">Todas las Propiedades</h2>
        <PropertyList />
      </section>

      {/* Mapa */}
      <MapSection
        title="Nuestra Ubicación"
        googleMapsLink="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3280.486233448839!2d-58.37958668477046!3d-34.603738980458116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccacdb198d197%3A0x3d9f7e0b3ec6b54b!2sObelisco%2C%20C1054%20CABA%2C%20Argentina!5e0!3m2!1ses-419!2sus!4v1708345826242!5m2!1ses-419!2sus"
      />


      {/* Contacto */}
      {/* <ContactSection /> */}
    </main>
  );
}
