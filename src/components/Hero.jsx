function Hero() {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center text-center text-white overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1600&q=80"
        alt="Juicy burger"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 max-w-2xl px-6">
        <p className="uppercase tracking-widest text-orange-400 text-sm mb-4 font-semibold">
          Moin Hannover 🍔
        </p>
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4">
          Smash burgers, straight from the Leine.
        </h1>
        <p className="text-lg md:text-xl mb-8 text-stone-200">
          Handcrafted patties, fresh buns, and Norddeutsch hospitality — ready
          in minutes.
        </p>
        <a
          href="#menu"
          className="inline-block bg-orange-600 hover:bg-orange-700 transition px-8 py-4 rounded-full text-lg font-bold shadow-lg"
        >
          See the Menu →
        </a>
      </div>
    </section>
  );
}

export default Hero;
