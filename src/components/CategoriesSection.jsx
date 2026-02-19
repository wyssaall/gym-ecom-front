import { useEffect, useState } from 'react';
import { getCategories } from '../services/categories';
import { productImageUrl } from '../services/api';

export default function CategoriesSection() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getCategories()
      .then((res) => {
        if (!cancelled) setCategories(Array.isArray(res) ? res : []);
      })
      .catch(() => {
        if (!cancelled) setCategories([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <section className="border-b border-neutral-200 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="text-2xl font-light tracking-tight text-neutral-900 md:text-3xl">
            Par catégorie
          </h2>
          <p className="mt-8 text-neutral-500">Chargement…</p>
        </div>
      </section>
    );
  }

  if (categories.length === 0) return null;

  return (
    <section className="border-b border-neutral-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="text-2xl font-light tracking-tight text-neutral-900 md:text-3xl">
          Par catégorie
        </h2>
        <p className="mt-1 text-neutral-600">Trouvez ce qu’il vous faut.</p>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat) => {
            const imageUrl = productImageUrl(cat.image);
            return (
              <li key={cat._id}>
                <div className="group block overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50 transition-shadow hover:shadow-md">
                  <div className="aspect-[4/5] overflow-hidden bg-neutral-200">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={cat.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-neutral-400">
                        {cat.name}
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <span className="text-sm font-medium uppercase tracking-wider text-neutral-900">
                      {cat.name}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
