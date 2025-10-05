export default function HomePage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
        Ultra-realistic voices. Studio + API.
      </h1>
      <p className="mt-6 text-lg text-gray-600 max-w-2xl">
        Create, clone, and dub voices across 32+ languages. Studio for creators; API for scale.
      </p>
      <div className="mt-8 flex gap-4">
        <a href="/signin" className="px-5 py-3 rounded bg-brand-600 text-white">Start free</a>
        <a href="/pricing" className="px-5 py-3 rounded border">See pricing</a>
      </div>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-lg border">
          <h3 className="font-semibold">Studio</h3>
          <p className="text-sm text-gray-600 mt-2">Multi-track editor, cloning wizard, batch export.</p>
        </div>
        <div className="p-6 rounded-lg border">
          <h3 className="font-semibold">API & SDKs</h3>
          <p className="text-sm text-gray-600 mt-2">Programmatic TTS, STT, dubbing, webhooks.</p>
        </div>
        <div className="p-6 rounded-lg border">
          <h3 className="font-semibold">Security & Compliance</h3>
          <p className="text-sm text-gray-600 mt-2">SSO/SCIM, audit logs, DPA, HIPAA BAA option.</p>
        </div>
      </div>
    </section>
  );
}
