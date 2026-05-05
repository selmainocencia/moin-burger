function BurgerCard({ burger, onAddToCart }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col hover:shadow-xl transition">
      <div className="relative h-48 overflow-hidden">
        <img
          src={burger.image}
          alt={burger.name}
          className="w-full h-full object-cover hover:scale-105 transition"
        />
        <span className="absolute top-3 left-3 bg-orange-600 text-white text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full">
          {burger.tag}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-stone-800 mb-2">{burger.name}</h3>
        <p className="text-stone-600 text-sm mb-4 flex-1">
          {burger.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-orange-600">
            €{burger.price.toFixed(2)}
          </span>
          <button
            onClick={() => onAddToCart(burger)}
            className="bg-stone-800 hover:bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default BurgerCard;
