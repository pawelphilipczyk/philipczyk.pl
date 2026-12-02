import { html } from "remix/html-template";

// Strona-wizytówka firmy. Nazwa, NIP i REGON muszą zgadzać się z CEIDG,
// bo na tej podstawie weryfikowany jest numer DUNS.
export default function Index() {
  return html`
    <!doctype html>
    <html lang="pl">
    <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Paweł Philipczyk – aplikacje internetowe i mobilne</title>
    <meta name="description" content="Paweł Philipczyk. Projektowanie i programowanie aplikacji internetowych i mobilnych, także z wykorzystaniem sztucznej inteligencji.">
    <link rel="canonical" href="https://philipczyk.pl/">
    <meta property="og:title" content="Paweł Philipczyk – aplikacje internetowe i mobilne">
    <meta property="og:description" content="Projektowanie i programowanie aplikacji internetowych i mobilnych.">
    <meta property="og:url" content="https://philipczyk.pl/">
    <meta property="og:type" content="website">
    <meta name="theme-color" content="#EEF0FB">

    <!-- Dane firmy dla wyszukiwarek i weryfikacji (zgodne z CEIDG) -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Paweł Philipczyk",
      "url": "https://philipczyk.pl/",
      "founder": { "@type": "Person", "name": "Paweł Philipczyk" },
      "legalName": "Paweł Philipczyk",
      "email": "kontakt@philipczyk.pl",
      "telephone": "+48 514 708 681",
      "taxID": "6312429727",
      "identifier": { "@type": "PropertyValue", "propertyID": "REGON", "value": "240963818" },
      "address": { "@type": "PostalAddress", "addressCountry": "PL" },
      "sameAs": ["https://github.com/pawelphilipczyk"]
    }
    </script>

    <style>
      /* Półtawski Nowy: polski krój Adama Półtawskiego (1928), w wersji cyfrowej z 2020 r. */
      @font-face {
        font-family: "Poltawski Nowy";
        font-style: normal;
        font-display: swap;
        font-weight: 400 700;
        src: url(https://cdn.jsdelivr.net/fontsource/fonts/poltawski-nowy:vf@5.3.0/latin-ext-wght-normal.woff2) format("woff2");
        unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
      }
      @font-face {
        font-family: "Poltawski Nowy";
        font-style: normal;
        font-display: swap;
        font-weight: 400 700;
        src: url(https://cdn.jsdelivr.net/fontsource/fonts/poltawski-nowy:vf@5.3.0/latin-wght-normal.woff2) format("woff2");
        unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
      }


      :root {
        --papier: #EEF0FB;
        --atrament: #1B2130;
        --szary: #555C6E;
        --tusz: #3B3B9F;
        --linia: #D3D7EA;

        --serif: "Poltawski Nowy", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
      }

      *, *::before, *::after { box-sizing: border-box; }

      html {
        background: var(--papier);
        color: var(--atrament);
        -webkit-text-size-adjust: 100%;
      }

      body {
        margin: 0;
        font-family: var(--serif);
        font-size: 18px;
        line-height: 1.6;
        font-kerning: normal;
        font-variant-numeric: oldstyle-nums proportional-nums;
      }

      /* Wersje językowe: bez JS widać polską */
      html:not(.show-en) body [lang="en"],
      html.show-en body [lang="pl"] { display: none; }

      a {
        color: inherit;
        text-decoration-line: underline;
        text-decoration-thickness: 1px;
        text-underline-offset: 0.2em;
        text-decoration-color: color-mix(in srgb, currentColor 45%, transparent);
      }
      a:hover { color: var(--tusz); text-decoration-color: currentColor; }

      :focus-visible {
        outline: 2px solid var(--tusz);
        outline-offset: 3px;
        border-radius: 2px;
      }

      .strona {
        max-width: 1040px;
        margin: 0 auto;
        padding: clamp(20px, 5vw, 56px) clamp(20px, 6vw, 72px) 40px;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
      }

      /* Przełącznik języka */
      .jezyk {
        align-self: flex-end;
        display: flex;
        gap: 4px;
        font-size: 15px;
        font-weight: 600;
        letter-spacing: 0.04em;
      }
      .jezyk button {
        font: inherit;
        letter-spacing: inherit;
        color: var(--szary);
        background: none;
        border: 1px solid transparent;
        border-radius: 4px;
        padding: 4px 9px;
        cursor: pointer;
      }
      .jezyk button[aria-pressed="true"] {
        color: var(--papier);
        border-color: var(--atrament);
        background: var(--atrament);
      }
      .jezyk button[aria-pressed="false"]:hover { color: var(--tusz); border-color: var(--linia); }

      /* Nazwisko */
      .nazwisko {
        margin: clamp(32px, 8vw, 88px) 0 0;
        font-size: clamp(52px, 11vw, 112px);
        font-weight: 600;
        line-height: 0.92;
        letter-spacing: -0.015em;
      }
      .nazwisko span { display: block; }

      .wstep {
        margin: clamp(24px, 4vw, 36px) 0 0;
        max-width: 30ch;
        font-size: clamp(21px, 2.6vw, 26px);
        line-height: 1.4;
        color: var(--atrament);
      }

      /* Dwie kolumny od tabletu w górę */
      .tresc {
        margin-top: clamp(48px, 8vw, 96px);
        display: grid;
        gap: 56px;
      }
      @media (min-width: 860px) {
        .tresc {
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 72px;
        }
      }

      h2 {
        margin: 0 0 18px;
        font-size: 21px;
        font-weight: 600;
        line-height: 1.3;
      }

      .uslugi {
        margin: 0;
        display: grid;
        gap: 22px;
        max-width: 38ch;
      }
      .uslugi dt { font-weight: 600; }
      .uslugi dd { margin: 2px 0 0; color: var(--szary); }

      .kontakt {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 6px;
      }
      .kontakt .mail {
        font-size: clamp(22px, 2.6vw, 26px);
        line-height: 1.3;
      }
      .kontakt .mail a { word-break: break-word; }



      footer {
        margin-top: auto;
        padding-top: 72px;
        font-size: 14px;
        line-height: 1.5;
        color: var(--szary);
      }
      footer p { margin: 0; }
      footer .nr { white-space: nowrap; }

    </style>
    </head>
    <body>
    <div class="strona">

      <nav class="jezyk" aria-label="Język / Language">
        <button type="button" data-set-lang="pl" aria-pressed="true">PL</button>
        <button type="button" data-set-lang="en" aria-pressed="false">EN</button>
      </nav>

      <header>
        <h1 class="nazwisko"><span>Paweł</span> <span>Philipczyk</span></h1>
        <p class="wstep" lang="pl">Projektuję i programuję aplikacje internetowe i&nbsp;mobilne, także z&nbsp;wykorzystaniem sztucznej inteligencji.</p>
        <p class="wstep" lang="en">I design and build web and mobile applications, including ones powered by artificial intelligence.</p>
      </header>

      <main class="tresc">
        <section aria-labelledby="h-uslugi">
          <h2 id="h-uslugi"><span lang="pl">Zakres usług</span><span lang="en">Services</span></h2>
          <dl class="uslugi" lang="pl">
            <div>
              <dt>Aplikacje internetowe</dt>
              <dd>Interfejsy i&nbsp;całe aplikacje w&nbsp;React i&nbsp;TypeScript.</dd>
            </div>
            <div>
              <dt>Aplikacje mobilne</dt>
              <dd>Aplikacje na iPhone’a, od prototypu do publikacji w&nbsp;App Store.</dd>
            </div>
            <div>
              <dt>Rozwiązania z&nbsp;AI</dt>
              <dd>Asystenci, automatyczna analiza treści i&nbsp;integracje z&nbsp;modelami językowymi.</dd>
            </div>
          </dl>
          <dl class="uslugi" lang="en">
            <div>
              <dt>Web applications</dt>
              <dd>Interfaces and complete applications built with React and TypeScript.</dd>
            </div>
            <div>
              <dt>Mobile apps</dt>
              <dd>iPhone apps, from prototype to App Store release.</dd>
            </div>
            <div>
              <dt>AI solutions</dt>
              <dd>Assistants, automated content analysis and integrations with language models.</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="h-kontakt">
          <h2 id="h-kontakt"><span lang="pl">Kontakt</span><span lang="en">Contact</span></h2>
          <ul class="kontakt">
            <li class="mail"><a href="mailto:kontakt@philipczyk.pl">kontakt@philipczyk.pl</a></li>
            <li><a href="tel:+48514708681">+48 514 708 681</a></li>
            <li><a href="https://github.com/pawelphilipczyk">github.com/pawelphilipczyk</a></li>
          </ul>
        </section>
      </main>

      <footer>
        <p>© 2026 Paweł Philipczyk, <span class="nr">NIP 6312429727</span>, <span class="nr">REGON 240963818</span></p>
      </footer>

    </div>

    <script>
      (function () {
        var root = document.documentElement;
        var buttons = document.querySelectorAll("[data-set-lang]");
        function setLang(l) {
          root.classList.toggle("show-en", l === "en");
          root.lang = l;
          buttons.forEach(function (b) {
            b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === l));
          });
        }
        var start = (navigator.language || "pl").toLowerCase().indexOf("pl") === 0 ? "pl" : "en";
        setLang(start);
        buttons.forEach(function (b) {
          b.addEventListener("click", function () { setLang(b.getAttribute("data-set-lang")); });
        });
      })();
    </script>
    </body>
    </html>
  `;
}
