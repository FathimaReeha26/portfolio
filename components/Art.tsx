import { ArtImage } from "./ArtImage";

interface ArtProps {
  name: string;
  width: number;
  height: number;
  /* Empty for decoration; the avatars describe themselves. */
  alt?: string;
  className?: string;
}

/* Artwork from public/art. Each piece has a moving file and a still one;
   CSS shows the still when motion is reduced or paused. */
export function Art({ name, width, height, alt = "", className = "" }: ArtProps) {
  return (
    <>
      <ArtImage src={`/art/${name}.svg`} width={width} height={height} alt={alt} className={`art-live ${className}`} />
      <ArtImage src={`/art/${name}-still.svg`} width={width} height={height} alt={alt} className={`art-still ${className}`} />
    </>
  );
}
