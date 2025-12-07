import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import "./App.css";
import TopNavBar from "./layout/TopNavBar";
import Home from "./pages/HomePage/Home";
import Navbar from "./layout/Navbar";

function App() {
  return (
    <BrowserRouter>
      <TopNavBar />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
