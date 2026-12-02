// Czas animacji liter P P w tle strony głównej.
//
// Funkcje są czyste i trafiają do przeglądarki jako tekst (timingSource),
// więc nie mogą korzystać z importów ani funkcji zagnieżdżonych: wszystko,
// czego potrzebują, dostają w parametrach albo wywołują z tego pliku po nazwie.

export const TIMING = {
  JITTER: 0.6, // największe dodatkowe opóźnienie klocka (s)
  SLOW: 1.6, // najwolniejszy klocek: tyle razy dłużej niż bazowo
  MAX_ORDER: 4 + 6 * 0.35, // ostatni klocek litery w kolejności budowania
};

export type Timing = typeof TIMING;

/** Jeden cykl litery: wyrastanie, postój, opadanie, przerwa (w sekundach). */
export type Cycle = {
  id: number;
  start: number;
  step: number;
  rise: number;
  hold: number;
  fall: number;
  rest: number;
  lift: number;
  fallAt: number;
  end: number;
};

/** Losowe tempo jednego klocka w danym cyklu jego litery. */
export type BlockTiming = {
  up: number;
  down: number;
  wait: number;
  waitDown: number;
  lift: number;
};

export function ease(k: number): number {
  k = k < 0 ? 0 : k > 1 ? 1 : k;
  return k * k * (3 - 2 * k);
}

export function createCycle(id: number, start: number, rand: () => number, T: Timing): Cycle {
  var step = 0.08 + rand() * 0.08;
  var rise = 1.4 + rand() * 1.2;
  var hold = 3 + rand() * 5;
  var fall = 1.4 + rand() * 1.2;
  var rest = 2 + rand() * 4;
  var lift = 0.65 + rand() * 0.35;
  // Postój zaczyna się dopiero, gdy wyrośnie nawet najpóźniejszy i najwolniejszy klocek
  var fallAt = T.MAX_ORDER * step + T.JITTER + rise * T.SLOW + hold;
  var end = fallAt + T.MAX_ORDER * step + T.JITTER + fall * T.SLOW + rest;
  return { id: id, start: start, step: step, rise: rise, hold: hold, fall: fall, rest: rest, lift: lift, fallAt: fallAt, end: end };
}

export function rollBlock(rand: () => number, T: Timing): BlockTiming {
  return {
    up: 0.6 + rand() * (T.SLOW - 0.6),
    down: 0.6 + rand() * (T.SLOW - 0.6),
    wait: rand() * T.JITTER,
    waitDown: rand() * T.JITTER,
    lift: 0.8 + rand() * 0.2,
  };
}

/** 0..1: jak bardzo klocek o danej kolejności jest wyrośnięty w chwili `age` (s). */
export function blockGrow(c: Cycle, k: BlockTiming & { order: number }, age: number): number {
  var tc = age - c.start;
  var d = k.order * c.step;
  var up = ease((tc - d - k.wait) / (c.rise * k.up));
  var down = 1 - ease((tc - c.fallAt - d - k.waitDown) / (c.fall * k.down));
  return Math.min(up, down) * c.lift * k.lift;
}

/** Te same funkcje i stałe jako kod do wstawienia w <script> strony. */
export const timingSource = [ease, createCycle, rollBlock, blockGrow]
  .map(String)
  .concat("var TIMING = " + JSON.stringify(TIMING) + ";")
  .join("\n");
