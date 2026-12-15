import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OpenSlots",
  description:
    "Odkrywaj wydarzenia, organizuj je i zapisuj się na nie – wszystko w jednym miejscu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={inter.className}>
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster
          toastOptions={{
            classNames: {
              description: "text-muted-foreground!",
            },
          }}
        />
      </body>
    </html>
  );
}
