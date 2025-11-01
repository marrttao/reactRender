import React from 'react';
import { useCart } from '../context/CartContext';

const ProductList = () => {
  const { addToCart } = useCart();

  const products = [
    { id: 1, name: "Ноутбук", price: 1200 },
    { id: 2, name: "Навушники", price: 150 },
    { id: 3, name: "Мишка", price: 80 },
  ];

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h2>Список товарів</h2>
      <div style={{ display: 'grid', gap: '10px' }}>
        {products.map(product => (
          <div 
            key={product.id} 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '10px',
              border: '1px solid #eee',
              borderRadius: '4px'
            }}
          >
            <div>
              <h3 style={{ margin: '0' }}>{product.name}</h3>
              <p style={{ margin: '5px 0', color: '#666' }}>${product.price}</p>
            </div>
            <button 
              onClick={() => addToCart(product)}
              style={{
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Додати в кошик
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;