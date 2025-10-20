import '@/app/globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Inmobiliaria',
  description: 'Plantilla web inmobiliaria reutilizable',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-gray-50 text-gray-800">
        <Navbar />
        {/* Padding-top igual a la altura aproximada de la navbar */}
        <main className="pt-24">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
