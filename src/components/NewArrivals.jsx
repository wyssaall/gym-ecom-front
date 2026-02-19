import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getNewCollection } from '../services/products';
import ProductCard from './ProductCard';

export default function NewArrivals() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    async function fetchData() {
      try {
        const res = await getNewCollection();
        if (cancelled) return;

        if (Array.isArray(res) && res.length > 0) {
          setProducts(res);
        } else {
          // Fallback to regular products if no "New Arrivals"
          const { getProducts } = await import('../services/products');
          const productsRes = await getProducts({ limit: 8 });
          if (!cancelled) setProducts(productsRes.products || []);
        }
      } catch (err) {
        console.error('Fetch error:', err);
        if (!cancelled) setProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <section className="border-b border-neutral-200 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="text-2xl font-light tracking-tight text-neutral-900 md:text-3xl uppercase tracking-widest">
            Nouveaux Produits
          </h2>
          <p className="mt-8 text-center text-neutral-500">Chargement…</p>
        </div>
      </section>
    );
  }

  if (products.length === 0) return null;

  return (
    <section className="border-b border-neutral-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-light tracking-tight text-neutral-900 md:text-3xl uppercase tracking-widest">
              Nouveaux Produits
            </h2>
            <p className="mt-1 text-neutral-600">Découvrez nos derniers articles.</p>
          </div>
          <Link
            to="/products"
            className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-600 hover:text-neutral-900 border-b border-neutral-300 pb-1"
          >
            Voir tout le shop →
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {products.slice(0, 8).map((product) => (
            <li key={product._id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
