import type { ReactNode } from "react";

export function Callout({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "attention";
  title: string;
  children: ReactNode;
}) {
  const cls = tone === "attention" ? "border-ocre bg-ocre-50" : "border-lagon bg-lagon-50";
  return (
    <aside className={`border-s-4 ${cls} rounded-e-md px-5 py-4`} role="note">
      <p className="font-semibold">{title}</p>
      <div className="mt-1 text-[0.97rem]">{children}</div>
    </aside>
  );
}
