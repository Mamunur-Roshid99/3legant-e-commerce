import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import "./App.css";
import TopNavBar from "./layout/TopNavBar";
import Home from "./pages/HomePage/Home";
import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";
import Shop from "./pages/Shop/Shop";
import Product from "./pages/Product/Product";
import ContactUs from "./pages/ContactUs/ContactUs";
import Cart from "./pages/Cart/Cart";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <TopNavBar />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contactus" element={<ContactUs />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
