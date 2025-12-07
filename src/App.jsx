import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import "./App.css";
import TopNavBar from "./layout/TopNavBar";
import Home from "./pages/HomePage/Home";

function App() {
  return (
    <BrowserRouter>
      <TopNavBar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
