// Wybór języka strony. Funkcja trafia do przeglądarki jako tekst (langSource),
// więc nie może korzystać z importów ani funkcji zagnieżdżonych.

export type Lang = "pl" | "en";

/**
 * Ręczny wybór (zapamiętany w przeglądarce) ma pierwszeństwo; potem pierwszy
 * obsługiwany język z preferencji przeglądarki; w ostateczności angielski.
 */
export function chooseLang(stored: string | null, preferred: readonly string[]): Lang {
  if (stored === "pl" || stored === "en") return stored;
  for (var i = 0; i < preferred.length; i++) {
    var code = String(preferred[i] || "").toLowerCase().slice(0, 2);
    if (code === "pl" || code === "en") return code as Lang;
  }
  return "en";
}

export const langSource = String(chooseLang);
