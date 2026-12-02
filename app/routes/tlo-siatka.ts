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

export const gridSource = String(snapKeys);
