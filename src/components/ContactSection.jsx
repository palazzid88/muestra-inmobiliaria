import React from 'react';

export default function ContactSection() {
  const whatsappLink = process.env.NEXT_PUBLIC_CLIENT_WHATSAPP_LINK;
  const email = process.env.NEXT_PUBLIC_CLIENT_EMAIL;

  return (
    <section className="my-10" id="contacto">
      <h2 className="text-2xl font-bold mb-4">Contacto</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Nombre" className="p-2 border rounded-md" />
          <input type="email" placeholder="Email" className="p-2 border rounded-md" />
          <textarea placeholder="Mensaje" className="p-2 border rounded-md" rows={4}></textarea>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Enviar
          </button>
        </form>
        <div className="flex flex-col justify-center gap-4">
          <p className="text-gray-700">También podés contactarnos por WhatsApp o email:</p>
          <a
            href={whatsappLink}
            target="_blank"
            className="text-white bg-green-500 px-4 py-2 rounded-md inline-block hover:bg-green-600"
          >
            WhatsApp
          </a>
          {email && (
            <a href={`mailto:${email}`} className="text-blue-600 hover:underline">
              {email}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
