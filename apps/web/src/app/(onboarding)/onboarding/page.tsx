export default function OnboardingPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-2xl font-bold">Get started</h1>
      <ol className="mt-6 space-y-3 list-decimal ml-5 text-sm text-gray-700">
        <li>Choose a plan or start free</li>
        <li>Generate a demo voice</li>
        <li>Connect billing (Stripe)</li>
        <li>Explore Studio and API keys</li>
      </ol>
      <div className="mt-6 flex gap-3">
        <a href="/studio" className="px-4 py-2 rounded bg-brand-600 text-white">Open Studio</a>
        <a href="/developers" className="px-4 py-2 rounded border">View API</a>
      </div>
    </section>
  );
}
