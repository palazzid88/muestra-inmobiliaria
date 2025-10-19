import Airtable from 'airtable';
import { mockProperties } from '@/data/mockProperties'; // <-- importamos mock

let base;
if (process.env.AIRTABLE_API_KEY && process.env.AIRTABLE_BASE_ID) {
  base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(process.env.AIRTABLE_BASE_ID);
}

export async function GET() {
  if (!base) {
    // <-- si no hay Airtable configurado, usamos mock
    return new Response(JSON.stringify(mockProperties), { status: 200 });
  }

  try {
    const records = await base('Propiedades').select({ view: 'Grid view' }).firstPage();

    const properties = records.map((rec) => ({
      id: rec.id,
      name: rec.get('Nombre'),
      price: rec.get('Precio'),
      type: rec.get('Tipo'),
      category: rec.get('Categoria'),
      image: rec.get('Imagen')?.[0]?.url || null,
      featured: rec.get('Destacada') || false,
    }));

    return new Response(JSON.stringify(properties), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
