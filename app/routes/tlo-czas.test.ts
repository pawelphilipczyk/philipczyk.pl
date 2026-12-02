import { describe, test } from "vitest";
import { assert } from "../../test-utils/assert.js";
import { TIMING, blockGrow, createCycle, rollBlock, timingSource } from "./tlo-czas.js";

// Powtarzalny generator liczb losowych, żeby testy zawsze widziały te same cykle
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function samples(count: number) {
  const rand = seeded(42);
  const out = [];
  for (let i = 0; i < count; i++) {
    const c = createCycle(i, 10, rand, TIMING);
    const order = rand() * TIMING.MAX_ORDER;
    const k = { ...rollBlock(rand, TIMING), order };
    out.push({ c, k });
  }
  return out;
}

describe("P P background timing", () => {
  test("a block reaches full height before it starts to sink", () => {
    const broken = samples(500).filter(({ c, k }) => {
      const d = k.order * c.step;
      const risen = c.start + d + k.wait + c.rise * k.up;
      const sinking = c.start + c.fallAt + d + k.waitDown;
      return risen > sinking;
    });

    assert({
      given: "random cycles and per-block speeds",
      should: "never start sinking a block that is still rising",
      actual: broken.length,
      expected: 0,
    });
  });

  test("every block is gone before the cycle's pause", () => {
    const visible = samples(500).filter(({ c, k }) => blockGrow(c, k, c.start + c.end - c.rest) > 0);

    assert({
      given: "random cycles and per-block speeds",
      should: "have every block fully sunk when the pause before the next cycle starts",
      actual: visible.length,
      expected: 0,
    });
  });

  test("blocks are flat before the cycle starts", () => {
    const early = samples(200).filter(({ c, k }) => blockGrow(c, k, c.start) > 0);

    assert({
      given: "the moment a letter's cycle begins",
      should: "keep all of its blocks flat",
      actual: early.length,
      expected: 0,
    });
  });

  test("the browser copy of the timing code runs on its own", () => {
    const run = new Function(
      timingSource +
        "\nvar c = createCycle(1, 0, function () { return 0.5; }, TIMING);" +
        "\nvar k = rollBlock(function () { return 0.5; }, TIMING); k.order = 0;" +
        "\nreturn blockGrow(c, k, c.fallAt / 2);",
    );

    assert({
      given: "the timing source inlined into the page script",
      should: "work without imports and report a fully risen block mid-cycle",
      actual: run() > 0.5,
      expected: true,
    });
  });
});
