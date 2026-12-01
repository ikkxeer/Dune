import { fallbackSrc, getCommons, getFilmImage, getStill, srcSet } from "@/lib/assets";

interface PhotoProps {
  /** Commons asset id or `still:<id>`. */
  id: string;
  alt: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Overrides the focal point (0..1). */
  focal?: [number, number];
  maxFallback?: number;
}

/** Responsive AVIF/WebP picture with focal-point cropping. Renders nothing if the asset is unknown. */
export function Photo({ id, alt, sizes = "100vw", className, imgClassName, priority, focal, maxFallback = 960 }: PhotoProps) {
  const isStill = id.startsWith("still:");
  const asset = isStill ? getStill(id.slice(6)) : getFilmImage(id) ?? getCommons(id);
  if (!asset) return null;
  const f: [number, number] = focal ?? (asset as { focal?: [number, number] }).focal ?? [0.5, 0.5];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet(asset.base, asset.widths, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(asset.base, asset.widths, "webp")} sizes={sizes} />
      <img
        src={fallbackSrc(asset.base, asset.widths, maxFallback)}
        alt={alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        draggable={false}
        className={imgClassName ?? "h-full w-full object-cover"}
        style={{ objectPosition: `${f[0] * 100}% ${f[1] * 100}%` }}
      />
    </picture>
  );
}
