import React from 'react';
import { ShoppingCart } from 'lucide-react';

const Cart = ({ cartItems, updateQuantity }) => {
  return (
    <div className="bg-white shadow p-3 border-start" style={{ width: '300px', height: '100vh', overflowY: 'auto' }}>
      <h5>Cart</h5>
      {cartItems.length === 0 ? (
        <div className="text-center py-5">
          <ShoppingCart style={{ width: '64px', height: '64px', color: '#ccc' }} />
          <p className="text-muted">Your cart is empty</p>
        </div>
      ) : (
        <div>
          {cartItems.map(item => (
            <div key={item.id} className="d-flex align-items-center justify-content-between mb-2 p-2 bg-light rounded">
              <div style={{ fontSize: '1.5rem' }}>{item.image}</div>
              <div className="flex-grow-1 ms-2">
                <div className="fw-semibold">{item.name}</div>
                <div className="text-warning fw-bold">₹{item.price}</div>
              </div>
              <div className="d-flex align-items-center gap-1">
                <button onClick={() => updateQuantity(item.id, -1)} className="btn btn-warning btn-sm">-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)} className="btn btn-warning btn-sm">+</button>
              </div>
            </div>
          ))}
          <div className="mt-3 border-top pt-3 d-flex justify-content-between">
            <span>Subtotal</span>
            <span className="fw-bold">₹{cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)}</span>
          </div>
          <button className="btn btn-warning w-100 mt-3">Checkout</button>
        </div>
      )}
    </div>
  );
};

export default Cart;
