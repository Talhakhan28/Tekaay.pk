import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageWrapper from "./components/PageWrapper";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import AdminAddProduct from "./pages/AdminAddProduct";

import { Toaster } from "react-hot-toast";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col text-slate-100">
        <Navbar />

        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#111b2d",
              color: "#e8edf7",
              border: "1px solid rgba(255,255,255,0.14)",
            },
          }}
        />

        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
            <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />
            <Route path="/product/:id" element={<PageWrapper><ProductDetails /></PageWrapper>} />
            <Route path="/cart" element={<PageWrapper><Cart /></PageWrapper>} />
            <Route path="/orders" element={<PageWrapper><Orders /></PageWrapper>} />
            <Route path="/admin/products/new" element={<PageWrapper><AdminAddProduct /></PageWrapper>} />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
