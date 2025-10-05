export default function StudioPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="text-2xl font-bold">Studio</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded p-4">
          <h2 className="font-semibold">Text</h2>
          <textarea className="w-full h-40 border rounded p-2" placeholder="Enter script..." />
          <div className="mt-3 flex gap-2 text-sm">
            <select className="border rounded px-2 py-1"><option>English (US)</option></select>
            <select className="border rounded px-2 py-1"><option>Voice A</option></select>
            <input className="border rounded px-2 py-1 w-24" placeholder="Speed 1.0" />
            <input className="border rounded px-2 py-1 w-24" placeholder="Pitch 0" />
          </div>
          <button className="mt-4 px-4 py-2 rounded bg-brand-600 text-white">Generate</button>
        </div>
        <div className="border rounded p-4">
          <h2 className="font-semibold">Timeline</h2>
          <div className="mt-2 h-40 border rounded bg-gray-50" />
          <div className="mt-3 flex gap-2">
            <button className="px-3 py-1 rounded border">Preview</button>
            <button className="px-3 py-1 rounded border">Export</button>
          </div>
        </div>
      </div>
    </section>
  );
}
