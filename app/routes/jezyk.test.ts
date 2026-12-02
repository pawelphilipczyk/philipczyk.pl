import { describe, test } from "vitest";
import { assert } from "../../test-utils/assert.js";
import { chooseLang, langSource } from "./jezyk.js";

describe("Page language choice", () => {
  test("a remembered choice wins over the browser", () => {
    assert({
      given: "a visitor who picked EN before and has a Polish browser",
      should: "show English",
      actual: chooseLang("en", ["pl-PL", "pl"]),
      expected: "en",
    });
  });

  test("a Polish browser gets Polish", () => {
    assert({
      given: "no remembered choice and a pl-PL browser",
      should: "show Polish",
      actual: chooseLang(null, ["pl-PL"]),
      expected: "pl",
    });
  });

  test("Polish further down the preference list still counts", () => {
    assert({
      given: "a browser preferring German, then Polish",
      should: "show Polish, the first supported language",
      actual: chooseLang(null, ["de-DE", "de", "pl"]),
      expected: "pl",
    });
  });

  test("English before Polish in the list gives English", () => {
    assert({
      given: "a browser preferring German, then English, then Polish",
      should: "show English",
      actual: chooseLang(null, ["de", "en-GB", "pl"]),
      expected: "en",
    });
  });

  test("unsupported languages fall back to English", () => {
    assert({
      given: "a browser with only French",
      should: "show English",
      actual: chooseLang(null, ["fr-FR"]),
      expected: "en",
    });
  });

  test("an unknown remembered value is ignored", () => {
    assert({
      given: "a stored value that is not pl or en",
      should: "fall back to the browser preference",
      actual: chooseLang("xx", ["pl"]),
      expected: "pl",
    });
  });

  test("the browser copy of the code runs on its own", () => {
    const run = new Function(langSource + '\nreturn chooseLang(null, ["de", "pl-PL"]);');

    assert({
      given: "the language code inlined into the page head",
      should: "work without imports",
      actual: run(),
      expected: "pl",
    });
  });
});
