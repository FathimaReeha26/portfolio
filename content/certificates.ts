/* Certificates shown on the home page. The section stays hidden while
   this list is empty. Put each scan in public/photos and add an entry:
   { title: "[Certificate title]", src: "/photos/[file].webp", width: 0, height: 0 }
   Only real certificates. */

export interface Certificate {
  title: string;
  src: string;
  width: number;
  height: number;
}

export const certificates: Certificate[] = [];
