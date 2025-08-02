// src/App.js
import React, { useState } from 'react';
import productsData from './data/products';
import Filters from './components/Filters';
import ProductList from './components/ProductList';

const App = () => {
  const categories = [...new Set(productsData.map(p => p.category))];
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(3000);

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const filteredProducts = productsData.filter(product => {
    const inCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);
    const inPriceRange =
      product.price >= minPrice && product.price <= maxPrice;
    return inCategory && inPriceRange;
  });

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Product Filter</h1>
      <Filters
        categories={categories}
        selectedCategories={selectedCategories}
        onCategoryChange={handleCategoryChange}
        minPrice={minPrice}
        maxPrice={maxPrice}
        setMinPrice={setMinPrice}
        setMaxPrice={setMaxPrice}
      />
      <ProductList products={filteredProducts} />
    </div>
  );
};

export default App;

