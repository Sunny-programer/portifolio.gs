import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <header className="flex items-center justify-between max-w-5xl mx-auto">
        <h1 className="text-2xl font-semibold">Local Food Marketplace</h1>
        <nav className="flex gap-4 text-sm">
          <Link href="/register" className="underline">Register</Link>
          <Link href="/login" className="underline">Login</Link>
        </nav>
      </header>
      <main className="max-w-5xl mx-auto mt-12">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-xl font-medium mb-3">Buy fresh, local produce</h2>
            <p className="text-gray-600 mb-6">
              Connect directly with nearby farmers. Browse seasonal items, chat, and place orders for pickup or delivery.
            </p>
            <div className="flex gap-4">
              <Link href="/register" className="bg-black text-white px-4 py-2 rounded">Get started</Link>
              <Link href="/login" className="border px-4 py-2 rounded">I have an account</Link>
            </div>
          </div>
          <div className="border rounded p-4">
            <h3 className="font-medium mb-2">Coming next</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Farmer profiles with product catalogs</li>
              <li>Search and discovery with map</li>
              <li>Messaging and ordering</li>
              <li>Reviews and inventory management</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
