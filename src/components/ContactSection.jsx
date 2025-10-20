'use client';
import React from 'react';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function ContactSection() {
  const whatsappLink = process.env.NEXT_PUBLIC_CLIENT_WHATSAPP_LINK || 'https://wa.me/549112345678';
  const email = process.env.NEXT_PUBLIC_CLIENT_EMAIL || 'contacto@inmobiliaria.com';
  const telefono = process.env.NEXT_PUBLIC_CLIENT_PHONE || '+54 11 1234-5678';
  const direccion = process.env.NEXT_PUBLIC_CLIENT_ADDRESS || 'Av. Siempre Viva 123, Ciudad, País';
  const facebook = process.env.NEXT_PUBLIC_CLIENT_FACEBOOK || 'https://facebook.com/inmobiliaria';
  const instagram = process.env.NEXT_PUBLIC_CLIENT_INSTAGRAM || 'https://instagram.com/inmobiliaria';

  const contacts = [
    { icon: <FaMapMarkerAlt />, label: 'Dirección', value: direccion },
    { icon: <FaPhone />, label: 'Teléfono', value: telefono, link: `tel:${telefono}` },
    { icon: <FaWhatsapp />, label: 'WhatsApp', value: 'Consultar', link: whatsappLink },
    { icon: <FaEnvelope />, label: 'Email', value: email, link: `mailto:${email}` },
    { icon: <FaFacebookF />, label: 'Facebook', value: 'Ver perfil', link: facebook },
    { icon: <FaInstagram />, label: 'Instagram', value: 'Ver perfil', link: instagram },
  ];

  return (
    <section className="bg-gray-100 py-10 px-6" id="contacto">
      <h2 className="text-2xl font-bold mb-6 text-center">Contacto</h2>
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
        {contacts.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 bg-white p-4 rounded-lg shadow hover:shadow-md transition">
            <div className="text-blue-600 text-xl">{item.icon}</div>
            <div className="flex flex-col">
              <span className="font-semibold text-gray-700">{item.label}</span>
              {item.link ? (
                <a href={item.link} target="_blank" className="text-gray-600 hover:text-blue-600">
                  {item.value}
                </a>
              ) : (
                <span className="text-gray-600">{item.value}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
