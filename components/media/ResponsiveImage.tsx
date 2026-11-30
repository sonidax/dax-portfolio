import Image from "next/image";

export interface ResponsiveImageProps {
  src: string;
  alt: string; // Required by rules
  width?: number;
  height?: number;
  aspectRatio?: string;
  blurDataURL?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function ResponsiveImage({
  src,
  alt,
  width = 1280,
  height = 720,
  aspectRatio,
  blurDataURL,
  className = "",
  sizes = "(min-width: 1440px) 1280px, (min-width: 1024px) 80vw, 100vw",
  priority = false,
}: ResponsiveImageProps) {
  const containerClasses = aspectRatio
    ? `relative w-full ${aspectRatio} overflow-hidden ${className}`
    : `relative w-full ${className}`;

  return (
    <div className={containerClasses.trim()}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        placeholder={blurDataURL ? "blur" : "empty"}
        blurDataURL={blurDataURL}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
