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
        /* Siatka wyłania się po prawej i gaśnie ku krawędziom, lewa strona zostaje czysta */
        -webkit-mask-image: radial-gradient(ellipse 70% 75% at 78% 32%, rgb(0 0 0 / 1) 0%, rgb(0 0 0 / 0.5) 45%, transparent 100%);
        mask-image: radial-gradient(ellipse 70% 75% at 78% 32%, rgb(0 0 0 / 1) 0%, rgb(0 0 0 / 0.5) 45%, transparent 100%);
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

    <script>
      // Izometryczne tło: rzadka siatka cienkich linii, jak rysunek techniczny.
      // Na siatce leżą inicjały P P ułożone z kwadratów. Każda litera osobno,
      // w pętli, wyrasta z podłogi klocek po klocku, chwilę stoi i opada;
      // każda faza za każdym razem trwa trochę inaczej, a każdy klocek
      // ma w danym cyklu własne tempo, opóźnienie i wysokość.
      // Kursor (lub palec) delikatnie unosi siatkę i klocki, a przy przewijaniu
      // tło przesuwa się wolniej niż treść.
      (function () {
        var canvas = document.querySelector(".tlo");
        var ctx = canvas && canvas.getContext && canvas.getContext("2d");
        if (!ctx) return;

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

        var TW = 40, TH = 20;          // oczko siatki w rzucie izometrycznym (2:1)
        var SUB = 3;                   // próbek na oczko, żeby linie gięły się płynnie
        var AMP = 4, BUMP = 12;        // wysokość fali i uniesienia pod kursorem
        var BLOCK = 8;                 // wysokość klocka liter
        var SPEED = 0.35;              // tempo fali
        var MAX_ORDER = 4 + 6 * 0.35;  // ostatni klocek litery w kolejności budowania

        function between(a, b) { return a + Math.random() * (b - a); }
        // Jeden cykl litery: wyrastanie, postój, opadanie, przerwa (w sekundach)
        var JITTER = 0.6;              // największe dodatkowe opóźnienie klocka (s)
        var SLOW = 1.6;                // najwolniejszy klocek: tyle razy dłużej niż bazowo
        var cycleId = 0;
        function cycle(start) {
          var c = {
            id: ++cycleId,
            start: start,
            step: between(0.08, 0.16),
            rise: between(1.4, 2.6),
            hold: between(3, 8),
            fall: between(1.4, 2.6),
            rest: between(2, 6),
            lift: between(0.65, 1)
          };
          c.fallAt = MAX_ORDER * c.step + JITTER + c.rise * SLOW + c.hold;
          c.end = c.fallAt + MAX_ORDER * c.step + JITTER + c.fall * SLOW + c.rest;
          return c;
        }
        var cycles = [cycle(0.6), cycle(between(2, 5))];

        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
        var W = 0, H = 0, n = 0;
        var blocks = [];
        var pointer = null;
        var focus = { x: 0, y: 0, k: 0 };
        var visible = true, raf = 0, born = performance.now();

        function resize() {
          var r = canvas.getBoundingClientRect();
          var dpr = Math.min(window.devicePixelRatio || 1, 2);
          W = r.width; H = r.height;
          canvas.width = Math.round(W * dpr);
          canvas.height = Math.round(H * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          // Na wąskim ekranie mniejsze oczka, litery obok imienia
          var wide = W >= 760;
          TW = wide ? 52 : 26; TH = TW / 2;
          BLOCK = wide ? 10 : 6.5;
          n = Math.ceil(Math.max(W / TW, H / TH)) + 2;

          var sx = (wide ? 0.73 : 0.62) * W - W * 0.5;
          var sy = (wide ? 0.4 : 0.15) * H - H * 0.3;
          var gx = (sx / (TW / 2) + sy / (TH / 2)) / 2;
          var gy = (sy / (TH / 2) - sx / (TW / 2)) / 2;
          var ax = Math.round(gx - COLS / 2), ay = Math.round(gy - ROWS / 2);

          blocks = [];
          GLYPHS.forEach(function (row, rI) {
            row.split("").forEach(function (ch, cI) {
              if (ch === "#") {
                var letter = cI < 6 ? 0 : 1;
                blocks.push({ x: ax + cI, y: ay + rI, letter: letter, order: (cI - letter * 7) + rI * 0.35 });
              }
            });
          });
          // Malowanie od tyłu do przodu
          blocks.sort(function (a, b) { return (a.x + a.y) - (b.x + b.y) || a.x - b.x; });
          draw(performance.now());
        }

        function wave(X, Y, t) {
          var h = AMP * Math.sin(X * 0.3 + t) * Math.cos(Y * 0.25 - t * 0.8);
          if (focus.k > 0.002) {
            var dx = X - focus.x, dy = Y - focus.y;
            h += BUMP * focus.k * Math.exp(-(dx * dx + dy * dy) / 8);
          }
          return h;
        }

        function ease(k) { k = k < 0 ? 0 : k > 1 ? 1 : k; return k * k * (3 - 2 * k); }

        function draw(ms) {
          var t = reduce.matches ? 0 : ms / 1000 * SPEED;
          var age = reduce.matches ? Infinity : (ms - born) / 1000;
          var cx = W * 0.5;
          var cy = H * 0.3 + window.scrollY * 0.35;
          var hw = TW / 2, hh = TH / 2;

          // Kursor -> współrzędne siatki, wygładzone
          if (pointer) {
            var mx = (pointer.x - cx) / hw;
            var my = (pointer.y - canvas.getBoundingClientRect().top - cy) / hh;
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

          // Siatka
          ctx.lineWidth = 0.75;
          ctx.strokeStyle = "rgba(27, 33, 48, 0.10)";
          ctx.beginPath();
          var steps = (2 * n + 1) * SUB;
          for (var a = -n; a <= n + 1; a++) {
            for (var i = 0; i <= steps; i++) {
              var x = -n + i / SUB;
              if (i === 0) ctx.moveTo(sx(x, a), sy(x, a, wave(x, a, t)));
              else ctx.lineTo(sx(x, a), sy(x, a, wave(x, a, t)));
            }
            for (var j = 0; j <= steps; j++) {
              var y = -n + j / SUB;
              if (j === 0) ctx.moveTo(sx(a, y), sy(a, y, wave(a, y, t)));
              else ctx.lineTo(sx(a, y), sy(a, y, wave(a, y, t)));
            }
          }
          ctx.stroke();

          // Nowy cykl dla litery, która skończyła poprzedni
          for (var L = 0; L < cycles.length; L++) {
            if (age !== Infinity && age - cycles[L].start > cycles[L].end) cycles[L] = cycle(age);
          }

          // Klocki liter: wyrastają po kolei, stoją, opadają w tej samej kolejności
          ctx.lineWidth = 0.75;
          ctx.strokeStyle = "rgba(27, 33, 48, 0.16)";
          for (var b = 0; b < blocks.length; b++) {
            var k = blocks[b];
            var grow = 1;
            if (age !== Infinity) {
              var c = cycles[k.letter];
              // Nowe losowe tempo klocka na każdy cykl jego litery
              if (k.cycle !== c.id) {
                k.cycle = c.id;
                k.up = between(0.6, SLOW); k.down = between(0.6, SLOW);
                k.wait = between(0, JITTER); k.waitDown = between(0, JITTER);
                k.lift = between(0.8, 1);
              }
              var tc = age - c.start, d = k.order * c.step;
              grow = Math.min(
                ease((tc - d - k.wait) / (c.rise * k.up)),
                1 - ease((tc - c.fallAt - d - k.waitDown) / (c.fall * k.down))
              ) * c.lift * k.lift;
            }
            if (grow <= 0.01) continue;
            var g = wave(k.x + 0.5, k.y + 0.5, t);
            var z0 = g, z1 = g + BLOCK * grow + 1.5 * Math.sin(t * 2 + k.x * 0.6 + k.y * 0.4) * grow;
            var X0 = k.x, X1 = k.x + 1, Y0 = k.y, Y1 = k.y + 1;

            ctx.globalAlpha = Math.min(1, grow * 1.4);
            // lewy bok (od strony +y)
            ctx.beginPath();
            ctx.moveTo(sx(X0, Y1), sy(X0, Y1, z1)); ctx.lineTo(sx(X1, Y1), sy(X1, Y1, z1));
            ctx.lineTo(sx(X1, Y1), sy(X1, Y1, z0)); ctx.lineTo(sx(X0, Y1), sy(X0, Y1, z0));
            ctx.closePath(); ctx.fillStyle = "rgb(233, 236, 249)"; ctx.fill(); ctx.stroke();
            // prawy bok (od strony +x)
            ctx.beginPath();
            ctx.moveTo(sx(X1, Y0), sy(X1, Y0, z1)); ctx.lineTo(sx(X1, Y1), sy(X1, Y1, z1));
            ctx.lineTo(sx(X1, Y1), sy(X1, Y1, z0)); ctx.lineTo(sx(X1, Y0), sy(X1, Y0, z0));
            ctx.closePath(); ctx.fillStyle = "rgb(228, 231, 247)"; ctx.fill(); ctx.stroke();
            // wierzch
            ctx.beginPath();
            ctx.moveTo(sx(X0, Y0), sy(X0, Y0, z1)); ctx.lineTo(sx(X1, Y0), sy(X1, Y0, z1));
            ctx.lineTo(sx(X1, Y1), sy(X1, Y1, z1)); ctx.lineTo(sx(X0, Y1), sy(X0, Y1, z1));
            ctx.closePath(); ctx.fillStyle = "rgb(241, 243, 252)"; ctx.fill(); ctx.stroke();
          }
          ctx.globalAlpha = 1;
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
