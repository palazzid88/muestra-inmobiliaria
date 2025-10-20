'use client';
import React from 'react';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  const whatsappLink = process.env.NEXT_PUBLIC_CLIENT_WHATSAPP_LINK || 'https://wa.me/549112345678';
  const email = process.env.NEXT_PUBLIC_CLIENT_EMAIL || 'contacto@inmobiliaria.com';
  const telefono = process.env.NEXT_PUBLIC_CLIENT_PHONE || '+54 11 1234-5678';
  const direccion = process.env.NEXT_PUBLIC_CLIENT_ADDRESS || 'Av. Siempre Viva 123, Ciudad, País';
  const facebook = process.env.NEXT_PUBLIC_CLIENT_FACEBOOK || 'https://facebook.com/inmobiliaria';
  const instagram = process.env.NEXT_PUBLIC_CLIENT_INSTAGRAM || 'https://instagram.com/inmobiliaria';

  return (
    <footer id="footer" className="bg-black text-white py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Dirección */}
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg mb-2">Oficina</h3>
          <div className="flex items-center gap-2">
            <FaMapMarkerAlt />
            <span>{direccion}</span>
          </div>
          <div className="flex items-center gap-2">
            <FaPhone />
            <span>{telefono}</span>
          </div>
          <div className="flex items-center gap-2">
            <FaWhatsapp />
            <a href={whatsappLink} target="_blank" className="hover:text-green-500">
              Consultar por WhatsApp
            </a>
          </div>
          <div className="flex items-center gap-2">
            <FaEnvelope />
            <a href={`mailto:${email}`} className="hover:text-blue-400">{email}</a>
          </div>
        </div>

        {/* Redes Sociales */}
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg mb-2">Redes Sociales</h3>
          <div className="flex items-center gap-2">
            <FaFacebookF />
            <a href={facebook} target="_blank" className="hover:text-blue-600">Facebook</a>
          </div>
          <div className="flex items-center gap-2">
            <FaInstagram />
            <a href={instagram} target="_blank" className="hover:text-pink-500">Instagram</a>
          </div>
        </div>

        {/* Horarios o Información adicional */}
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg mb-2">Horario de Atención</h3>
          <span>Lunes a Viernes: 9:00 - 18:00</span>
          <span>Sábados: 10:00 - 14:00</span>
        </div>
      </div>

      <div className="mt-10 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Inmobiliaria Pepito. Todos los derechos reservados.
      </div>
    </footer>
  );
}
