import type { FilmImage } from "@/content/filmImages";

export function FilmImageCredit({ image }: { image: FilmImage }) {
  return (
    <a className="relative underline decoration-bone/35 underline-offset-4 hover:text-bone" href={image.sourceUrl} target="_blank" rel="noreferrer">
      © {image.credit}
    </a>
  );
}
