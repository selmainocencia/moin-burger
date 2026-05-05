import { Link } from "react-router-dom";

function Cart({ cart, onIncrease, onDecrease, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-stone-900 mb-4">
          Your cart is empty
        </h2>
        <p className="text-stone-600 mb-8">
          Looks like you haven't added anything yet.
        </p>
        <Link
          to="/"
          className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-full transition"
        >
          Back to Menu
        </Link>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-stone-900 mb-8">Your Cart</h2>

      <ul className="space-y-4 mb-8">
        {cart.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-xl"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-stone-900 truncate">
                {item.name}
              </h3>
              <p className="text-orange-600 font-bold">
                €{item.price.toFixed(2)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onDecrease(item.id)}
                className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-900 font-bold text-lg flex items-center justify-center transition"
                aria-label="Decrease"
              >
                −
              </button>
              <span className="w-8 text-center font-semibold text-stone-900">
                {item.quantity}
              </span>
              <button
                onClick={() => onIncrease(item.id)}
                className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-900 font-bold text-lg flex items-center justify-center transition"
                aria-label="Increase"
              >
                +
              </button>
            </div>
            <button
              onClick={() => onRemove(item.id)}
              className="text-stone-400 hover:text-red-600 text-2xl ml-2 transition"
              aria-label="Remove"
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <div className="flex justify-between items-center text-2xl font-bold border-t border-stone-200 pt-6">
        <span className="text-stone-900">Total</span>
        <span className="text-orange-600">€{total.toFixed(2)}</span>
      </div>

      <button className="mt-6 w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-4 rounded-full transition text-lg shadow-md">
        Checkout
      </button>
    </section>
  );
}

export default Cart;
