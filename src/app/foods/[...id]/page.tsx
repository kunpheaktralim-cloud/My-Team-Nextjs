import Link from "next/link";
import { notFound } from "next/navigation";
const foods = [
  {
    id: 1,
    name: "Burger",
    price: "$5.99",
    description:
      "Delicious beef burger with cheese, lettuce, tomato and special sauce.",
    image: "🍔",
  },
  {
    id: 2,
    name: "Pizza",
    price: "$8.99",
    description:
      "Hot and delicious pizza with mozzarella cheese and fresh toppings.",
    image: "🍕",
  },
  {
    id: 3,
    name: "Fried Chicken",
    price: "$6.99",
    description: "Crispy fried chicken prepared with our special seasoning.",
    image: "🍗",
  },
  {
    id: 4,
    name: "Noodles",
    price: "$4.99",
    description: "Tasty noodles with fresh vegetables and special sauce.",
    image: "🍜",
  },
  {
    id: 5,
    name: "Sushi",
    price: "$9.99",
    description: "Fresh Japanese sushi prepared with quality ingredients.",
    image: "🍣",
  },
  {
    id: 6,
    name: "Ice Cream",
    price: "$3.99",
    description: "Sweet and creamy ice cream available in different flavors.",
    image: "🍦",
  },
];
export default async function FoodDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const food = foods.find((item) => item.id === Number(id));
  if (!food) {
    notFound();
  }
  return (
    <main className="flex min-h-screen items-center justify-center bg-orange-50 px-6">
      {" "}
      <div className="w-full max-w-2xl rounded-2xl bg-white p-8 text-center shadow-lg">
        {" "}
        {/* Food Image */} <div className="mb-6 text-9xl"> {food.image} </div>
        {/* Name */}
        <h1 className="text-4xl font-bold text-gray-800">{food.name}</h1>
        {/* Price */}
        <p className="my-4 text-3xl font-bold text-orange-600">{food.price}</p>
        {/* Description */}
        <p className="mb-8 text-lg text-gray-600">{food.description}</p>
        <Link
          href="/foods"
          className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
        >
          ← Back to Foods
        </Link>
      </div>
    </main>
  );
}
