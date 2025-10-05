export default function AdminPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-2xl font-bold">Admin Console</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border rounded p-4"><div className="text-sm text-gray-600">Users</div><div className="text-2xl font-semibold">0</div></div>
        <div className="border rounded p-4"><div className="text-sm text-gray-600">Usage (24h)</div><div className="text-2xl font-semibold">0</div></div>
        <div className="border rounded p-4"><div className="text-sm text-gray-600">Errors (24h)</div><div className="text-2xl font-semibold">0</div></div>
      </div>
    </section>
  );
}
