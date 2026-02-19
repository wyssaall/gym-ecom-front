import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../components/ProductCard';
import { productImageUrl } from '../services/api';

export default function CartPage() {
  const { cart, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center md:px-6">
        <h2 className="text-xl font-medium text-neutral-900">Votre panier est vide</h2>
        <Link
          to="/"
          className="mt-4 inline-block border border-neutral-900 px-6 py-2 text-sm font-medium uppercase tracking-wider text-neutral-900 hover:bg-neutral-900 hover:text-white"
        >
          Continuer les achats
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
      <h1 className="text-2xl font-medium text-neutral-900">Panier</h1>

      <ul className="mt-8 divide-y divide-neutral-200">
        {cart.map((item) => {
          const imageUrl = productImageUrl(item.images?.[0]);
          return (
            <li key={item._id} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-4">
                <div className="h-24 w-20 shrink-0 overflow-hidden bg-neutral-100">
                  {imageUrl ? (
                    <img src={imageUrl} alt={item.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-neutral-400">—</div>
                  )}
                </div>
                <div>
                  <h3 className="font-medium text-neutral-900">{item.name}</h3>
                  <p className="text-sm text-neutral-600">{formatPrice(item.price)}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <select
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item._id, Number(e.target.value))}
                  className="border border-neutral-300 bg-white px-2 py-1 text-sm"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => removeFromCart(item._id)}
                  className="text-sm text-neutral-500 underline hover:text-neutral-900"
                >
                  Retirer
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex flex-col items-end gap-4 border-t border-neutral-200 pt-6">
        <p className="text-lg font-medium text-neutral-900">
          Total : {formatPrice(cartTotal)}
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => clearCart()}
            className="border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
          >
            Vider le panier
          </button>
          <Link
            to="/checkout"
            className="bg-neutral-900 px-6 py-2 text-sm font-medium text-white hover:bg-neutral-800"
          >
            Commander
          </Link>
        </div>
      </div>
    </div>
  );
}
