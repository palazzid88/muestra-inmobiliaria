'use client';
import React from 'react';

export default function Filters({ types, categories, sortOptions, selectedType, selectedCategory, selectedSort, onFilterChange }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* Filtro por tipo */}
      <select
        value={selectedType}
        onChange={(e) => onFilterChange('type', e.target.value)}
        className="p-2 border rounded-md"
      >
        <option value="">Todos los tipos</option>
        {types.map((type) => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>

      {/* Filtro por categoría */}
      <select
        value={selectedCategory}
        onChange={(e) => onFilterChange('category', e.target.value)}
        className="p-2 border rounded-md"
      >
        <option value="">Todas las categorías</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* Ordenamiento por precio */}
      <select
        value={selectedSort}
        onChange={(e) => onFilterChange('sort', e.target.value)}
        className="p-2 border rounded-md"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
}
