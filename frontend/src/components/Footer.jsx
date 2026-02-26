const Footer = () => {
  return (
    <footer className="mt-20 border-t border-white/10 bg-slate-950/60 backdrop-blur">
      <div className="w-full px-6 md:px-14 py-8 flex flex-col md:flex-row gap-4 md:gap-0 md:justify-between md:items-center">
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} Tekaay.pk. All rights reserved.
        </p>

        <div className="flex gap-8 text-sm font-semibold text-slate-300">
          <p className="hover:text-amber-300 cursor-pointer transition">Privacy</p>
          <p className="hover:text-amber-300 cursor-pointer transition">Terms</p>
          <p className="hover:text-amber-300 cursor-pointer transition">Contact</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
