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

      /* Izometryczne tło w nagłówku: cienka siatka, która faluje i tłoczy inicjały P P */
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
      // Płaszczyzna powoli faluje i dryfuje po skosie, a w jednym miejscu linie
      // wybrzuszają się w inicjały P P, jak tłoczenie pod arkuszem papieru.
      // Kursor (lub palec) delikatnie unosi siatkę, a przy przewijaniu tło
      // przesuwa się wolniej niż treść.
      (function () {
        var canvas = document.querySelector(".tlo");
        var ctx = canvas && canvas.getContext && canvas.getContext("2d");
        if (!ctx) return;

        var TW = 56, TH = 28;          // oczko siatki w rzucie izometrycznym (2:1)
        var SUB = 5;                   // próbek na oczko, żeby linie gięły się płynnie
        var AMP = 7, BUMP = 16;        // wysokość fali i uniesienia pod kursorem
        var LIFT = 22;                 // wysokość tłoczenia liter (mniejsza na wąskim ekranie)
        var HATCH = 0.25;              // odstęp kreskowania liter, w oczkach siatki
        var DRIFT = 0.08;              // oczka na sekundę
        var SPEED = 0.35;              // tempo fali

        // Litery P P we własnym układzie (u w prawo, v w górę), w oczkach siatki
        var LH = 8, LW = 8.6, R0 = 0.42, R1 = 0.95;
        function literaP(ox) {
          var s = [[ox, 0, ox, LH], [ox, LH, ox + 1.6, LH], [ox + 1.6, 4.5, ox, 4.5]];
          var cx = ox + 1.6, cy = 6.25, r = 1.75, prev = [cx, cy + r];
          for (var i = 1; i <= 10; i++) {
            var a = Math.PI / 2 - Math.PI * i / 10;
            var p = [cx + r * Math.cos(a), cy + r * Math.sin(a)];
            s.push([prev[0], prev[1], p[0], p[1]]);
            prev = p;
          }
          return s;
        }
        var SEGMENTS = literaP(0).concat(literaP(5.25));

        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
        var W = 0, H = 0, n = 0;
        var U = 30, V = 20;            // piksele na jednostkę litery: poziomo i (spłaszczone) pionowo
        var origin = { x: 0, y: 0 };   // lewy dolny róg liter w pikselach względem środka siatki
        var box = { x0: 0, x1: 0, y0: 0, y1: 0 };   // obrys liter we współrzędnych siatki
        var pointer = null;
        var focus = { x: 0, y: 0, k: 0 };
        var visible = true, raf = 0;

        function resize() {
          var r = canvas.getBoundingClientRect();
          var dpr = Math.min(window.devicePixelRatio || 1, 2);
          W = r.width; H = r.height;
          canvas.width = Math.round(W * dpr);
          canvas.height = Math.round(H * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          n = Math.ceil(Math.max(W / TW, H / TH)) + 2;

          // Środek liter: po prawej obok nazwiska, na wąskim ekranie niżej
          var wide = W >= 760;
          U = wide ? 30 : 15;
          V = wide ? 20 : 10;
          LIFT = wide ? 22 : 10;
          HATCH = wide ? 0.25 : 0.13;
          var sx = (wide ? 0.77 : 0.8) * W - W * 0.5;
          var sy = (wide ? 0.42 : 0.17) * H - H * 0.3;
          origin.x = sx - LW / 2 * U;
          origin.y = sy + LH / 2 * V;
          var xs = [], ys = [];
          [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (c) {
            var px = origin.x + (c[0] * (LW + 2) - 1) * U, py = origin.y - (c[1] * (LH + 2) - 1) * V;
            xs.push((px / (TW / 2) + py / (TH / 2)) / 2);
            ys.push((py / (TH / 2) - px / (TW / 2)) / 2);
          });
          box = { x0: Math.min.apply(0, xs), x1: Math.max.apply(0, xs), y0: Math.min.apply(0, ys), y1: Math.max.apply(0, ys) };
          draw(performance.now());
        }

        function segDist(u, v, s) {
          var dx = s[2] - s[0], dy = s[3] - s[1];
          var k = ((u - s[0]) * dx + (v - s[1]) * dy) / (dx * dx + dy * dy);
          k = k < 0 ? 0 : k > 1 ? 1 : k;
          var ex = u - s[0] - k * dx, ey = v - s[1] - k * dy;
          return Math.sqrt(ex * ex + ey * ey);
        }

        // 0..1: jak mocno punkt siatki (w układzie ekranu) leży na literze
        function relief(x, y) {
          var u = ((x - y) * TW / 2 - origin.x) / U;
          var v = (origin.y - (x + y) * TH / 2) / V;
          if (u < -R1 || u > LW + R1 || v < -R1 || v > LH + R1) return 0;
          var d = Infinity;
          for (var i = 0; i < SEGMENTS.length; i++) d = Math.min(d, segDist(u, v, SEGMENTS[i]));
          if (d >= R1) return 0;
          var k = d <= R0 ? 1 : 1 - (d - R0) / (R1 - R0);
          return k * k * (3 - 2 * k);
        }

        function wave(X, Y, t) {
          var h = AMP * Math.sin(X * 0.3 + t) * Math.cos(Y * 0.25 - t * 0.8);
          if (focus.k > 0.002) {
            var dx = X - focus.x, dy = Y - focus.y;
            h += BUMP * focus.k * Math.exp(-(dx * dx + dy * dy) / 6);
          }
          return h;
        }

        function draw(ms) {
          var t = reduce.matches ? 0 : ms / 1000 * SPEED;
          var u = reduce.matches ? 0 : ms / 1000 * DRIFT;
          var base = Math.floor(u), fx = u - base;
          var cx = W * 0.5;
          var shift = window.scrollY * 0.35;
          var cy = H * 0.3 + shift;
          var hw = TW / 2, hh = TH / 2;

          // Kursor -> współrzędne siatki (świata), wygładzone
          if (pointer) {
            var mx = (pointer.x - cx) / hw;
            var my = (pointer.y - canvas.getBoundingClientRect().top - cy) / hh;
            var tx = (mx + my) / 2 + u, ty = (my - mx) / 2;
            if (focus.k < 0.002) { focus.x = tx; focus.y = ty; }
            focus.x += (tx - focus.x) * 0.08;
            focus.y += (ty - focus.y) * 0.08;
          }
          focus.k += ((pointer ? 1 : 0) - focus.k) * 0.04;

          // x, y: współrzędne siatki przesuwającej się z dryfem; litery stoją w miejscu
          function point(x, y, first) {
            var lx = x - fx;
            var sx = cx + (lx - y) * hw;
            var sy = cy + (lx + y) * hh - wave(x + base, y, t) - LIFT * relief(lx, y);
            if (first) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
          }

          ctx.clearRect(0, 0, W, H);
          ctx.lineWidth = 0.75;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.strokeStyle = "rgba(27, 33, 48, 0.12)";
          ctx.beginPath();
          var steps = (2 * n + 1) * SUB;
          for (var a = -n; a <= n + 1; a++) {
            for (var i = 0; i <= steps; i++) point(-n + i / SUB, a, i === 0);
            for (var j = 0; j <= steps; j++) point(a, -n + j / SUB, j === 0);
          }
          ctx.stroke();

          // Gęste kreskowanie tylko na literach: linie stoją razem z literami,
          // a ich krycie rośnie z wysokością tłoczenia, więc P P czyta się jak rytownictwo
          var LEVELS = 4, paths = [];
          for (var q = 0; q < LEVELS; q++) paths.push(new Path2D());
          for (var y = box.y0; y <= box.y1; y += HATCH) {
            var prev = null;
            for (var x = box.x0; x <= box.x1; x += 1 / SUB / 2) {
              var r = relief(x, y);
              var X = x + fx;
              var p = [cx + (x - y) * hw, cy + (x + y) * hh - wave(X + base, y, t) - LIFT * r, r];
              if (prev && (r > 0.04 || prev[2] > 0.04)) {
                var level = Math.min(LEVELS - 1, Math.floor(Math.max(r, prev[2]) * LEVELS));
                paths[level].moveTo(prev[0], prev[1]);
                paths[level].lineTo(p[0], p[1]);
              }
              prev = p;
            }
          }
          for (var l = 0; l < LEVELS; l++) {
            ctx.strokeStyle = "rgba(27, 33, 48, " + (0.05 + 0.13 * (l + 1) / LEVELS).toFixed(3) + ")";
            ctx.stroke(paths[l]);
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
