export default function PricingPage() {
  const tiers = [
    { name: 'Free', price: '$0', credits: '10k/mo', features: ['TTS', 'STT', 'Studio (limited)'] },
    { name: 'Starter', price: '$5', credits: '30k/mo', features: ['Instant cloning', 'Dubbing Studio'] },
    { name: 'Creator', price: '$11', credits: '100k/mo', features: ['Pro cloning', '192 kbps audio'] },
    { name: 'Pro', price: '$99', credits: '500k/mo', features: ['44.1kHz PCM', 'Priority support'] },
    { name: 'Scale', price: '$330', credits: '2M/mo', features: ['3 seats', 'Admin controls'] },
    { name: 'Business', price: '$1320', credits: '11M/mo', features: ['Low-latency pricing', '3 pro clones'] },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="text-3xl font-bold">Pricing</h1>
      <p className="text-gray-600 mt-2">Simple tiers for creators, teams, and enterprises.</p>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {tiers.map((t) => (
          <div key={t.name} className="border rounded-lg p-6">
            <div className="flex items-baseline gap-2">
              <h3 className="font-semibold text-lg">{t.name}</h3>
              <span className="text-sm text-gray-500">{t.credits}</span>
            </div>
            <div className="text-3xl font-bold mt-2">{t.price}<span className="text-base font-normal">/mo</span></div>
            <ul className="mt-4 space-y-1 text-sm text-gray-600">
              {t.features.map((f) => (<li key={f}>• {f}</li>))}
            </ul>
            <a href="/signin" className="mt-6 inline-block px-4 py-2 rounded bg-brand-600 text-white">Get started</a>
          </div>
        ))}
      </div>
      <div className="mt-12 text-sm text-gray-600">Enterprise: custom credits, seats, SSO, SLAs.</div>
    </section>
  );
}
