import { motion as Motion } from "framer-motion";

const PrimaryButton = ({ children, onClick, className, type = "button" }) => {
  return (
    <Motion.button
      type={type}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 280, damping: 18 }}
      onClick={onClick}
      className={`inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-[0_12px_30px_rgba(234,138,28,0.25)] hover:shadow-[0_16px_40px_rgba(234,138,28,0.35)] transition ${className}`}
    >
      {children}
    </Motion.button>
  );
};

export default PrimaryButton;
