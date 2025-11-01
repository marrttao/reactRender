import React from 'react';
import './App.css';
import { CartProvider } from './context/CartContext';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

function App() {
  return (
    <CartProvider>
      <div className="App">
        <header style={{ 
          backgroundColor: '#282c34', 
          padding: '20px', 
          color: 'white', 
          textAlign: 'center' 
        }}>
          <h1>Інтернет-магазин</h1>
        </header>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '20px', 
          padding: '20px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <ProductList />
          <Cart />
        </div>
      </div>
    </CartProvider>
  );
}

export default App;
