'use client';
import React from 'react';

export default function Filters({
  types,
  categories,
  sortOptions,
  selectedType,
  selectedCategory,
  selectedSort,
  onFilterChange
}) {
  const selectClass = `
    p-2
    border
    border-gray-300
    rounded-md
    bg-white
    text-gray-800
    focus:outline-none
    focus:ring-2
    focus:ring-blue-400
    hover:border-gray-500
    min-w-[150px]
  `;

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6 items-start sm:items-center">
      {/* Filtro por tipo */}
      <select
        value={selectedType}
        onChange={(e) => onFilterChange('type', e.target.value)}
        className={selectClass}
      >
        <option value="">Todos los tipos</option>
        {types.map((type) => (
          <option key={type} value={type} className="text-gray-800">
            {type}
          </option>
        ))}
      </select>

      {/* Filtro por categoría */}
      <select
        value={selectedCategory}
        onChange={(e) => onFilterChange('category', e.target.value)}
        className={selectClass}
      >
        <option value="">Todas las categorías</option>
        {categories.map((cat) => (
          <option key={cat} value={cat} className="text-gray-800">
            {cat}
          </option>
        ))}
      </select>

      {/* Ordenamiento por precio */}
      <select
        value={selectedSort}
        onChange={(e) => onFilterChange('sort', e.target.value)}
        className={`${selectClass} min-w-[180px]`}
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value} className="text-gray-800">
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
