export default function SignInPage() {
  return (
    <section className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-2xl font-bold">Sign in</h1>
      <form className="mt-6 space-y-4">
        <input className="w-full border rounded px-3 py-2" placeholder="Email" type="email" />
        <input className="w-full border rounded px-3 py-2" placeholder="Password" type="password" />
        <button className="w-full px-4 py-2 rounded bg-brand-600 text-white">Continue</button>
        <div className="text-sm text-gray-600 text-center">or</div>
        <div className="grid grid-cols-3 gap-2">
          <button type="button" className="border rounded px-3 py-2">Google</button>
          <button type="button" className="border rounded px-3 py-2">GitHub</button>
          <button type="button" className="border rounded px-3 py-2">Apple</button>
        </div>
      </form>
    </section>
  );
}
