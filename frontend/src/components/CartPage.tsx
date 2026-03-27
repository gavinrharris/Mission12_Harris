import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } =
    useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleContinueShopping = () => {
    const returnPage = searchParams.get('returnPage') || '1';
    navigate(`/?page=${returnPage}`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="text-center py-5">
          <p className="fs-5 text-muted">Your cart is empty.</p>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/')}
          >
            Browse Books
          </button>
        </div>
      ) : (
        <>
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Title</th>
                <th>Price</th>
                <th style={{ width: '130px' }}>Quantity</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.book.bookID}>
                  <td>
                    <strong>{item.book.title}</strong>
                    <br />
                    <small className="text-muted">{item.book.author}</small>
                  </td>
                  <td>${item.book.price.toFixed(2)}</td>
                  <td>
                    <div className="input-group input-group-sm">
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          updateQuantity(item.book.bookID, item.quantity - 1)
                        }
                      >
                        -
                      </button>
                      <span className="input-group-text bg-white text-center" style={{ minWidth: '40px', justifyContent: 'center' }}>
                        {item.quantity}
                      </span>
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          updateQuantity(item.book.bookID, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>${(item.book.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => removeFromCart(item.book.bookID)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="table-light">
                <td colSpan={3} className="text-end fw-bold fs-5">
                  Total:
                </td>
                <td className="fw-bold fs-5">${totalPrice.toFixed(2)}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>

          <div className="d-flex justify-content-between mt-3">
            <button
              className="btn btn-outline-primary"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>
            <button
              className="btn btn-danger"
              onClick={clearCart}
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
