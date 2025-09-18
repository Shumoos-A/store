
import ProductCard from "../components/ProductCard";

const dummyProducts = [
  { id: 1, name: "Elegant Dress", price: 120, image: "https://via.placeholder.com/200" },
  { id: 2, name: "Luxury Perfume", price: 80, image: "https://via.placeholder.com/200" },
  { id: 3, name: "Makeup Kit", price: 60, image: "https://via.placeholder.com/200" },
];

function Collection({ searchText, cart, setCart }) {
  const addToCart = (product) => {
    setCart([...cart, { ...product, quantity: 1 }]);
  };

  const filtered = dummyProducts.filter((p) =>
    p.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
      {filtered.map((product) => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
    </section>
  );
}

export default Collection;
