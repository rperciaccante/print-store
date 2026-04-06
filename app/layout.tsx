import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Print Store",
  description: "Print-on-demand and inventory management web store",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <header className="border-b border-gray-200 px-6 py-4">
          <nav className="mx-auto max-w-7xl flex items-center justify-between">
            <span className="text-xl font-bold">Print Store</span>
            <div className="flex gap-6 text-sm text-gray-600">
              <Link href="/" className="hover:text-gray-900">Home</Link>
              <Link href="/products" className="hover:text-gray-900">Products</Link>
              <Link href="/cart" className="hover:text-gray-900">Cart</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-7xl px-6 py-8">
          {children}
        </main>
        <footer className="border-t border-gray-200 px-6 py-4 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Print Store. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
