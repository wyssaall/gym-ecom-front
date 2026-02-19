import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, getProductsByCategory } from '../services/products';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const [data, setData] = useState({ products: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    const params = { limit: 24, page: 1 };
    if (search) params.search = search;



    if (category) {
      getProductsByCategory(category)
        .then((res) => {
          if (!cancelled) {
            const products = res.productsByCat || [];
            setData({ products, total: products.length });
          }
        })
        .catch((err) => {
          if (!cancelled) setError(err.message);
        })
        .finally(() => { if (!cancelled) setLoading(false); });
    } else {
      getProducts(params)
        .then((res) => {
          if (!cancelled) {
            setData({
              products: res.products || [],
              total: res.total || 0
            });
          }
        })
        .catch((err) => {
          if (!cancelled) setError(err.message);
        })
        .finally(() => { if (!cancelled) setLoading(false); });
    }
    return () => { cancelled = true; };
  }, [search, category]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center text-neutral-500">
        Chargement…
      </div>
    );
  }
  if (error) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center text-red-600">
        {error}
      </div>
    );
  }

  const { products } = data;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="text-2xl font-light tracking-tight text-neutral-900 md:text-3xl">
        {category ? `Catégorie : ${category}` : search ? `Recherche : « ${search} »` : 'Tous les produits'}
      </h1>
      {products.length === 0 ? (
        <p className="mt-8 text-center text-neutral-500">Aucun produit trouvé.</p>
      ) : (
        <ul className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p._id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
