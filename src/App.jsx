import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Collection from "./pages/Collection";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);
  const [searchText, setSearchText] = useState("");

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar cartCount={cart.length} setSearchText={setSearchText} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route
              path="/collection"
              element={<Collection searchText={searchText} cart={cart} setCart={setCart} />}
            />
            <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
