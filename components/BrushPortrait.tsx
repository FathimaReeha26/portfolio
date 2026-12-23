import Image from "next/image";

interface BrushPortraitProps {
  photo: { src: string; width: number; height: number };
  alt: string;
  className?: string;
}

/* Cut-out portrait in a brushed red disc. The disc is decoration; the
   photo carries the alt. Her figure is clipped by the disc's lower half
   only, so her head stays clear of the rim. */
export function BrushPortrait({ photo, alt, className = "" }: BrushPortraitProps) {
  return (
    <div className={`relative aspect-square w-full ${className}`}>
      <Image src="/art/brush-disc.svg" width={500} height={500} alt="" className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-[10.8%] overflow-hidden rounded-full">
        <Image
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={alt}
          className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-night/80 to-transparent" />
      </div>
    </div>
  );
}
