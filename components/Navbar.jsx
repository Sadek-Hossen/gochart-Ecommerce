"use client";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";

const Navbar = () => {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cartCount = useSelector((state) => state.cart.total);

  const handleSearch = (e) => {
    e.preventDefault();
    router.push(`/shop?search=${search}`);
    setIsMenuOpen(false);
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="relative bg-white">
      <div className="mx-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto py-4  transition-all">
          <Link
            href="/"
            className="relative text-4xl font-semibold text-slate-700"
          >
            <span className="text-green-600">go</span>cart
            <span className="text-green-600 text-5xl leading-0">.</span>
            <p className="absolute text-xs font-semibold -top-1 -right-8 px-3 p-0.5 rounded-full flex items-center gap-2 text-white bg-green-500">
              plus
            </p>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden sm:flex items-center gap-4 lg:gap-8 text-slate-600">
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>

            <form
              onSubmit={handleSearch}
              className="hidden xl:flex items-center w-xs text-sm gap-2 bg-slate-100 px-4 py-3 rounded-full"
            >
              <Search size={18} className="text-slate-600" />
              <input
                className="w-full bg-transparent outline-none placeholder-slate-600"
                type="text"
                placeholder="Search products"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                required
              />
            </form>

            <Link
              href="/cart"
              className="relative flex items-center gap-2 text-slate-600"
            >
              <ShoppingCart size={18} />
              Cart
              <button className="absolute -top-1 left-3 text-[8px] text-white bg-slate-600 size-3.5 rounded-full">
                {cartCount}
              </button>
            </Link>

            <button className="px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full">
              Login
            </button>
          </div>

          {/* Mobile Menu Button  */}
          <div className="sm:hidden flex items-center gap-3">
            <button className="px-5 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-sm transition text-white rounded-full">
              Login
            </button>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="flex size-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-slate-100"
              aria-label={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="sm:hidden max-w-7xl mx-auto pb-5">
            <div className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 text-slate-600 shadow-sm">
              <Link href="/" onClick={closeMenu}>
                Home
              </Link>
              <Link href="/shop" onClick={closeMenu}>
                Shop
              </Link>
              <Link href="/about" onClick={closeMenu}>
                About
              </Link>
              <Link href="/contact" onClick={closeMenu}>
                Contact
              </Link>

              <form
                onSubmit={handleSearch}
                className="flex items-center text-sm gap-2 bg-slate-100 px-4 py-3 rounded-full"
              >
                <Search size={18} className="text-slate-600" />
                <input
                  className="w-full bg-transparent outline-none placeholder-slate-600"
                  type="text"
                  placeholder="Search products"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  required
                />
              </form>

              <Link
                href="/cart"
                onClick={closeMenu}
                className="relative flex w-fit items-center gap-2 text-slate-600"
              >
                <ShoppingCart size={18} />
                Cart
                <span className="absolute -top-1 left-3 flex size-3.5 items-center justify-center rounded-full bg-slate-600 text-[8px] text-white">
                  {cartCount}
                </span>
              </Link>
            </div>
          </div>
        )}
      </div>
      <hr className="border-gray-300" />
    </nav>
  );
};

export default Navbar;
