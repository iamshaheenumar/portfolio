const glyphs: Record<string, string[]> = {
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  N: ["10001", "11001", "11101", "10111", "10011", "10001", "10001"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  M: ["10001", "11011", "11111", "10101", "10001", "10001", "10001"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
};

const CELL = 10;
const SHADOW = 5;

type Word = { text: string; col: number; row: number };

/** One path of square pixels for a letter, offset and sized for face or shadow. */
function pixels(char: string, col: number, row: number, offset: number, size: number) {
  return glyphs[char]
    .flatMap((line, y) =>
      Array.from(line).map((on, x) =>
        on === "1" ? `M${(col + x) * CELL + offset} ${(row + y) * CELL + offset}h${size}v${size}h-${size}z` : "",
      ),
    )
    .join("");
}

function Lettering({ className, viewBox, words }: { className: string; viewBox: string; words: Word[] }) {
  const letters = words.flatMap((w) => Array.from(w.text).map((char, i) => ({ char, col: w.col + i * 6, row: w.row })));
  return (
    <svg className={`px ${className}`} viewBox={viewBox} role="img" aria-label="Shaheen Umar">
      {letters.map((l) => (
        <path key={`s${l.col}-${l.row}`} d={pixels(l.char, l.col, l.row, SHADOW, CELL)} fill="var(--hot2)" />
      ))}
      {letters.map((l) => (
        <path
          key={`f${l.col}-${l.row}`}
          className="f"
          style={{ animationDelay: `${l.col * CELL}ms` }}
          d={pixels(l.char, l.col, l.row, 0, 9.4)}
          fill="var(--hot)"
        />
      ))}
    </svg>
  );
}

/** The name on one line for wide screens and on two for phones. CSS shows one of them. */
export default function PixelName() {
  return (
    <>
      <Lettering
        className="one"
        viewBox="0 0 715 76"
        words={[
          { text: "SHAHEEN", col: 0, row: 0 },
          { text: "UMAR", col: 48, row: 0 },
        ]}
      />
      <Lettering
        className="two"
        viewBox="0 0 416 166"
        words={[
          { text: "SHAHEEN", col: 0, row: 0 },
          { text: "UMAR", col: 0, row: 9 },
        ]}
      />
    </>
  );
}
