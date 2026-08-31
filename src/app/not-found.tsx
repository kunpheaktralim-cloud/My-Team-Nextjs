import Link from "next/link";
export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-orange-50 px-6">
      {" "}
      <div className="text-center">
        {" "}
        <div className="mb-4 text-8xl"> 😢 </div>
        <h1 className="text-6xl font-bold text-gray-800">404</h1>
        <h2 className="mt-4 text-2xl font-semibold">Food Not Found</h2>
        <p className="mt-3 mb-8 text-gray-500">
          Sorry, the food you are looking for does not exist.
        </p>
        <Link
          href="/foods"
          className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
        >
          Back to Foods
        </Link>
      </div>
    </main>
  );
}
