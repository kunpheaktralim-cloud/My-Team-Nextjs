import Link from "next/link";
export default function Home() {
   return ( <main className="min-h-screen bg-orange-50">
     {/* Navbar */} 
     <nav className="flex items-center justify-between bg-white px-8 py-5 shadow">
       <h1 className="text-2xl font-bold text-orange-600">
         Food House
          </h1>
    <div className="flex gap-6">
      <Link href="/" className="hover:text-orange-600">
        Home
      </Link>

      <Link href="/foods" className="hover:text-orange-600">
        Foods
      </Link>

      <Link href="/about" className="hover:text-orange-600">
        About Us
      </Link>
    </div>
  </nav>

  {/* Hero */}
  <section className="flex min-h-[80vh] items-center justify-center px-6">
    <div className="text-center">
      <p className="mb-3 text-lg font-semibold text-orange-500">
        Welcome to Food House
      </p>

      <h2 className="mb-6 text-5xl font-bold text-gray-800">
        Delicious Food
        <br />
        For Everyone
      </h2>

      <p className="mx-auto mb-8 max-w-xl text-gray-600">
        Discover delicious foods, tasty meals, and amazing dishes
        made with love.
      </p>

      <Link
        href="/foods"
        className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
      >
        Explore Foods
      </Link>
    </div>
  </section>
</main>
); }