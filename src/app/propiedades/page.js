'use client'; // Muy importante: evita prerendering y errores de build

import React, { useState, useMemo } from 'react';
import mockProperties from '@/data/mockProperties';
import PropertyList from '@/components/PropertyList';
import Filters from '@/components/Filters';
import MapSection from '@/components/MapSection';
import ContactSection from '@/components/ContactSection';

export default function PropiedadesPage() {
  // Filtros
  const [selectedType, setSelectedType] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSort, setSelectedSort] = useState('');

  // Opciones para los filtros
  const types = useMemo(() => [...new Set(mockProperties.map(p => p.type))], []);
  const categories = useMemo(() => [...new Set(mockProperties.map(p => p.category))], []);
  const sortOptions = [
    { value: '', label: 'Sin ordenar' },
    { value: 'priceAsc', label: 'Precio: menor a mayor' },
    { value: 'priceDesc', label: 'Precio: mayor a menor' },
  ];

  // Función para manejar cambios de filtros
  const handleFilterChange = (filterName, value) => {
    if (filterName === 'type') setSelectedType(value);
    if (filterName === 'category') setSelectedCategory(value);
    if (filterName === 'sort') setSelectedSort(value);
  };

  // Propiedades filtradas
  const filteredProperties = useMemo(() => {
    let props = [...mockProperties];

    if (selectedType) props = props.filter(p => p.type === selectedType);
    if (selectedCategory) props = props.filter(p => p.category === selectedCategory);

    if (selectedSort === 'priceAsc') props.sort((a, b) => a.price - b.price);
    if (selectedSort === 'priceDesc') props.sort((a, b) => b.price - a.price);

    return props;
  }, [selectedType, selectedCategory, selectedSort]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Propiedades</h1>

      {/* Filtros */}
      <Filters
        types={types}
        categories={categories}
        sortOptions={sortOptions}
        selectedType={selectedType}
        selectedCategory={selectedCategory}
        selectedSort={selectedSort}
        onFilterChange={handleFilterChange}
      />

      {/* Lista de propiedades */}
      <PropertyList properties={filteredProperties} />

      {/* Mapa */}
      <MapSection
        address="Calle Falsa 123, Ciudad, País"
        googleMapsLink="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3280.921854741748!2d-58.38448698477139!3d-34.60373828045915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccaccb0c073cb%3A0x2f07e5ed091ae5b9!2sObelisco%2C%20C1054%20CABA!5e0!3m2!1ses-419!2sar!4v1705830000000!5m2!1ses-419!2sar"
      />

      {/* Contacto */}
      <ContactSection />
    </div>
  );
}
