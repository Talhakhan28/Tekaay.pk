import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Navbar = () => {
  const token = localStorage.getItem("token");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");
  const isLoggedIn = Boolean(token);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  useEffect(() => {
    if (!token) {
      setUsername("");
      setRole("");
      return;
    }

    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        if (parsedUser?.username) {
          setUsername(parsedUser.username);
          setRole(parsedUser.role || "");
        }
      } catch (error) {
        // Ignore parse errors and fallback to API lookup.
      }
    }

    const loadUser = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/protected", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (data?.username) {
          setUsername(data.username);
          setRole(data.role || "");
          localStorage.setItem("user", JSON.stringify(data));
        }
      } catch (error) {
        setUsername("");
        setRole("");
      }
    };

    loadUser();
  }, [token]);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="w-full px-6 md:px-14 py-4 flex items-center gap-6">
        <Link to="/" className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
          Tekaay.pk
        </Link>

        <div className="ml-auto flex items-center gap-6 md:gap-8 text-sm md:text-base">
          <Link to="/" className="text-slate-200 hover:text-amber-300 transition">Home</Link>
          {!isLoggedIn && <Link to="/login" className="text-slate-200 hover:text-amber-300 transition">Login</Link>}
          {!isLoggedIn && <Link to="/register" className="text-slate-200 hover:text-amber-300 transition">Register</Link>}
          {isLoggedIn && role === "admin" && (
            <Link to="/admin/products/new" className="text-slate-200 hover:text-amber-300 transition">Add Product</Link>
          )}
          {role !== "admin" && (
            <Link to="/cart" className="text-slate-200 hover:text-amber-300 transition">Cart</Link>
          )}
          <Link to="/orders" className="text-slate-200 hover:text-amber-300 transition">Orders</Link>

          {isLoggedIn && (
            <div className="flex items-center gap-3 pl-2 border-l border-white/15">
              <span className="font-semibold text-slate-100">{username}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
