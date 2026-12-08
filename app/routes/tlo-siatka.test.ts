import { describe, test } from "vitest";
import { assert } from "../../test-utils/assert.js";
import { MONOGRAM, gridSource, monogramBlocks, snapKeys } from "./tlo-siatka.js";

// Ten sam rzut co na stronie: oczko 52 px, patrzymy odrobinę z góry
const TW = 52;
const TH = Math.round(TW * 0.62);
const hw = TW / 2, hh = TH / 2;

// Przełącznik języka tak jak w CSS: prawy margines clamp(20px, 6vw, 72px), ok. 90 px szerokości
function navFor(width: number) {
  const pad = Math.max(20, Math.min(width * 0.06, 72));
  const right = width - pad;
  return { right, center: right - 45 };
}

describe("PL/EN keys on the grid", () => {
  test("the EN key never sticks out past the switch on any phone or desktop width", () => {
    const outside = [];
    for (let width = 300; width <= 1600; width += 1) {
      const nav = navFor(width);
      const cx = width / 2;
      const v = snapKeys(nav.center - cx, -120, nav.right - cx, hw, hh);
      const enRight = cx + (v.x - v.y) * hw + TW;
      if (enRight > nav.right + 0.001) outside.push(width);
    }

    assert({
      given: "screen widths from 300 to 1600 px",
      should: "keep the EN key's right corner inside the switch's right edge",
      actual: outside.length,
      expected: 0,
    });
  });

  test("the keys stay close to where the switch was", () => {
    const far = [];
    for (let width = 300; width <= 1600; width += 1) {
      const nav = navFor(width);
      const cx = width / 2;
      const v = snapKeys(nav.center - cx, -120, nav.right - cx, hw, hh);
      const dx = (v.x - v.y) * hw - (nav.center - cx);
      const dy = (v.x + v.y) * hh - -120;
      if (Math.hypot(dx, dy) > TW) far.push(width);
    }

    assert({
      given: "screen widths from 300 to 1600 px",
      should: "place the keys' shared corner within one grid square of the switch's centre",
      actual: far.length,
      expected: 0,
    });
  });

  test("the browser copy of the code runs on its own", () => {
    const run = new Function(gridSource + "\nreturn snapKeys(0, 0, 1000, 26, 16);");

    assert({
      given: "the snapping code inlined into the page script",
      should: "work without imports",
      actual: JSON.stringify(run()),
      expected: JSON.stringify({ x: 0, y: 0 }),
    });
  });
});

describe("P P monogram on the grid", () => {
  test("every letter block is exactly one grid square", () => {
    const blocks = [...monogramBlocks(MONOGRAM.wide), ...monogramBlocks(MONOGRAM.narrow)];

    assert({
      given: "the monogram for wide and narrow screens",
      should: "put each block on whole grid cells, the same size as a grid square and a language key",
      actual: blocks.every((b) => Number.isInteger(b.col) && Number.isInteger(b.row)),
      expected: true,
    });
  });

  test("the phone monogram fits a phone screen at full grid size", () => {
    const m = MONOGRAM.narrow;
    const cols = m.rows[0].length, rows = m.rows.length;

    assert({
      given: "a 393 px wide phone and 52 px grid squares",
      should: "keep the whole P P about as wide as the screen",
      actual: (cols + rows) * hw <= 393,
      expected: true,
    });
  });

  test("the phone letters are big enough to read as P at full grid size", () => {
    const m = MONOGRAM.narrow;

    assert({
      given: "the phone monogram",
      should: "use letters at least 4 squares wide and 6 tall",
      actual: m.split - 1 >= 4 && m.rows.length >= 6,
      expected: true,
    });
  });

  test("blocks are split into two letters, each built from its own left edge", () => {
    const blocks = monogramBlocks(MONOGRAM.narrow);

    assert({
      given: "the phone monogram",
      should: "give both letters blocks, and start each letter at order 0",
      actual: JSON.stringify([0, 1].map((l) => Math.min(...blocks.filter((b) => b.letter === l).map((b) => b.order)))),
      expected: JSON.stringify([0, 0]),
    });
  });

  test("the browser copy of the monogram code runs on its own", () => {
    const run = new Function(gridSource + "\nreturn monogramBlocks(MONOGRAM.wide).length;");

    assert({
      given: "the monogram code inlined into the page script",
      should: "work without imports",
      actual: run(),
      expected: monogramBlocks(MONOGRAM.wide).length,
    });
  });
});
