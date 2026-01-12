import Logo from "@/components/icons/Logo";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="mb-8">
        <Logo className="h-12 w-auto" />
      </div>
      <div className="w-full max-w-md">
        {children}
      </div>
    </div>
  );
}
