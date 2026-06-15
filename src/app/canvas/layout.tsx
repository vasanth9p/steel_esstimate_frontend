import type { Metadata } from "next";
import { BRAND_NAME } from "@/lib/brand";
import "./canvas.css";

export const metadata: Metadata = {
  title: `Blueprint Canvas | ${BRAND_NAME}`,
};
export default function CanvasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="canvas-route-root">{children}</div>;
}
