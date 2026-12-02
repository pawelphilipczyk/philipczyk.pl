import { describe, test } from "vitest";
import { createRouter, route } from "remix/fetch-router";
import { createHtmlResponse } from "remix/response/html";
import { assert } from "../../test-utils/assert.js";
import Index from "./_index.js";

async function renderHomepage() {
  const routes = route({ home: "/" });
  const router = createRouter();
  router.map(routes, {
    home() {
      return createHtmlResponse(Index());
    },
  });
  const response = await router.fetch(new Request("http://localhost/"));
  const text = await response.text();
  return new DOMParser().parseFromString(text, "text/html");
}

describe("Homepage (company business card)", () => {
  test("shows the owner's name as the main heading", async () => {
    const doc = await renderHomepage();

    assert({
      given: "a visitor opens philipczyk.pl",
      should: "see the owner's full name in the main heading",
      actual: doc.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim(),
      expected: "Paweł Philipczyk",
    });
  });

  test("shows company registration numbers in the footer", async () => {
    const doc = await renderHomepage();
    const footer = doc.querySelector("footer")?.textContent ?? "";

    assert({
      given: "a visitor (or a DUNS verifier) looks for company details",
      should: "find the NIP and REGON numbers in the footer",
      actual: footer.includes("NIP 6312429727") && footer.includes("REGON 240963818"),
      expected: true,
    });
  });

  test("offers a way to get in touch", async () => {
    const doc = await renderHomepage();

    assert({
      given: "a visitor wants to contact the company",
      should: "find an e-mail link",
      actual: Boolean(doc.querySelector('a[href^="mailto:"]')),
      expected: true,
    });
  });

  test("links to the GitHub profile", async () => {
    const doc = await renderHomepage();

    assert({
      given: "a visitor wants to see the owner's work",
      should: "find a link to the GitHub profile",
      actual: Boolean(doc.querySelector('a[href="https://github.com/pawelphilipczyk"]')),
      expected: true,
    });
  });

  test("has a decorative background hidden from assistive technology", async () => {
    const doc = await renderHomepage();
    const background = doc.querySelector("canvas.tlo");

    assert({
      given: "the hero has an animated isometric background",
      should: "hide it from screen readers",
      actual: background?.getAttribute("aria-hidden"),
      expected: "true",
    });
  });

  test("is in Polish by default", async () => {
    const doc = await renderHomepage();

    assert({
      given: "the page is served without JavaScript",
      should: "declare Polish as the page language",
      actual: doc.documentElement.lang,
      expected: "pl",
    });
  });
});
