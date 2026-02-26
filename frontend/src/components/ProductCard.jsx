import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product._id}`}>
      <div className="group rounded-2xl overflow-hidden border border-white/10 bg-slate-900/70 backdrop-blur shadow-[0_20px_40px_rgba(0,0,0,0.35)] hover:border-amber-300/40 hover:-translate-y-1 transition duration-300">
        <div className="h-64 bg-slate-950/70 p-4 flex items-center justify-center">
          <img
            src={`http://localhost:5000${product.image}`}
            alt={product.name}
            className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
          />
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold text-slate-100">{product.name}</h3>
          <p className="text-amber-300 font-semibold mt-1">Rs. {product.price}</p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
