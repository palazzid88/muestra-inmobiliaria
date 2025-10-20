'use client';
import React, { useState, useMemo } from 'react';
import Filters from './Filters';
import PropertyCard from './PropertyCard';
import mockProperties from '@/data/mockProperties';

export default function PropertyList() {
  const [selectedType, setSelectedType] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSort, setSelectedSort] = useState(''); // Nuevo estado
  const [currentPage, setCurrentPage] = useState(1);
  const propertiesPerPage = 6;

  const types = ['Casa', 'Departamento', 'Lote', 'Casa Quinta', 'Campo'];
  const categories = ['Venta', 'Alquiler'];
  const sortOptions = [
    { value: '', label: 'Ordenar por' },
    { value: 'price-asc', label: 'Precio: menor a mayor' },
    { value: 'price-desc', label: 'Precio: mayor a menor' },
  ];

  const filteredProperties = useMemo(() => {
    let props = mockProperties.filter((prop) => {
      const matchType = selectedType ? prop.type === selectedType : true;
      const matchCategory = selectedCategory ? prop.category === selectedCategory : true;
      return matchType && matchCategory;
    });

    // Ordenamiento
    if (selectedSort === 'price-asc') {
      props.sort((a, b) => a.price - b.price);
    } else if (selectedSort === 'price-desc') {
      props.sort((a, b) => b.price - a.price);
    }

    return props;
  }, [selectedType, selectedCategory, selectedSort]);

  const totalPages = Math.ceil(filteredProperties.length / propertiesPerPage);
  const startIndex = (currentPage - 1) * propertiesPerPage;
  const currentProperties = filteredProperties.slice(startIndex, startIndex + propertiesPerPage);

  const handlePageChange = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);

    const element = document.getElementById('propiedades');
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFilterChange = (filterName, value) => {
    if (filterName === 'type') setSelectedType(value);
    if (filterName === 'category') setSelectedCategory(value);
    if (filterName === 'sort') setSelectedSort(value);
    setCurrentPage(1);
  };

  return (
    <div>
      <Filters
        types={types}
        categories={categories}
        sortOptions={sortOptions}
        selectedType={selectedType}
        selectedCategory={selectedCategory}
        selectedSort={selectedSort}
        onFilterChange={handleFilterChange}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {currentProperties.map((prop) => (
          <PropertyCard key={prop.id} property={prop} />
        ))}
        {currentProperties.length === 0 && <p>No se encontraron propiedades</p>}
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-50"
          >
            « Anterior
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => handlePageChange(i + 1)}
              className={`px-4 py-2 rounded-md ${
                currentPage === i + 1
                  ? 'bg-gray-600 text-white font-semibold'
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-50"
          >
            Siguiente »
          </button>
        </div>
      )}
    </div>
  );
}
