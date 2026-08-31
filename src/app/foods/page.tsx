import Link from "next/link";
const foods = [
  {
    id: 1,
    name: "Burger",
    price: "$5.99",
    description: "Delicious beef burger with cheese and fresh vegetables.",
    image: "🍔",
  },
  {
    id: 2,
    name: "Pizza",
    price: "$8.99",
    description: "Hot pizza with cheese, tomato sauce and fresh toppings.",
    image: "🍕",
  },
  {
    id: 3,
    name: "Fried Chicken",
    price: "$6.99",
    description: "Crispy fried chicken served hot and delicious.",
    image: "🍗",
  },
  {
    id: 4,
    name: "Noodles",
    price: "$4.99",
    description: "Tasty noodles with vegetables and special sauce.",
    image: "🍜",
  },
  {
    id: 5,
    name: "Sushi",
    price: "$9.99",
    description: "Fresh and delicious Japanese sushi.",
    image: "🍣",
  },
  {
    id: 6,
    name: "Ice Cream",
    price: "$3.99",
    description: "Sweet and creamy ice cream with different flavors.",
    image: "🍦",
  },
];
export default function FoodsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      {" "}
      {/* Header */}{" "}
      <div className="mb-10 text-center">
        {" "}
        <h1 className="text-4xl font-bold text-gray-800"> Our Foods </h1>
        <p className="mt-3 text-gray-500">Choose your favorite food</p>
      </div>
      {/* Food Cards */}
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {foods.map((food) => (
          <div
            key={food.id}
            className="rounded-xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="mb-4 text-center text-7xl">{food.image}</div>

            <h2 className="text-2xl font-bold text-gray-800">{food.name}</h2>

            <p className="my-3 text-gray-500">{food.description}</p>

            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-orange-600">
                {food.price}
              </span>

              <Link
                href={`/foods/${food.id}`}
                className="rounded-lg bg-orange-500 px-4 py-2 text-white hover:bg-orange-600"
              >
                View Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
