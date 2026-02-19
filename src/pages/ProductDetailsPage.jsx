import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../services/products';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../components/ProductCard';
import { productImageUrl } from '../services/api';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    getProductById(id)
      .then((res) => {
        if (!cancelled) setProduct(res);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Produit introuvable');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 text-center text-neutral-500 md:px-6">
        Chargement…
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 text-center text-red-600 md:px-6">
        {error || 'Produit introuvable'}
      </div>
    );
  }

  const imageUrl = productImageUrl(product.images?.[0]);

  const maxQty = Math.max(1, product.stock ?? 99);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="aspect-[3/4] overflow-hidden bg-neutral-100">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-neutral-400">
              Pas d’image
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-2xl font-medium tracking-tight text-neutral-900 md:text-3xl">
            {product.name}
          </h1>
          <p className="mt-2 text-xl text-neutral-600">{formatPrice(product.price)}</p>
          {product.description && (
            <p className="mt-4 text-neutral-600">{product.description}</p>
          )}

          <div className="mt-6 flex items-center gap-4">
            <label className="text-sm font-medium text-neutral-700">Quantité</label>
            <select
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900"
            >
              {Array.from({ length: maxQty }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="mt-6 w-full max-w-xs border border-neutral-900 bg-neutral-900 px-6 py-3 text-sm font-medium uppercase tracking-wider text-white hover:bg-neutral-800 md:w-auto"
          >
            {added ? 'Ajouté au panier' : 'Ajouter au panier'}
          </button>
        </div>
      </div>
    </div>
  );
}
