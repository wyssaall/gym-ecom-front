import { Link } from 'react-router-dom';
import { productImageUrl } from '../services/api';

export default function ProductCard({ product }) {
  const imageUrl = productImageUrl(product.images?.[0]);

  return (
    <article className="group">
      <Link to={`/product/${product._id}`} className="block">
        <div className="aspect-[3/4] overflow-hidden bg-neutral-100">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.name}
              className="h-full w-full object-cover transition duration-200 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-neutral-400">Pas d’image</div>
          )}
        </div>
        <div className="mt-3 space-y-1">
          <h3 className="font-medium text-neutral-900">{product.name}</h3>
          <p className="text-sm text-neutral-600">{formatPrice(product.price)}</p>
        </div>
        <span className="mt-2 inline-block border border-neutral-900 px-4 py-2 text-xs font-medium uppercase tracking-wider text-neutral-900 hover:bg-neutral-900 hover:text-white">
          Voir le produit
        </span>
      </Link>
    </article>
  );
}

function formatPrice(price) {
  if (price == null) return '';
  return `${Number(price).toLocaleString('fr-DZ', { minimumFractionDigits: 0, maximumFractionDigits: 0 })} DA`;
}

export { formatPrice };
