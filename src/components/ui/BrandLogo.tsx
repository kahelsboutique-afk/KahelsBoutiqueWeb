import Image from "next/image";
import { BOUTIQUE_MEDIA } from "@/data/media";

interface BrandLogoProps {
  tone?: "dark" | "light";
  eager?: boolean;
  className?: string;
}

export function BrandLogo({
  tone = "dark",
  eager = false,
  className = "h-12 w-auto",
}: BrandLogoProps) {
  const asset = tone === "light" ? BOUTIQUE_MEDIA.logoLight : BOUTIQUE_MEDIA.logoDark;

  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={761}
      height={465}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className={`object-contain select-none ${className}`}
    />
  );
}
