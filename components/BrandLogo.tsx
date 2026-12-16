"use client";

import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  alt?: string;
  height?: number;
  priority?: boolean;
}

export default function BrandLogo({
  alt = "Truhired",
  height = 36,
  priority = false,
}: BrandLogoProps) {
  const sharedStyle: React.CSSProperties = {
    width: "auto",
    height: `${height}px`,
    objectFit: "contain",
  };

  return (
    <>
      <Image
        src="/truhired-logo-black.png"
        alt={alt}
        width={143}
        height={60}
        priority={priority}
        className="brand-logo-light"
        style={{ ...sharedStyle, display: "block" }}
      />
      <Image
        src="/truhired-logo-white.png"
        alt={alt}
        width={143}
        height={60}
        priority={priority}
        className="brand-logo-dark"
        style={{ ...sharedStyle, display: "none" }}
      />
    </>
  );
}
