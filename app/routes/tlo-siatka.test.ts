import { describe, test } from "vitest";
import { assert } from "../../test-utils/assert.js";
import { gridSource, snapKeys } from "./tlo-siatka.js";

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
