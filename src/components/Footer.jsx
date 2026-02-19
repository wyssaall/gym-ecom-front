import { Link } from 'react-router-dom';

const SOCIALS = [
  { name: 'Instagram', href: '#', icon: InstagramIcon },
  { name: 'TikTok', href: '#', icon: TikTokIcon },
];

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="flex flex-col items-center gap-8 text-center md:gap-12">
          <Link to="/" className="text-2xl font-semibold tracking-tight">
            GYM
          </Link>
          <p className="max-w-md text-sm text-neutral-400">
            Entraîne-toi dur. Sois stylé. Vêtements gym premium, livraison rapide, paiement à la livraison.
          </p>
          <div className="flex gap-6">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 transition-colors hover:text-white"
                aria-label={s.name}
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          <Link
            to="/products"
            className="inline-block border border-white px-8 py-3 text-sm font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-neutral-900"
          >
            Acheter
          </Link>
          <p className="text-xs text-neutral-500">© {new Date().getFullYear()} GYM. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948 2.697 6.262 6.973 8.927 11.975 8.927 4.99 0 9.278-2.665 11.948-8.927.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947C23.308 2.69 21.307.27 16.947.072 15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

function TikTokIcon({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}
