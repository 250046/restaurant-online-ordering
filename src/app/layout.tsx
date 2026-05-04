import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Saffron Bistro — Online Ordering",
  description: "Order from our seasonal Mediterranean menu for delivery or pickup.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-stone-50 text-stone-900 antialiased">
        <CartProvider>
          <Header />
          <main>{children}</main>
          <footer className="border-t border-stone-200 mt-16 py-8 text-center text-sm text-stone-500">
            Saffron Bistro · 24 Spice Lane · Open daily 11am–11pm
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
