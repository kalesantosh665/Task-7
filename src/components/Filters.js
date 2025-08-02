import React from 'react';

const Filters = ({
  categories,
  selectedCategories,
  onCategoryChange,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice
}) => {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <h3>Filter by Category:</h3>
      {categories.map(category => (
        <label key={category} style={{ display: 'block' }}>
          <input
            type="checkbox"
            value={category}
            checked={selectedCategories.includes(category)}
            onChange={() => onCategoryChange(category)}
          />
          {category}
        </label>
      ))}
      <h3>Filter by Price:</h3>
      <div>
        Min: ${minPrice}
        <input
          type="range"
          min="0"
          max="3000"
          value={minPrice}
          onChange={e => setMinPrice(Number(e.target.value))}
        />
      </div>
      <div>
        Max: ${maxPrice}
        <input
          type="range"
          min="0"
          max="3000"
          value={maxPrice}
          onChange={e => setMaxPrice(Number(e.target.value))}
        />
      </div>
    </div>
  );
};

export default Filters;
