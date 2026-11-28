import type { ReactNode } from "react";
import UserMenu from "./UserMenu";

export default function Header({ children }: { children: ReactNode }) {
  return (
    <header className="mb-6 flex items-center justify-between gap-4">
      {children}
      <UserMenu />
    </header>
  );
}
