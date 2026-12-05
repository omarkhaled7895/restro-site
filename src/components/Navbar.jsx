import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar({ cart }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative z-50 flex items-center justify-between bg-transparent px-5 py-4 md:px-10 md:py-5">
      {/* Logo */}
      <Link to="/" onClick={() => setOpen(false)}>
        <h3 className="text-2xl font-bold text-red-500 md:text-3xl">Restro.</h3>
      </Link>

      {/* Desktop links */}
      <div className="hidden items-center gap-8 md:flex">
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/menu">Menu</Link>
        <Link to="">Pages</Link>
        <Link to="/blog">Blog</Link>
      </div>

      {/* Right side: Explore + cart + burger */}
      <div className="flex items-center gap-3 md:gap-6">
        <div className="hidden md:block">Explore</div>
        <span className="bg-black px-3 py-1 text-sm text-white">
          Cart:{cart.length}
        </span>
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={
              open
                ? "h-0.5 w-6 rotate-45 translate-y-2 bg-black transition"
                : "h-0.5 w-6 bg-black transition"
            }
          />
          <span
            className={
              open
                ? "h-0.5 w-6 bg-black opacity-0 transition"
                : "h-0.5 w-6 bg-black transition"
            }
          />
          <span
            className={
              open
                ? "h-0.5 w-6 -rotate-45 -translate-y-2 bg-black transition"
                : "h-0.5 w-6 bg-black transition"
            }
          />
        </button>
      </div>

      {/* Mobile panel */}
      {open && (
        <div className="absolute left-0 top-full flex w-full flex-col gap-4 bg-[#F5ECE4] px-5 py-6 shadow-md md:hidden">
          <Link to="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link to="/about" onClick={() => setOpen(false)}>
            About Us
          </Link>
          <Link to="/menu" onClick={() => setOpen(false)}>
            Menu
          </Link>
          <Link to="" onClick={() => setOpen(false)}>
            Pages
          </Link>
          <Link to="/blog" onClick={() => setOpen(false)}>
            Blog
          </Link>
        </div>
      )}
    </div>
  );
}

export default Navbar;
