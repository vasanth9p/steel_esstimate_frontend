import type { Metadata } from "next";
import { BRAND_NAME } from "@/lib/brand";
import "./configure.css";

export const metadata: Metadata = {
  title: `Configuration Pipeline | ${BRAND_NAME}`,
};
export default function ConfigureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="configure-route-root">{children}</div>;
}
