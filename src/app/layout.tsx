import type { ReactNode } from "react";

// La balise <html> est rendue par app/[locale]/layout.tsx (langue + sens de lecture).
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
