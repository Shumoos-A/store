import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-10 py-16 bg-pink-50">
      <div className="max-w-lg">
        <h1 className="text-4xl font-bold mb-4">Welcome to Dahab Store</h1>
        <p className="text-gray-600 mb-6">
          Discover Fashion, Perfumes & Makeup with elegance.
        </p>
        <Link
          to="/collection"
          className="bg-pink-600 text-white px-6 py-3 rounded-lg shadow hover:bg-pink-700"
        >
          Shop Now
        </Link>
      </div>
      <img
        src="https://via.placeholder.com/400x400"
        alt="Hero Banner"
        className="mt-8 md:mt-0 rounded-lg shadow-lg"
      />
    </section>
  );
}

export default Hero;
