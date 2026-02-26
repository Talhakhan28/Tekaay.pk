import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import PrimaryButton from "../components/PrimaryButton";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const { data } = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          _id: data._id,
          username: data.username,
          email: data.email,
          role: data.role,
        })
      );

      toast.success("Login successful");

      setTimeout(() => {
        window.location.href = "/";
      }, 700);
    } catch (error) {
      console.log("LOGIN ERROR:", error);
      toast.error("Invalid credentials");
    }
  };

  return (
    <div className="min-h-[80vh] px-6 py-10 flex justify-center items-center">
      <div className="w-full max-w-md bg-slate-900/80 border border-white/15 rounded-2xl p-8 shadow-[0_28px_60px_rgba(0,0,0,0.45)] backdrop-blur">
        <h2 className="text-3xl font-extrabold mb-2 text-white text-center">Welcome Back</h2>
        <p className="text-slate-400 text-sm text-center mb-7">Login to continue your shopping experience.</p>

        <input
          className="w-full border border-white/15 bg-slate-950/70 text-slate-100 p-3 mb-4 rounded-lg outline-none focus:border-amber-300"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full border border-white/15 bg-slate-950/70 text-slate-100 p-3 mb-6 rounded-lg outline-none focus:border-amber-300"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <PrimaryButton onClick={handleLogin} className="w-full">
          Login
        </PrimaryButton>
      </div>
    </div>
  );
};

export default Login;
