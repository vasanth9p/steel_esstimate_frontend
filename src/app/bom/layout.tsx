import type { Metadata } from "next";
import { BRAND_NAME } from "@/lib/brand";
import "./bom.css";

export const metadata: Metadata = {
  title: `Bill of Materials | ${BRAND_NAME}`,
};
export default function BomLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="bom-route-root">{children}</div>;
}
