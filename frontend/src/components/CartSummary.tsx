import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartSummary() {
  const { cart, totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  return (
    <div className="card">
      <div className="card-header">
        <h5 className="mb-0">Cart Summary</h5>
      </div>
      <div className="card-body">
        {cart.length === 0 ? (
          <p className="text-muted">Your cart is empty.</p>
        ) : (
          <>
            <p>
              <strong>{totalItems}</strong> item{totalItems !== 1 ? 's' : ''} in
              cart
            </p>
            <p className="fs-5 fw-bold">${totalPrice.toFixed(2)}</p>
            <button
              className="btn btn-primary btn-sm w-100"
              onClick={() => navigate('/cart')}
            >
              View Cart
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default CartSummary;
