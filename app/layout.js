import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Toaster } from "react-hot-toast";
import AddProductModal from "@/components/AddProductModal";
import QuickViewModal from "@/components/QuickViewModal";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "BookVerse — Your Next Great Read",
  description: "A curated online bookstore built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fraunces.variable} ${inter.variable} antialiased bg-paper text-ink`}>
        <StoreProvider>
          {children}
          <AddProductModal />
          <QuickViewModal />
          <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        </StoreProvider>
      </body>
    </html>
  );
}