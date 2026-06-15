import Link from "next/link";
import { BRAND_NAME_UPPER, BRAND_TAGLINE } from "@/lib/brand";

export function GenieLogo() {
  return (
    <Link href="/" className="genie-topbar__brand" aria-label={`${BRAND_NAME_UPPER} home`}>
      <div className="genie-logo-icon" aria-hidden>
        ✦
      </div>
      <div className="genie-logo-text">
        <strong>{BRAND_NAME_UPPER}</strong>
        <span>{BRAND_TAGLINE.toUpperCase()}</span>
      </div>
    </Link>
  );
}
