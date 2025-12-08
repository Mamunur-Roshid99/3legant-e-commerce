import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import "./App.css";
import TopNavBar from "./layout/TopNavBar";
import Home from "./pages/HomePage/Home";
import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";

function App() {
  return (
    <BrowserRouter>
      <TopNavBar />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
