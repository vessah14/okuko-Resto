"use client";
import { useState } from "react";
import Image, { type ImageProps } from "next/image";

type FallbackImageProps = Omit<ImageProps, "src"> & { src: string; fallback?: string };

/** Image remplacée par un message si elle ne charge pas. */
export default function FallbackImage({ fallback, alt, sizes = "(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw", ...props }: FallbackImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return fallback ? (
      <span className="media-fallback-inner">
        <span className="media-fallback-text">{fallback}</span>
      </span>
    ) : null;
  }
  return (
    <Image
      {...props}
      alt={alt}
      sizes={sizes}
      // L’erreur peut survenir avant l’hydratation : onError seul la manquerait.
      ref={(img) => { if (img?.complete && img.naturalWidth === 0) setFailed(true); }}
      onError={() => setFailed(true)}
    />
  );
}
