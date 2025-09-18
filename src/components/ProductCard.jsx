function ProductCard({ product, addToCart }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.name}
        className="h-48 w-full object-cover rounded mb-4"
      />
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="text-pink-600 font-bold">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-3 bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;




