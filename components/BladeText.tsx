/* Blade lettering: tall squared capitals with slanted, knife-cut ends,
   drawn for this site as vector shapes (no font file). Each glyph is
   100 units tall. Decorative by default: the caller provides the real
   text to assistive tech. */

const GLYPHS: Record<string, { w: number; d: string }> = {
  A: { w: 48, d: "M0 100V18Q0 0 16 0H32Q48 0 48 18V100L35 88V18Q35 11 30 11H18Q13 11 13 18V88ZM13 53H35V64H13Z" },
  B: { w: 48, d: "M0 10L10 0H32Q46 0 46 16V38Q46 47 39 50Q48 53 48 63V84Q48 100 32 100H0ZM13 11V45H28Q33 45 33 40V17Q33 11 28 11ZM13 56V89H30Q35 89 35 83V62Q35 56 30 56Z" },
  C: { w: 48, d: "M48 0L38 11H20Q13 11 13 18V82Q13 89 20 89H48L38 100H16Q0 100 0 82V18Q0 0 16 0Z" },
  D: { w: 48, d: "M0 10L10 0H32Q48 0 48 18V82Q48 100 32 100H0ZM13 11V89H29Q35 89 35 82V18Q35 11 29 11Z" },
  E: { w: 46, d: "M0 10L10 0H46L36 11H13V45H41L32 56H13V89H46L36 100H0Z" },
  F: { w: 46, d: "M0 10L10 0H46L36 11H13V45H41L32 56H13V88L0 100Z" },
  G: { w: 48, d: "M48 0L38 11H20Q13 11 13 18V82Q13 89 20 89H29Q35 89 35 82V58H22L32 47H48V82Q48 100 32 100H16Q0 100 0 82V18Q0 0 16 0Z" },
  H: { w: 48, d: "M0 12L13 0V45H35V12L48 0V88L35 100V56H13V88L0 100Z" },
  I: { w: 13, d: "M0 12L13 0V88L0 100Z" },
  J: { w: 44, d: "M31 12L44 0V82Q44 100 28 100H0L10 89H25Q31 89 31 82Z" },
  K: { w: 50, d: "M0 12L13 0V43L36 0H50L25 47L50 100H36L13 54V88L0 100Z" },
  L: { w: 44, d: "M0 12L13 0V89H44L33 100H0Z" },
  M: { w: 66, d: "M0 14L13 0L33 44L53 0L66 14V88L53 100V30L33 70L13 30V88L0 100Z" },
  N: { w: 50, d: "M0 14L13 0L37 62V12L50 0V88L37 100L13 38V88L0 100Z" },
  O: { w: 48, d: "M16 0H32Q48 0 48 18V82Q48 100 32 100H16Q0 100 0 82V18Q0 0 16 0ZM19 11Q13 11 13 18V82Q13 89 19 89H29Q35 89 35 82V18Q35 11 29 11Z" },
  P: { w: 48, d: "M0 10L10 0H32Q48 0 48 18V40Q48 58 32 58H13V88L0 100ZM13 11V47H29Q35 47 35 40V18Q35 11 29 11Z" },
  Q: { w: 50, d: "M16 0H32Q48 0 48 18V82L52 100H16Q0 100 0 82V18Q0 0 16 0ZM19 11Q13 11 13 18V82Q13 89 19 89H29Q35 89 35 82V18Q35 11 29 11Z" },
  R: { w: 52, d: "M0 10L10 0H32Q48 0 48 18V40Q48 54 38 57L52 100L38 92L27 58H13V88L0 100ZM13 11V47H29Q35 47 35 40V18Q35 11 29 11Z" },
  S: { w: 48, d: "M48 0L38 11H18Q13 11 13 17V39Q13 45 18 45H32Q48 45 48 62V82Q48 100 32 100H0L10 89H30Q35 89 35 83V62Q35 56 30 56H16Q0 56 0 39V18Q0 0 16 0Z" },
  T: { w: 54, d: "M0 11L10 0H54L44 11H33V88L20 100V11Z" },
  U: { w: 48, d: "M0 12L13 0V82Q13 89 19 89H29Q35 89 35 82V12L48 0V82Q48 100 32 100H16Q0 100 0 82Z" },
  V: { w: 50, d: "M0 0H14L25 68L36 0H50L31 100H19Z" },
  W: { w: 70, d: "M0 0H13L22 62L30 20H40L48 62L57 0H70L54 100H43L35 52L27 100H16Z" },
  X: { w: 50, d: "M0 0H14L25 36L36 0H50L33 50L50 100H36L25 64L14 100H0L17 50Z" },
  Y: { w: 50, d: "M0 0H14L25 38L36 0H50L31.500 56V88L18.500 100V56Z" },
  Z: { w: 48, d: "M10 0H48V11L15 89H48L38 100H0V89L33 11H0Z" },
};

/* One letter, sized by the font size around it. */
export function BladeGlyph({ letter, className = "" }: { letter: string; className?: string }) {
  const glyph = GLYPHS[letter.toUpperCase()];
  if (!glyph) return null;
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${glyph.w} 100`}
      className={`block h-[1em] w-auto ${className}`}
      fill="currentColor"
      fillRule="evenodd"
    >
      <path d={glyph.d} />
    </svg>
  );
}

/* A line of blade letters as a single graphic that scales to its box.
   `gap` is letter spacing in glyph units. */
export function BladeText({
  text,
  gap = 9,
  className = "",
}: {
  text: string;
  gap?: number;
  className?: string;
}) {
  let x = 0;
  const letters = Array.from(text.toUpperCase()).flatMap((char, index) => {
    if (char === " ") {
      x += 24;
      return [];
    }
    const glyph = GLYPHS[char];
    if (!glyph) return [];
    const at = x;
    x += glyph.w + gap;
    return [<path key={index} d={glyph.d} transform={`translate(${at} 0)`} />];
  });
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${Math.max(1, x - gap)} 100`}
      className={`block ${className}`}
      fill="currentColor"
      fillRule="evenodd"
    >
      {letters}
    </svg>
  );
}
