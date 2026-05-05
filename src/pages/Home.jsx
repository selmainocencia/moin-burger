import { useState } from "react";
import burgers from "../data/burgers";
import Hero from "../components/Hero";
import BurgerCard from "../components/BurgerCard";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "burgers", label: "Burgers" },
  { id: "drinks", label: "Drinks" },
  { id: "fries", label: "Fries" },
  { id: "salads", label: "Salads" },
];

const TAGS = ["Bestseller", "Spicy", "Vegetarian", "Combo"];

function Home({ onAddToCart }) {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [activeTags, setActiveTags] = useState([]);

  function toggleTag(tag) {
    if (activeTags.includes(tag)) {
      setActiveTags(activeTags.filter((t) => t !== tag));
    } else {
      setActiveTags([...activeTags, tag]);
    }
  }

  const filtered = burgers.filter((item) => {
    const matchesCategory = category === "all" || item.category === category;
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    const matchesTag = activeTags.length === 0 || activeTags.includes(item.tag);
    return matchesCategory && matchesSearch && matchesTag;
  });

  return (
    <>
      <Hero />

      <section id="menu" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-stone-900 mb-2 text-center">
          Our Menu
        </h2>
        <p className="text-stone-600 text-center mb-8">
          Fresh, local, made to order in Hannover.
        </p>

        <div className="mb-6 flex justify-center">
          <input
            type="text"
            placeholder="Search the menu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md px-4 py-3 rounded-full border border-stone-300 focus:border-orange-500 focus:outline-none text-stone-800"
          />
        </div>

        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-5 py-2 rounded-full font-medium transition ${category === cat.id ? "bg-orange-600 text-white" : "bg-stone-200 text-stone-700 hover:bg-stone-300"}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`px-4 py-1.5 text-sm rounded-full border-2 transition ${activeTags.includes(tag) ? "bg-stone-900 text-white border-stone-900" : "bg-white text-stone-700 border-stone-300 hover:border-stone-500"}`}
            >
              {tag}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-stone-500 py-12">
            No items match your filters. Try different keywords or clear
            filters.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((burger) => (
              <BurgerCard
                key={burger.id}
                burger={burger}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Home;
