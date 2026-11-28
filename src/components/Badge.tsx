import type { ReactNode } from "react";

export default function Badge({
  children,
  tone = "match",
}: {
  children: ReactNode;
  tone?: "match" | "playing";
}) {
  return <span className={tone === "playing" ? "now-playing" : "match-label"}>{children}</span>;
}
