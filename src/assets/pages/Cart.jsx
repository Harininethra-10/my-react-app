export default function Cart({ cart, updateQty }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="cart">
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>No items in cart</p>}

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <span>{item.name}</span>

          <input
            type="number"
            min="1"
            value={item.qty}
            onChange={(e) =>
              updateQty(item.id, Number(e.target.value))
            }
          />

          <span>₹{item.price * item.qty}</span>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>

      <button className="pay-btn">
        Proceed to Payment
      </button>
    </div>
  );
}
