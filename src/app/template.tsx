import type { ReactNode } from "react";

/**
 * Remounts on every route change, playing a short enter animation for the
 * page content only (the shared Navbar and Footer live in the root layout).
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter flex flex-1 flex-col">{children}</div>;
}
