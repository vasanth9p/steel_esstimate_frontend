import { ShopConnectionView } from "@/components/shop-connection/ShopConnectionView";
import { HomeShell } from "@/components/layout/HomeShell";

export default function LibraryPage() {
  return (
    <HomeShell>
      <div className="embedded-panel">
        <ShopConnectionView />
      </div>
    </HomeShell>
  );
}
