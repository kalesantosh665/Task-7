import React from 'react';

const ProductList = ({ products }) => {
  return (
    <ul>
      {products.map((product, index) => (
        <li key={index}>
          <strong>{product.name}</strong> - {product.category} - ${product.price}
        </li>
      ))}
    </ul>
  );
};

export default ProductList;
