"use client";
import React, { useState, useMemo } from 'react';
import Filters from './Filters';
import PropertyCard from './PropertyCard';
import { mockProperties } from '@/data/mockProperties';
// import mockProperties from '../data/mockProperties';

export default function PropertyList() {
  const [selectedType, setSelectedType] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const types = ['Casa', 'Departamento', 'Lote', 'Casa Quinta', 'Campo'];
  const categories = ['Venta', 'Alquiler'];

  const filteredProperties = useMemo(() => {
    return mockProperties.filter((prop) => {
      const matchType = selectedType ? prop.type === selectedType : true;
      const matchCategory = selectedCategory ? prop.category === selectedCategory : true;
      return matchType && matchCategory;
    });
  }, [selectedType, selectedCategory]);

  const handleFilterChange = (filterName, value) => {
    if (filterName === 'type') setSelectedType(value);
    if (filterName === 'category') setSelectedCategory(value);
  };

  return (
    <div>
      {/* Aquí se muestra el filtro */}
      <Filters
        types={types}
        categories={categories}
        selectedType={selectedType}
        selectedCategory={selectedCategory}
        onFilterChange={handleFilterChange}
      />

      {/* Aquí se muestran las propiedades filtradas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProperties.map((prop) => (
          <PropertyCard key={prop.id} property={prop} />
        ))}
        {filteredProperties.length === 0 && <p>No se encontraron propiedades</p>}
      </div>
    </div>
  );
}
