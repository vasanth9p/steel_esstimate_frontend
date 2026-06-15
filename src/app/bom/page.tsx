"use client";

import { BomView } from "@/components/bom/BomView";
import { BomShell } from "@/components/layout/BomShell";

export default function BomPage() {
  return (
    <BomShell>
      <BomView />
    </BomShell>
  );
}
