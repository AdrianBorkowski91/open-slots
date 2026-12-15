import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-violet-50">
      <main className="mx-auto max-w-[1200px] min-h-dvh sm:bg-[url('/auth-background.webp')] bg-cover bg-center bg-no-repeat flex sm:items-center justify-center">
        {children}
      </main>
    </div>
  );
}
