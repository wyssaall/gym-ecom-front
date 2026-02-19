import { Link } from 'react-router-dom';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80';

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-neutral-900 md:min-h-[85vh]">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50" />
      <div className="relative flex min-h-[70vh] flex-col justify-center px-4 py-20 md:min-h-[85vh] md:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="hero-title text-4xl font-light tracking-tight text-white md:text-5xl lg:text-6xl">
            Entraîne-toi dur.
            <br />
            <span className="font-semibold">Sois stylé.</span>
          </h1>
          <p className="hero-subtitle mt-4 max-w-xl text-lg tracking-wide text-white/90 md:text-xl">
            Vêtements gym premium. Livraison rapide dans les 69 wilayas.
          </p>
          <Link
            to="/products"
            className="hero-cta mt-8 inline-block border border-white px-8 py-3 text-sm font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-neutral-900"
          >
            Acheter
          </Link>
        </div>
      </div>
    </section>
  );
}
