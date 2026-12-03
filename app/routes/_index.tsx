import { html } from "remix/html-template";
import { timingSource } from "./tlo-czas.js";
import { gridSource } from "./tlo-siatka.js";
import { langSource } from "./jezyk.js";

// Kod czasu animacji liter, wstawiany do <script> bez escapowania (to nasz własny kod)
const timingScript = html.raw`${timingSource}\n${gridSource}`;
const langScript = html.raw`${langSource}`;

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
    <meta name="color-scheme" content="light dark">
    <meta name="theme-color" content="#EEF0FB" media="(prefers-color-scheme: light)">
    <meta name="theme-color" content="#141824" media="(prefers-color-scheme: dark)">

    <!-- Język ustalany przed wyświetleniem strony: zapamiętany wybór, potem preferencje przeglądarki -->
    <script>
      ${langScript}
      (function () {
        var stored = null;
        try { stored = localStorage.getItem("jezyk"); } catch (e) {}
        var preferred = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
        var lang = chooseLang(stored, preferred);
        document.documentElement.lang = lang;
        document.documentElement.classList.toggle("show-en", lang === "en");
      })();
    </script>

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

        color-scheme: light dark;

        --serif: "Poltawski Nowy", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
      }

      /* Ciemny motyw według ustawień systemu: prawie czarne tło, jasny tekst */
      @media (prefers-color-scheme: dark) {
        :root {
          --papier: #141824;
          --atrament: #E3E6F3;
          --szary: #9AA1B6;
          --tusz: #ADADF2;
          --linia: #2B3144;
        }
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

      /* Izometryczne tło w nagłówku: cienka siatka z inicjałami P P z kwadratów */
      .tlo {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: min(82vh, 760px);
        z-index: 0;
        pointer-events: none;
        opacity: 0;
        transition: opacity 1.6s ease;
        /* Wygaszanie ku krawędziom rysuje skrypt, żeby nie objęło klawiszy PL/EN */
      }
      .tlo.gotowe { opacity: 1; }

      .strona {
        position: relative;
        z-index: 1;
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
      .jezyk .klawisz { display: block; }

      /* Klawisze na siatce: skrypt rysuje klocki na tle i nakłada przyciski
         dokładnie na ich wierzch (transform), przyciski zostają prawdziwymi przyciskami */
      .jezyk.na-siatce { position: relative; }
      .jezyk.na-siatce button {
        position: absolute;
        left: 0;
        top: 0;
        width: 30px;
        height: 30px;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        transform-origin: 0 0;
        display: grid;
        place-items: center;
        font-size: 13px;
        line-height: 1;
        color: var(--szary);
      }
      .jezyk.na-siatce button[aria-pressed="true"] { background: transparent; color: var(--papier); }
      .jezyk.na-siatce button[aria-pressed="false"]:hover { color: var(--atrament); border-color: transparent; }
      .jezyk.na-siatce .klawisz { will-change: transform; }
      /* Trochę większy obszar dotyku niż rysowany klocek */
      .jezyk.na-siatce button::after { content: ""; position: absolute; inset: -5px; }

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
    <canvas class="tlo" aria-hidden="true"></canvas>
    <div class="strona">

      <nav class="jezyk" aria-label="Język / Language">
        <button type="button" data-set-lang="pl" aria-pressed="true"><span class="klawisz">PL</span></button>
        <button type="button" data-set-lang="en" aria-pressed="false"><span class="klawisz">EN</span></button>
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
        function setLang(l, remember) {
          root.classList.toggle("show-en", l === "en");
          root.lang = l;
          buttons.forEach(function (b) {
            b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === l));
          });
          if (remember) { try { localStorage.setItem("jezyk", l); } catch (e) {} }
        }
        // Język wybrał już skrypt w <head>; tu tylko zaznaczamy właściwy przycisk
        setLang(root.lang === "en" ? "en" : "pl", false);
        buttons.forEach(function (b) {
          b.addEventListener("click", function () { setLang(b.getAttribute("data-set-lang"), true); });
        });
      })();
    </script>

    <script>
      // Izometryczne tło: rzadka siatka cienkich linii, jak rysunek techniczny.
      // Na siatce leżą inicjały P P ułożone z kwadratów. Każda litera osobno,
      // w pętli, wyrasta z podłogi klocek po klocku, chwilę stoi i opada;
      // każda faza za każdym razem trwa trochę inaczej, a każdy klocek
      // ma w danym cyklu własne tempo, opóźnienie i wysokość (zob. tlo-czas.ts).
      // Kursor (lub palec) delikatnie unosi siatkę i klocki, a przy przewijaniu
      // tło przesuwa się wolniej niż treść.
      (function () {
        var canvas = document.querySelector(".tlo");
        var ctx = canvas && canvas.getContext && canvas.getContext("2d");
        if (!ctx) return;

        ${timingScript}

        // Litery P P na siatce: kolumny biegną wzdłuż osi x, wiersze wzdłuż osi y
        var GLYPHS = [
          "####...####.",
          "#...#..#...#",
          "#...#..#...#",
          "####...####.",
          "#......#....",
          "#......#....",
          "#......#...."
        ];
        var COLS = GLYPHS[0].length, ROWS = GLYPHS.length;

        var TW = 52, TH = 32;          // oczko siatki w rzucie; nieco bardziej z góry niż 2:1
        var SUB = 3;                   // próbek na oczko, żeby linie gięły się płynnie
        var AMP = 4, BUMP = 12;        // wysokość fali i uniesienia pod kursorem
        var BLOCK = 10;                // wysokość klocka liter
        var LS = 1;                    // klocki liter na oczko siatki w każdym kierunku (2 = półkwadraty)
        var SPEED = 0.35;              // tempo fali

        // Klocki tworzone raz; przy zmianie rozmiaru zmienia się tylko ich położenie,
        // więc wylosowane tempo bieżącego cyklu zostaje
        var blocks = [];
        GLYPHS.forEach(function (row, rI) {
          row.split("").forEach(function (ch, cI) {
            if (ch !== "#") return;
            var letter = cI < 6 ? 0 : 1;
            blocks.push({ col: cI, row: rI, x: 0, y: 0, letter: letter, order: (cI - letter * 7) + rI * 0.35, cycle: 0 });
          });
        });

        var cycleId = 0;
        var cycles = [
          createCycle(++cycleId, 0.6, Math.random, TIMING),
          createCycle(++cycleId, 2 + Math.random() * 3, Math.random, TIMING)
        ];

        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

        // Kolory płótna dla jasnego i ciemnego motywu (wg ustawień systemu)
        var dark = window.matchMedia("(prefers-color-scheme: dark)");
        var PALETTES = {
          light: {
            grid: "rgba(27, 33, 48, 0.10)", edge: "rgba(27, 33, 48, 0.16)",
            left: "rgb(233, 236, 249)", right: "rgb(228, 231, 247)", top: "rgb(241, 243, 252)",
            keyEdge: "rgba(27, 33, 48, 0.35)", keyLeft: "rgb(228, 231, 247)", keyRight: "rgb(218, 222, 242)", keyTop: "rgb(244, 245, 253)",
            onEdge: "rgb(27, 33, 48)", onLeft: "rgb(48, 55, 74)", onRight: "rgb(38, 45, 62)", onTop: "rgb(27, 33, 48)"
          },
          dark: {
            grid: "rgba(227, 230, 243, 0.08)", edge: "rgba(227, 230, 243, 0.15)",
            left: "rgb(29, 34, 49)", right: "rgb(25, 30, 43)", top: "rgb(36, 42, 59)",
            keyEdge: "rgba(227, 230, 243, 0.30)", keyLeft: "rgb(31, 36, 52)", keyRight: "rgb(25, 30, 43)", keyTop: "rgb(40, 46, 64)",
            onEdge: "rgb(227, 230, 243)", onLeft: "rgb(196, 201, 220)", onRight: "rgb(174, 180, 202)", onTop: "rgb(227, 230, 243)"
          }
        };
        var COL = dark.matches ? PALETTES.dark : PALETTES.light;
        var W = 0, H = 0, DPR = 0, pageTop = 0;
        var pointer = null;
        var focus = { x: 0, y: 0, k: 0 };
        var visible = true, raf = 0, born = performance.now();

        // Klawisze PL/EN jako klocki na siatce
        var KEY_UP = 12, KEY_HOVER = 4, KEY_DOWN = 1, KEY_ON = 6;   // wysokości klocka
        var KEY_S = 30;                // bok przycisku w CSS przed transformacją
        var nav = document.querySelector(".jezyk");
        var navLeft = 0, navTop = 0, keyCells = 1;
        var keys = nav ? Array.prototype.map.call(nav.querySelectorAll("button"), function (el) {
          return { el: el, label: el.querySelector(".klawisz"), hover: false, down: false, h: KEY_UP, X: 0, Y: 0 };
        }) : [];
        keys.forEach(function (k) {
          function set(prop, v) { return function () { k[prop] = v; if (!v && prop === "hover") k.down = false; play(); if (reduce.matches) draw(0); }; }
          k.el.addEventListener("pointerenter", set("hover", true));
          k.el.addEventListener("pointerleave", set("hover", false));
          k.el.addEventListener("focus", set("hover", true));
          k.el.addEventListener("blur", set("hover", false));
          k.el.addEventListener("pointerdown", set("down", true));
          k.el.addEventListener("pointerup", set("down", false));
        });

        function resize() {
          var r = canvas.getBoundingClientRect();
          var dpr = Math.min(window.devicePixelRatio || 1, 2);
          pageTop = r.top + window.scrollY;
          // Pasek przeglądarki na telefonie wywołuje resize bez zmiany rozmiaru tła
          if (r.width === W && r.height === H && dpr === DPR) return;
          W = r.width; H = r.height; DPR = dpr;
          canvas.width = Math.round(W * dpr);
          canvas.height = Math.round(H * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          // Na wąskim ekranie mniejsze oczka, litery obok imienia
          var wide = W >= 760;
          // Oczko siatki zawsze ma rozmiar klawisza PL/EN; na wąskim ekranie
          // litery układają się z półkwadratów, żeby się zmieściły
          TW = 52; TH = Math.round(TW * 0.62);
          LS = wide ? 1 : 2;
          BLOCK = wide ? 10 : 6.5;

          var sx = (wide ? 0.73 : 0.62) * W - W * 0.5;
          var sy = (wide ? 0.4 : 0.15) * H - H * 0.3;
          var gx = (sx / (TW / 2) + sy / (TH / 2)) / 2;
          var gy = (sy / (TH / 2) - sx / (TW / 2)) / 2;
          var ax = Math.round(gx - COLS / LS / 2), ay = Math.round(gy - ROWS / LS / 2);
          blocks.forEach(function (b) { b.x = ax + b.col / LS; b.y = ay + b.row / LS; });

          // Klawisze: wspólny wierzchołek PL i EN w punkcie siatki najbliżej środka przełącznika
          if (keys.length === 2) {
            if (!nav.classList.contains("na-siatce")) {
              var nb = nav.getBoundingClientRect();
              nav.style.width = nb.width + "px";
              nav.style.height = nb.height + "px";
              nav.classList.add("na-siatce");
            }
            var nr = nav.getBoundingClientRect();
            navLeft = nr.left + window.scrollX - r.left;
            navTop = nr.top + window.scrollY - pageTop;
            keyCells = 1;
            var kx = navLeft + nr.width / 2 - W * 0.5, ky = navTop + nr.height / 2 - H * 0.3;
            var v = snapKeys(kx, ky, navLeft + nr.width - W * 0.5, TW / 2, TH / 2);
            keys[0].X = v.x - keyCells; keys[0].Y = v.y;
            keys[1].X = v.x; keys[1].Y = v.y - keyCells;
          }
          // Malowanie od tyłu do przodu
          blocks.sort(function (a, b) { return (a.x + a.y) - (b.x + b.y) || a.x - b.x; });
          draw(performance.now());
        }

        // flat: bez uniesienia pod kursorem (klawisze nie mogą uciekać spod kursora)
        function wave(X, Y, t, flat) {
          var h = AMP * Math.sin(X * 0.3 + t) * Math.cos(Y * 0.25 - t * 0.8);
          if (!flat && focus.k > 0.002) {
            var dx = X - focus.x, dy = Y - focus.y;
            h += BUMP * focus.k * Math.exp(-(dx * dx + dy * dy) / 8);
          }
          return h;
        }

        function draw(ms) {
          var t = reduce.matches ? 0 : ms / 1000 * SPEED;
          var age = reduce.matches ? Infinity : (ms - born) / 1000;
          var cx = W * 0.5;
          var cy = H * 0.3 + window.scrollY * 0.35;
          var hw = TW / 2, hh = TH / 2;

          // Kursor -> współrzędne siatki, wygładzone
          if (pointer) {
            var mx = (pointer.x - cx) / hw;
            var my = (pointer.y + window.scrollY - pageTop - cy) / hh;
            var tx = (mx + my) / 2, ty = (my - mx) / 2;
            if (focus.k < 0.002) { focus.x = tx; focus.y = ty; }
            focus.x += (tx - focus.x) * 0.08;
            focus.y += (ty - focus.y) * 0.08;
          }
          focus.k += ((pointer ? 1 : 0) - focus.k) * 0.04;

          function sx(x, y) { return cx + (x - y) * hw; }
          function sy(x, y, z) { return cy + (x + y) * hh - z; }

          ctx.clearRect(0, 0, W, H);
          ctx.lineCap = "round";
          ctx.lineJoin = "round";

          // Siatka: tylko odcinki, które mogą trafić na płótno (z zapasem na falę)
          var m = AMP + BUMP + TH;
          var A1 = (-m - cx) / hw, A2 = (W + m - cx) / hw;   // zakres x - y
          var B1 = (-m - cy) / hh, B2 = (H + m - cy) / hh;   // zakres x + y
          ctx.lineWidth = 0.75;
          ctx.strokeStyle = COL.grid;
          ctx.beginPath();
          function line(a, alongX) {
            // alongX: linia o stałym y = a; inaczej linia o stałym x = a
            var lo = alongX ? Math.max(a + A1, B1 - a) : Math.max(a - A2, B1 - a);
            var hi = alongX ? Math.min(a + A2, B2 - a) : Math.min(a - A1, B2 - a);
            if (lo > hi) return;
            var i0 = Math.floor(lo * SUB), i1 = Math.ceil(hi * SUB);
            for (var i = i0; i <= i1; i++) {
              var v = i / SUB;
              var x = alongX ? v : a, y = alongX ? a : v;
              var px = sx(x, y), py = sy(x, y, wave(x, y, t));
              if (i === i0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
          }
          for (var a = Math.floor((B1 - A2) / 2); a <= Math.ceil((B2 - A1) / 2); a++) line(a, true);
          for (var a2 = Math.floor((B1 + A1) / 2); a2 <= Math.ceil((B2 + A2) / 2); a2++) line(a2, false);
          ctx.stroke();

          // Nowy cykl dla litery, która skończyła poprzedni
          for (var L = 0; L < cycles.length; L++) {
            if (age !== Infinity && age - cycles[L].start > cycles[L].end) {
              cycles[L] = createCycle(++cycleId, age, Math.random, TIMING);
            }
          }

          // Klocki liter: wyrastają po kolei, stoją, opadają; podstawa leży na siatce w każdym rogu
          ctx.lineWidth = 0.75;
          ctx.strokeStyle = COL.edge;
          for (var b = 0; b < blocks.length; b++) {
            var k = blocks[b];
            var grow = 1;
            if (age !== Infinity) {
              var c = cycles[k.letter];
              if (k.cycle !== c.id) { Object.assign(k, rollBlock(Math.random, TIMING)); k.cycle = c.id; }
              grow = blockGrow(c, k, age);
            }
            if (grow <= 0.01) continue;

            var X0 = k.x, X1 = k.x + 1 / LS, Y0 = k.y, Y1 = k.y + 1 / LS;
            var g00 = wave(X0, Y0, t), g10 = wave(X1, Y0, t), g11 = wave(X1, Y1, t), g01 = wave(X0, Y1, t);
            var h = grow * (BLOCK + 1.5 * Math.sin(t * 2 + k.x * 0.6 + k.y * 0.4));

            ctx.globalAlpha = Math.min(1, grow * 1.4);
            // lewy bok (od strony +y)
            ctx.beginPath();
            ctx.moveTo(sx(X0, Y1), sy(X0, Y1, g01 + h)); ctx.lineTo(sx(X1, Y1), sy(X1, Y1, g11 + h));
            ctx.lineTo(sx(X1, Y1), sy(X1, Y1, g11)); ctx.lineTo(sx(X0, Y1), sy(X0, Y1, g01));
            ctx.closePath(); ctx.fillStyle = COL.left; ctx.fill(); ctx.stroke();
            // prawy bok (od strony +x)
            ctx.beginPath();
            ctx.moveTo(sx(X1, Y0), sy(X1, Y0, g10 + h)); ctx.lineTo(sx(X1, Y1), sy(X1, Y1, g11 + h));
            ctx.lineTo(sx(X1, Y1), sy(X1, Y1, g11)); ctx.lineTo(sx(X1, Y0), sy(X1, Y0, g10));
            ctx.closePath(); ctx.fillStyle = COL.right; ctx.fill(); ctx.stroke();
            // wierzch
            ctx.beginPath();
            ctx.moveTo(sx(X0, Y0), sy(X0, Y0, g00 + h)); ctx.lineTo(sx(X1, Y0), sy(X1, Y0, g10 + h));
            ctx.lineTo(sx(X1, Y1), sy(X1, Y1, g11 + h)); ctx.lineTo(sx(X0, Y1), sy(X0, Y1, g01 + h));
            ctx.closePath(); ctx.fillStyle = COL.top; ctx.fill(); ctx.stroke();
          }
          ctx.globalAlpha = 1;

          // Siatka i litery wygasają ku krawędziom, lewa strona zostaje czysta
          ctx.save();
          ctx.globalCompositeOperation = "destination-in";
          ctx.translate(W * 0.78, H * 0.32);
          ctx.scale(W * 0.7, H * 0.75);
          var fade = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
          fade.addColorStop(0, "rgba(0, 0, 0, 1)");
          fade.addColorStop(0.45, "rgba(0, 0, 0, 0.5)");
          fade.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = fade;
          ctx.fillRect(-3, -3, 6, 6);
          ctx.restore();

          // Klawisze PL/EN: klocek na siatce, wciska się pod kursorem, aktywny jest ciemny
          for (var q = 0; q < keys.length; q++) {
            var key = keys[q];
            var on = key.el.getAttribute("aria-pressed") === "true";
            var target = key.down ? KEY_DOWN : key.hover ? KEY_HOVER : on ? KEY_ON : KEY_UP;
            key.h += (target - key.h) * (reduce.matches ? 1 : 0.25);

            var KX0 = key.X, KX1 = key.X + keyCells, KY0 = key.Y, KY1 = key.Y + keyCells;
            var k00 = wave(KX0, KY0, t, true), k10 = wave(KX1, KY0, t, true), k11 = wave(KX1, KY1, t, true), k01 = wave(KX0, KY1, t, true);
            var kh = key.h;
            ctx.lineWidth = 0.75;
            ctx.strokeStyle = on ? COL.onEdge : COL.keyEdge;
            ctx.beginPath();
            ctx.moveTo(sx(KX0, KY1), sy(KX0, KY1, k01 + kh)); ctx.lineTo(sx(KX1, KY1), sy(KX1, KY1, k11 + kh));
            ctx.lineTo(sx(KX1, KY1), sy(KX1, KY1, k11)); ctx.lineTo(sx(KX0, KY1), sy(KX0, KY1, k01));
            ctx.closePath(); ctx.fillStyle = on ? COL.onLeft : COL.keyLeft; ctx.fill(); ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(sx(KX1, KY0), sy(KX1, KY0, k10 + kh)); ctx.lineTo(sx(KX1, KY1), sy(KX1, KY1, k11 + kh));
            ctx.lineTo(sx(KX1, KY1), sy(KX1, KY1, k11)); ctx.lineTo(sx(KX1, KY0), sy(KX1, KY0, k10));
            ctx.closePath(); ctx.fillStyle = on ? COL.onRight : COL.keyRight; ctx.fill(); ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(sx(KX0, KY0), sy(KX0, KY0, k00 + kh)); ctx.lineTo(sx(KX1, KY0), sy(KX1, KY0, k10 + kh));
            ctx.lineTo(sx(KX1, KY1), sy(KX1, KY1, k11 + kh)); ctx.lineTo(sx(KX0, KY1), sy(KX0, KY1, k01 + kh));
            ctx.closePath(); ctx.fillStyle = on ? COL.onTop : COL.keyTop; ctx.fill(); ctx.stroke();

            // Przycisk leży na wierzchu klocka w pozycji wyjściowej (stały obszar kliknięcia),
            // a napis zjeżdża razem z wciskanym wierzchem
            var P00x = sx(KX0, KY0), P00y = sy(KX0, KY0, k00 + KEY_UP);
            var A = (sx(KX1, KY0) - P00x) / KEY_S, B = (sy(KX1, KY0, k10 + KEY_UP) - P00y) / KEY_S;
            var C = (sx(KX0, KY1) - P00x) / KEY_S, D = (sy(KX0, KY1, k01 + KEY_UP) - P00y) / KEY_S;
            key.el.style.transform = "matrix(" + [A, B, C, D, P00x - navLeft, P00y - navTop].map(function (v) { return v.toFixed(3); }).join(",") + ")";
            var dz = KEY_UP - kh, det = A * D - B * C;
            if (key.label && det) key.label.style.transform = "translate(" + (-C * dz / det).toFixed(2) + "px," + (A * dz / det).toFixed(2) + "px)";
          }
        }

        function frame(ms) {
          raf = 0;
          draw(ms);
          if (visible && !reduce.matches) raf = requestAnimationFrame(frame);
        }
        function play() {
          if (!raf && visible && !reduce.matches) raf = requestAnimationFrame(frame);
        }

        function track(e) { pointer = { x: e.clientX, y: e.clientY }; play(); }
        function release(e) { if (e.pointerType !== "mouse") pointer = null; }

        window.addEventListener("pointermove", track, { passive: true });
        window.addEventListener("pointerdown", track, { passive: true });
        window.addEventListener("pointerup", release, { passive: true });
        window.addEventListener("pointercancel", release, { passive: true });
        document.documentElement.addEventListener("mouseleave", function () { pointer = null; });
        window.addEventListener("resize", resize);
        window.addEventListener("scroll", function () { if (reduce.matches) draw(0); }, { passive: true });
        if (reduce.addEventListener) reduce.addEventListener("change", function () { draw(0); play(); });
        if (dark.addEventListener) dark.addEventListener("change", function () {
          COL = dark.matches ? PALETTES.dark : PALETTES.light;
          if (reduce.matches) draw(0); else play();
        });

        if ("IntersectionObserver" in window) {
          new IntersectionObserver(function (entries) {
            visible = entries[0].isIntersecting;
            play();
          }).observe(canvas);
        }

        resize();
        canvas.classList.add("gotowe");
        play();
      })();
    </script>
    </body>
    </html>
  `;
}
