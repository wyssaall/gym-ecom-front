import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../components/ProductCard';
import { createOrder } from '../services/orders';
import { getWilayas } from '../services/wilayas';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const [wilayas, setWilayas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    wilaya: '',
    commune: '',
    address: '',
  });

  useEffect(() => {
    let cancelled = false;
    getWilayas()
      .then((data) => {
        if (!cancelled) setWilayas(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!cancelled) setWilayas([]);
      });
    return () => { cancelled = true; };
  }, []);

  const selectedWilaya = wilayas.find((w) => w._id === form.wilaya || w.name === form.wilaya);
  const shippingPrice = selectedWilaya?.shippingPrice ?? 0;
  const totalWithShipping = cartTotal + shippingPrice;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const items = cart.map((item) => ({
      product: item._id,
      quantity: item.quantity,
      price: item.price,
      color: item.colors?.[0] ?? 'N/A',
      size: item.sizes?.[0] ?? 'N/A',
      name: item.name,
    }));
    const orderData = {
      customer: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        wilaya: selectedWilaya ? selectedWilaya.name : form.wilaya,
        commune: form.commune.trim(),
        address: form.address.trim(),
      },
      items,
      total: totalWithShipping,
    };
    try {
      await createOrder(orderData);
      setSuccess(true);
      clearCart();
    } catch (err) {
      setError(err.message || 'Impossible de passer la commande');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0 && !success) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h2 className="text-xl font-medium text-neutral-900">Votre panier est vide</h2>
        <Link
          to="/cart"
          className="mt-4 inline-block border border-neutral-900 px-6 py-2 text-sm font-medium uppercase tracking-wider text-neutral-900 hover:bg-neutral-900 hover:text-white"
        >
          Voir le panier
        </Link>
      </div>
    );
  }

  if (success) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h2 className="text-2xl font-medium text-neutral-900">Merci</h2>
        <p className="mt-2 text-neutral-600">Votre commande a bien été enregistrée. Nous vous contacterons pour la livraison.</p>
        <Link
          to="/"
          className="mt-8 inline-block border border-neutral-900 px-8 py-3 text-sm font-medium uppercase tracking-wider text-neutral-900 hover:bg-neutral-900 hover:text-white"
        >
          Continuer les achats
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 md:px-6 md:py-12">
      <h1 className="text-2xl font-medium text-neutral-900">Commander</h1>
      <p className="mt-1 text-neutral-600">Renseignez vos informations de livraison. Prix en DA.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-neutral-700">
            Nom complet *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            className="mt-1 w-full border border-neutral-300 bg-white px-3 py-2 text-neutral-900 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900"
            placeholder="Votre nom"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-neutral-700">
            Numéro de téléphone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            className="mt-1 w-full border border-neutral-300 bg-white px-3 py-2 text-neutral-900 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900"
            placeholder="ex. 0550123456"
          />
        </div>
        <div>
          <label htmlFor="wilaya" className="block text-sm font-medium text-neutral-700">
            Wilaya *
          </label>
          <select
            id="wilaya"
            name="wilaya"
            required
            value={form.wilaya}
            onChange={handleChange}
            className="mt-1 w-full border border-neutral-300 bg-white px-3 py-2 text-neutral-900 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900"
          >
            <option value="">Choisir une wilaya</option>
            {wilayas.map((w) => (
              <option key={w._id} value={w._id}>
                {w.name} — {formatPrice(w.shippingPrice ?? 0)} livraison
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="commune" className="block text-sm font-medium text-neutral-700">
            Commune *
          </label>
          <input
            id="commune"
            name="commune"
            type="text"
            required
            value={form.commune}
            onChange={handleChange}
            className="mt-1 w-full border border-neutral-300 bg-white px-3 py-2 text-neutral-900 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900"
            placeholder="Votre commune"
          />
        </div>
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-neutral-700">
            Adresse *
          </label>
          <textarea
            id="address"
            name="address"
            required
            rows={3}
            value={form.address}
            onChange={handleChange}
            className="mt-1 w-full border border-neutral-300 bg-white px-3 py-2 text-neutral-900 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900"
            placeholder="Rue, immeuble, etc."
          />
        </div>

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}

        <div className="border-t border-neutral-200 pt-6 space-y-1">
          <p className="flex justify-between text-neutral-600">
            <span>Sous-total</span>
            <span>{formatPrice(cartTotal)}</span>
          </p>
          <p className="flex justify-between text-neutral-600">
            <span>Livraison{selectedWilaya ? ` (${selectedWilaya.name})` : ''}</span>
            <span>{formatPrice(shippingPrice)}</span>
          </p>
          <p className="flex justify-between text-lg font-medium text-neutral-900 pt-2">
            <span>Total</span>
            <span>{formatPrice(totalWithShipping)}</span>
          </p>
          <p className="text-sm text-neutral-500">
            {cart.length} article{cart.length !== 1 ? 's' : ''} dans votre commande
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/cart"
            className="border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
          >
            Retour au panier
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-neutral-900 px-6 py-3 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            {loading ? 'Envoi en cours…' : 'Passer la commande'}
          </button>
        </div>
      </form>
    </div>
  );
}
