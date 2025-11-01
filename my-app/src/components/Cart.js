import React, { useMemo } from 'react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart } = useCart();

  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cartItems]);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h2>Кошик</h2>
      {cartItems.length === 0 ? (
        <p>Кошик порожній</p>
      ) : (
        <>
          <div style={{ display: 'grid', gap: '10px', marginBottom: '20px' }}>
            {cartItems.map(item => (
              <div 
                key={item.id} 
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
                  <h4 style={{ margin: '0' }}>{item.name}</h4>
                  <p style={{ margin: '5px 0', color: '#666' }}>
                    ${item.price} x {item.quantity} = ${item.price * item.quantity}
                  </p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Видалити з кошика
                </button>
              </div>
            ))}
          </div>
          <div style={{ 
            textAlign: 'right', 
            fontSize: '1.2em', 
            fontWeight: 'bold',
            borderTop: '2px solid #ccc',
            paddingTop: '10px'
          }}>
            Загальна сума: ${total}
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;