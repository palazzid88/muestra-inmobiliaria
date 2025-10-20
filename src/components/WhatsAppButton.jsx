'use client';
import { FaWhatsapp } from 'react-icons/fa';
import { useEffect, useState } from 'react';

export default function WhatsAppButton({ property }) {
  const { id, type, category, name } = property;
  const phoneNumber = '5493364189749'; // 📞 Número de la inmobiliaria
  const [currentUrl, setCurrentUrl] = useState('');

  // ✅ Obtenemos la URL solo del lado del cliente
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);
    }
  }, []);

  const message = encodeURIComponent(
    `Hola Inmobiliaria Pepito 👋, quiero consultar por la siguiente propiedad:
- Tipo: ${type}
- Categoría: ${category}
- Nombre: ${name}
- ID: ${id}
${currentUrl ? `\n\nLink directo: ${currentUrl}` : ''}`
  );

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full hover:bg-green-600 transition-all"
    >
      <FaWhatsapp className="text-xl" />
      <span>Consultar por WhatsApp</span>
    </a>
  );
}
