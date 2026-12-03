import Image from "next/image";
import { siteContent } from "@/content/site";

interface BrandLogoProps {
  className?: string;
  priority?: boolean;
  size?: "sm" | "md" | "lg";
}

/**
 * Dual-theme PAC logo controlled via [data-theme] CSS rules so switching
 * themes or initial pre-paint load never causes a logo mismatch flash.
 */
export function BrandLogo({
  className = "",
  priority = false,
  size = "md",
}: BrandLogoProps) {
  const heightClass =
    size === "sm"
      ? "h-9 sm:h-10"
      : size === "lg"
        ? "h-16 sm:h-20"
        : "h-11 sm:h-12";

  return (
    <span className={`relative inline-flex items-center select-none ${className}`}>
      <Image
        src={siteContent.brand.logos.dark}
        alt={`${siteContent.brand.name} (${siteContent.brand.shortName})`}
        width={472}
        height={278}
        priority={priority}
        className={`w-auto object-contain dark-logo-img ${heightClass}`}
      />
      <Image
        src={siteContent.brand.logos.light}
        alt={`${siteContent.brand.name} (${siteContent.brand.shortName})`}
        width={480}
        height={288}
        priority={priority}
        className={`w-auto object-contain light-logo-img ${heightClass}`}
      />
    </span>
  );
}
