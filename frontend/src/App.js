import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/internships" element={<div className="pt-16 min-h-screen flex items-center justify-center"><h1 className="text-2xl">Internships Page - Coming Soon</h1></div>} />
          <Route path="/companies" element={<div className="pt-16 min-h-screen flex items-center justify-center"><h1 className="text-2xl">Companies Page - Coming Soon</h1></div>} />
          <Route path="/about" element={<div className="pt-16 min-h-screen flex items-center justify-center"><h1 className="text-2xl">About Page - Coming Soon</h1></div>} />
        </Routes>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
