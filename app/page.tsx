import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
        Welcome to Print Store
      </h1>
      <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl">
        Your one-stop shop for custom print-on-demand products. Browse our catalog,
        customize your order, and we&apos;ll handle the rest.
      </p>
      <div className="mt-10 flex gap-4">
        <Link
          href="/products"
          className="rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Browse Products
        </Link>
        <Link
          href="/about"
          className="rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
        >
          Learn More
        </Link>
      </div>
    </div>
  );
}
