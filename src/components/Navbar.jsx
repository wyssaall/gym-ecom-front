import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) navigate(`/products?search=${encodeURIComponent(q)}`);
    else navigate('/products');
    setSearchQuery('');
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link
          to="/products"
          className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-600 hover:text-neutral-900 md:text-sm"
        >
          Produits
        </Link>

        <Link
          to="/"
          className="absolute left-1/2 -translate-x-1/2 text-xl font-semibold tracking-tight text-neutral-900 md:text-2xl"
        >
          GYM
        </Link>

        <div className="flex items-center gap-3">
          <form
            onSubmit={handleSearch}
            className={`flex items-center border-b border-neutral-300 transition-colors ${searchFocused ? 'border-neutral-900' : ''}`}
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder="Rechercher…"
              className="w-24 border-0 bg-transparent py-1.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-0 md:w-36"
              aria-label="Rechercher des produits"
            />
            <button
              type="submit"
              className="p-1 text-neutral-500 hover:text-neutral-900"
              aria-label="Lancer la recherche"
            >
              <SearchIcon className="h-4 w-4" />
            </button>
          </form>
          <Link
            to="/cart"
            className="relative flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.15em] text-neutral-600 hover:text-neutral-900 md:text-sm"
          >
            <CartIcon className="h-5 w-5" />
            <span className="hidden sm:inline">Panier</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-neutral-900 px-1.5 text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}

function SearchIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
  );
}

function CartIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
    </svg>
  );
}
