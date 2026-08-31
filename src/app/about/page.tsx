import Link from "next/link";
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-orange-50">
      {" "}
      {/* Navbar */}{" "}
      <nav className="flex items-center justify-between bg-white px-8 py-5 shadow">
        {" "}
        <h1 className="text-2xl font-bold text-orange-600"> Food House </h1>
        <div className="flex gap-6">
          <Link href="/" className="hover:text-orange-600">
            Home
          </Link>

          <Link href="/foods" className="hover:text-orange-600">
            Foods
          </Link>

          <Link href="/about" className="text-orange-600">
            About Us
          </Link>
        </div>
      </nav>
      {/* About */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h1 className="mb-6 text-4xl font-bold text-gray-800">About Us</h1>

        <p className="mb-6 text-lg leading-8 text-gray-600">
          Food House is a simple food website where users can discover delicious
          and tasty foods.
        </p>

        <p className="text-lg leading-8 text-gray-600">
          Our goal is to provide users with an easy and enjoyable way to explore
          different foods and view food details.
        </p>
      </section>
    </main>
  );
}
