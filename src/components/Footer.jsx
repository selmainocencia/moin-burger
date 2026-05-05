function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-bold text-orange-500 mb-3">
            🍔 Moin Burger
          </h3>
          <p className="text-stone-400 text-sm">
            Hannover's friendliest smash burgers. Handcrafted, never frozen.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-3">Visit us</h4>
          <p className="text-sm">
            Lange-Laube 12
            <br />
            30159 Hannover
            <br />
            Niedersachsen
          </p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-3">Opening hours</h4>
          <p className="text-sm">
            Mon–Thu: 11:00 – 22:00
            <br />
            Fri–Sat: 11:00 – 23:00
            <br />
            Sun: 12:00 – 21:00
          </p>
        </div>
      </div>
      <div className="border-t border-stone-800 py-4 text-center text-stone-500 text-sm">
        © 2026 Moin Burger. Made with ❤️ in Hannover.
      </div>
    </footer>
  );
}

export default Footer;
