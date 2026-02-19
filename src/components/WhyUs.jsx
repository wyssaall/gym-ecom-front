export default function WhyUs() {
  const items = [
    {
      title: 'Livraison rapide',
      description: 'On livre rapidement dans les 69 wilayas.',
      icon: TruckIcon,
    },
    {
      title: 'Paiement à la livraison',
      description: 'Payez à la réception. Sans stress, sans paiement en ligne.',
      icon: WalletIcon,
    },
    {
      title: 'Qualité premium',
      description: 'Tissus durables et coupes soignées. Pour l\'entraînement et le quotidien.',
      icon: StarIcon,
    },
  ];

  return (
    <section className="border-y border-neutral-200 bg-neutral-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="text-center text-2xl font-light tracking-tight text-neutral-900 md:text-3xl">
          Pourquoi nous choisir
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-center text-neutral-600">
          On rend simple le fait d’être bien équipé et de s’entraîner sérieusement.
        </p>
        <ul className="mt-12 grid gap-8 sm:grid-cols-3">
          {items.map((item) => (
            <li
              key={item.title}
              className="group flex flex-col items-center rounded-lg border border-neutral-200 bg-white p-8 text-center transition-shadow hover:shadow-lg"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 transition-colors group-hover:border-neutral-900 group-hover:text-neutral-900">
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-medium text-neutral-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TruckIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-1.607-.921-2.995-2.176-3.228A46.867 46.867 0 0 0 12 3c-2.291 0-4.526.53-6.764 1.528-.627 1.372-1.176 2.864-1.176 4.475v.958m15.75 0v.958c0 1.607-.921 2.995-2.176 3.228A46.867 46.867 0 0 1 12 21c-2.291 0-4.526-.53-6.764-1.528-.627-1.372-1.176-2.864-1.176-4.475v-.958m15.75 0h-2.25" />
    </svg>
  );
}

function WalletIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3" />
    </svg>
  );
}

function StarIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
    </svg>
  );
}
