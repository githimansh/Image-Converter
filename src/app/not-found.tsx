import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-violet-700">Error 404</p>
      <h1 className="mt-3 text-4xl font-black text-slate-950">Page not found</h1>
      <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">The page may have moved or the address may be incorrect. Explore our image tools to find what you need.</p>
      <Link href="/image-tools" className="mt-6 rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white hover:bg-violet-800">Explore image tools</Link>
      <Link href="/" className="mt-4 text-sm font-semibold text-violet-700 hover:underline">Back to homepage</Link>
    </main>
  );
}
