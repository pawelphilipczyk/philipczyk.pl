// Geometria klawiszy PL/EN na izometrycznej siatce tła. Funkcja trafia do
// przeglądarki jako tekst (gridSource), więc nie może korzystać z importów
// ani funkcji zagnieżdżonych.

export type Vertex = { x: number; y: number };

/**
 * Punkt siatki, w którym stykają się klawisze PL (na lewo) i EN (na prawo),
 * możliwie najbliżej środka przełącznika, ale tak, żeby prawy róg EN nie
 * wyszedł poza prawą krawędź przełącznika.
 *
 * Wszystkie wartości w pikselach względem początku siatki; hw i hh to połowa
 * szerokości i połowa wysokości oczka w rzucie.
 */
export function snapKeys(tx: number, ty: number, maxRight: number, hw: number, hh: number): Vertex {
  var gx = Math.round((tx / hw + ty / hh) / 2);
  var gy = Math.round((ty / hh - tx / hw) / 2);
  var best: Vertex | null = null, bestD = Infinity;
  for (var dx = -3; dx <= 3; dx++) {
    for (var dy = -3; dy <= 3; dy++) {
      var vx = gx + dx, vy = gy + dy;
      var sx = (vx - vy) * hw, sy = (vx + vy) * hh;
      if (sx + 2 * hw > maxRight) continue;
      var d = (sx - tx) * (sx - tx) + (sy - ty) * (sy - ty);
      if (d < bestD) { bestD = d; best = { x: vx, y: vy }; }
    }
  }
  return best || { x: gx, y: gy };
}


// Monogram P P z pełnych oczek siatki. Kolumny biegną wzdłuż osi x, wiersze wzdłuż osi y;
// split: pierwsza kolumna drugiej litery.
export type Monogram = { rows: string[]; split: number };
export type MonogramBlock = { col: number; row: number; letter: number; order: number };

export const MONOGRAM: { wide: Monogram; narrow: Monogram } = {
  wide: {
    rows: [
      "####...####.",
      "#...#..#...#",
      "#...#..#...#",
      "####...####.",
      "#......#....",
      "#......#....",
      "#......#....",
    ],
    split: 7,
  },
  // Na telefonie litery 4 × 6 oczek, cały monogram mniej więcej na szerokość ekranu
  narrow: {
    rows: [
      "####.####",
      "#..#.#..#",
      "#..#.#..#",
      "####.####",
      "#....#...",
      "#....#...",
    ],
    split: 5,
  },
};

/** Klocki monogramu: pozycja w oczkach, litera (0 lub 1) i kolejność budowania od lewej krawędzi litery. */
export function monogramBlocks(m: Monogram): MonogramBlock[] {
  var out: MonogramBlock[] = [];
  for (var r = 0; r < m.rows.length; r++) {
    for (var c = 0; c < m.rows[r].length; c++) {
      if (m.rows[r].charAt(c) !== "#") continue;
      var letter = c < m.split ? 0 : 1;
      out.push({ col: c, row: r, letter: letter, order: (c - letter * m.split) + r * 0.35 });
    }
  }
  return out;
}

export const gridSource = [String(snapKeys), String(monogramBlocks), "var MONOGRAM = " + JSON.stringify(MONOGRAM) + ";"].join("\n");
