import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OpenSlots",
  description: "Discover, organize, and register for events in one place.",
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
