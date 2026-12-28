// CD shelf for the projects page: a row of jewel-case spines. Picking one slides it up and shows the project.
(function () {
  var row = document.getElementById("shelf-row");
  var detail = document.getElementById("cd-detail");
  if (!row || !detail) return;
  var shelf = row.parentElement;
  // PC: the rack starts centred; picking a CD slides it left and opens the project beside it
  var wide = window.matchMedia("(min-width: 1060px)");
  var phone = window.matchMedia("(max-width: 600px)");
  var back = document.getElementById("shelf-back");
  var pushed = false;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");

  var CDS = [
    {
      id: "guessify", name: "Guessify", link: "https://guessify.uk",
      image: "images/guessify-demo.jpg", alt: "Guessify gameplay preview",
      album: { title: "Blonde", artist: "Frank Ocean", spine: "images/spines/blonde.jpg" },
      desc: "Hear a few seconds of a song, name it before the timer runs out. Play solo, in a party room, or online against other people.",
      why: "i used to play guess-the-song games all the time as a kid, so this is my take on one. it's still my favourite kind of game.",
      tags: ["React", "Vite", "JavaScript", "PartyKit", "Cloudflare Workers", "Vercel"]
    },
    {
      id: "truffle", name: "Truffle", link: "https://shufflify-rho.vercel.app",
      image: "images/truffle-demo.jpg", alt: "Truffle home page",
      album: { title: "The Life Of Pi'erre 5", artist: "Pi'erre Bourne", spine: "images/spines/life-of-pierre-5.jpg" },
      desc: "A true shuffle for Spotify playlists, where every order is equally likely.",
      built: [
        "Fisher-Yates shuffle from a seed you can replay",
        "Writes to a private copy, so the original playlist never changes",
        "Automatic reshuffles, from every hour to every 60 days"
      ],
      tags: ["Next.js", "TypeScript", "React", "Spotify API", "Turso", "Cloudflare Workers"]
    },
    {
      id: "drawmethis", name: "drawmethis", link: "https://drawmethis.vercel.app/",
      image: "images/drawmethis-demo.jpg", alt: "drawmethis with a cat drawn on the canvas",
      album: { title: "Who Really Cares", artist: "TV Girl", spine: "images/spines/who-really-cares.jpg" },
      desc: "Sketch something in the browser, hit send, and it drops straight into a Discord channel.",
      why: "made so me and my friends could mess around sending each other drawings. no accounts, no app, just draw and send.",
      tags: ["React", "Vite", "GSAP", "Framer Motion", "Discord"]
    },
    {
      id: "ipod-black-hole", name: "iPod nano + black hole",
      image: "images/ipod-demo.jpg", alt: "3D iPod nano showing its home screen",
      album: { title: "Luv Is Rage 2", artist: "Lil Uzi Vert", spine: "images/spines/luv-is-rage-2.jpg" },
      desc: "Two 3D scenes in the browser: a 6th generation iPod nano you can pull apart, and a black hole you can fall into.",
      built: [
        "The iPod is modelled entirely in code, to its real dimensions",
        "The black hole bends light through curved spacetime for every pixel"
      ],
      links: [
        ["ipod nano →", "https://ipod-black-hole.vercel.app/ipod/"],
        ["black hole →", "https://ipod-black-hole.vercel.app/black-hole/"]
      ],
      tags: ["JavaScript", "Three.js", "WebGL", "Vite"]
    },
    {
      id: "outliner", name: "Outliner", link: "https://outliner-vert.vercel.app",
      image: "images/outliner-demo.jpg", alt: "Outliner month calendar with the course outline drop panel",
      album: { title: "Gemini Rights", artist: "Steve Lacy", spine: "images/spines/gemini-rights.jpg" },
      desc: "Drop in your UNSW course outlines and every assessment lands on one calendar, with week numbers worked out and an export to Google, Apple or Outlook.",
      why: "started as practice for AI automation, then turned out to be useful for real once i started my internship.",
      tags: ["Next.js", "TypeScript", "React", "Tailwind CSS", "PDF parsing", "iCal"]
    },
    {
      id: "compengsoc", name: "CompEngSoc", link: "https://compengsoc.vercel.app",
      image: "images/compengsoc-demo.jpg", alt: "CompEngSoc home page with a clickable 4-bit counter board",
      album: { title: "Graduation", artist: "Kanye West", spine: "images/spines/graduation.jpg" },
      desc: "The website for UNSW's Computer Engineering Society, with a working 4-bit counter board on the front page. A team project, still in progress.",
      tags: ["Next.js", "TypeScript", "React", "Three.js", "GSAP", "Sanity"]
    },
    {
      id: "hitthatbeat", name: "hitthatbeat", link: "https://hitthatbeat.vercel.app",
      image: "images/hitthatbeat-demo.jpg", alt: "hitthatbeat main menu",
      album: { title: "Speak Now", artist: "Taylor Swift", spine: "images/spines/speak-now.jpg" },
      desc: "Drop in any song and play it as a four-lane rhythm game, with charts from easy to expert built straight from the audio.",
      why: "made for my sister. she loves rhythm games like RoBeats on Roblox, so now any song she likes can be one.",
      tags: ["TypeScript", "Vite", "Vercel"]
    },
    {
      id: "sayvit", name: "Sayvit", link: "https://github.com/n4kulr/sayvit",
      image: "images/sayvit-demo.jpg", alt: "Sayvit home feed on an iPhone",
      album: { title: "DAMN.", artist: "Kendrick Lamar", spine: "images/spines/damn.jpg" },
      desc: "A native iOS inbox for saved links, notes and voice notes.",
      built: [
        "A share extension that saves from any app, even while Sayvit is closed",
        "Sorting and summaries with Apple's on-device models",
        "Voice notes with live transcripts"
      ],
      tags: ["Swift", "SwiftUI", "SwiftData", "Foundation Models", "iOS"]
    },
    {
      id: "linkedout", name: "LinkedOut", link: "https://linkedout-iota.vercel.app/",
      image: "images/linkedout-demo.jpg", alt: "LinkedOut feed of failure posts",
      album: { title: "Die Lit", artist: "Playboi Carti", spine: "images/spines/die-lit.jpg" },
      desc: "A social network for failures and rejections.",
      why: "built with a team at UNSW's 2025 Terrible Ideas Hackathon, where the brief is to make a bad idea as well as you can. we flipped linkedin upside down and it won.",
      tags: ["Node.js", "Express", "PostgreSQL", "JavaScript", "Vercel"]
    },
    {
      id: "screno", name: "Screno",
      image: "images/screno-demo.jpg", alt: "Screno home screen on an iPhone",
      album: { title: "reputation", artist: "Taylor Swift", spine: "images/spines/reputation.jpg" },
      desc: "An iOS screen-time app that makes your phone boring by turning it black and white during focus sessions. Still in progress.",
      tags: ["Swift", "SwiftUI", "Screen Time API", "Shortcuts", "iOS"]
    },
    {
      id: "fotos", name: "fotos", link: "https://manjumedia.vercel.app",
      image: "images/fotos-demo.jpg", alt: "fotos lock screen",
      album: { title: "Whole Lotta Red", artist: "Playboi Carti", spine: "images/spines/whole-lotta-red.jpg" },
      desc: "A private photo and video gallery that installs like an app, hidden behind a passcode lock screen.",
      why: "made for my mum. she's not that tech savvy, so instead of downloading every photo she can just open this and see all our family photos in one place.",
      tags: ["JavaScript", "PWA", "Cloudflare Workers", "sharp"]
    },
    {
      id: "bloo", name: "bloo", link: "https://github.com/n4kulr/bloo",
      image: "images/bloo-demo.jpg", alt: "bloo download window on a Mac",
      album: { title: "BALLADS 1", artist: "Joji", spine: "images/spines/ballads-1.jpg" },
      desc: "A tiny native Mac app for yt-dlp. Paste a link, pick a quality, download.",
      tags: ["Python", "Cocoa", "yt-dlp", "macOS"]
    },
    {
      id: "cool-finds", name: "Cool finds", link: "https://cool-finds-flame.vercel.app",
      image: "images/cool-finds-demo.jpg", alt: "Cool finds category grid with dithered artwork",
      album: { title: "Lover", artist: "Taylor Swift", spine: "images/spines/lover.jpg" },
      desc: "My collection of good things from around the internet: art, UI, motion, type, games and code.",
      tags: ["JavaScript", "HTML", "CSS", "Python"]
    },
    {
      id: "secure-gate", name: "Secure Gate", year: "2026", course: "DESN2000",
      image: "images/secure-gate-dither.png", alt: "Dithered drawing of an access card held up to a reader",
      album: { title: "Goodbye & Good Riddance", artist: "Juice WRLD", spine: "images/spines/goodbye-good-riddance.jpg" },
      desc: "An access-control system on an STM32 Nucleo-F303RE. Scan a card or type a code on the keypad to open the gate, with an LCD, LEDs and a buzzer for feedback.",
      built: [
        "Written mostly in C on the F303RE's 72 MHz Cortex-M4, with about 10% hand-written in ARM assembly",
        "My part of the build: the PN532 RFID/NFC reader, a shift-register LED bank, the buzzer and the switches",
        "Forked and adapted an existing PN532 driver for the card reader",
        "Keypad and LCD wired up over GPIO, interrupts, timers, UART, SPI and I2C"
      ],
      tags: ["C", "STM32", "ARM", "SPI", "I2C", "UART", "GPIO"]
    },
    {
      id: "toohak", name: "Toohak", year: "2025", course: "COMP1531",
      image: "images/toohak-dither.png", alt: "Dithered pyramid, diamond, sphere and cube",
      album: { title: "Certified Lover Boy", artist: "Drake", spine: "images/spines/certified-lover-boy.jpg" },
      desc: "A Kahoot-style quiz app. Build a quiz, host a session, and players join and answer.",
      why: "the group project for COMP1531, UNSW's Software Engineering Fundamentals course. it's a full-term team build, so it's as much about git workflows, code review, testing and sprints as the code.",
      built: [
        "REST API for quizzes, sessions and scoring",
        "Login and persistent storage for quizzes and results"
      ],
      tags: ["TypeScript", "JavaScript", "GitLab", "REST API", "Full Stack"]
    },
    {
      id: "gitavadi", name: "Gitavadi", year: "2025",
      image: "images/gitavadi-dither.png", alt: "Dithered lotus under a rising sun",
      album: { title: "WRLD ON DRUGS", artist: "Future & Juice WRLD", spine: "images/spines/wrld-on-drugs.jpg" },
      desc: "A native iOS reader for all 18 chapters and 700 verses of the Bhagavad Gita.",
      why: "made for my mum again. she's religious and reads the Gita, so i built her a clean, simple way to read it on her phone. it was also my first proper go at Swift.",
      tags: ["Swift", "SwiftUI", "iOS"]
    },
    {
      id: "fire-rescue-robot", name: "Fire Rescue Robot", year: "2024", course: "DESN1000",
      image: "images/fire-rescue-dither.png", alt: "Dithered drawing of a wheeled robot picking up a ball with its arm",
      album: { title: "Eternal Atake", artist: "Lil Uzi Vert", spine: "images/spines/eternal-atake.jpg" },
      desc: "A first-year Arduino robot that finds a target with light sensors, drives up on servos and grabs it with an arm.",
      built: [
        "One of my first hardware builds",
        "Team effort on the wiring, the mechanical design, and getting the pickup to actually grab"
      ],
      tags: ["Arduino", "C", "Sensors", "Servo Motors"]
    },
    {
      id: "about", name: "about me", about: true,
      image: "images/portrait.gif", alt: "Pixel portrait of Nakul", portrait: true,
      album: { title: "Playboi Carti", artist: "Playboi Carti", spine: "images/spines/playboi-carti.jpg" },
      desc: "Computer Engineering student at UNSW. I build webapps, embedded things and Arduino projects.",
      built: [
        "Languages: Python, C, Swift, JavaScript, TypeScript, Lua, Assembly"
      ],
      links: [
        ["github", "https://github.com/n4kulr"],
        ["linkedin", "https://www.linkedin.com/in/nakul-rejeesh-a5498736b/"],
        ["email", "mailto:nakulrejeesh2005@gmail.com"]
      ],
      tags: []
    }
  ];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // ---------- spines ----------
  var buttons = CDS.map(function (cd, i) {
    var b = el("button", "cd");
    b.type = "button";
    b.id = "cd-" + cd.id;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", "cd-detail");
    b.setAttribute("aria-label", cd.name + " (" + cd.album.title + ", " + cd.album.artist + ")");
    b.title = cd.name;
    var spine = el("img");
    spine.src = cd.album.spine;
    spine.alt = "";
    spine.draggable = false;
    b.appendChild(spine);
    b.addEventListener("click", function () { select(i, true); });
    b.addEventListener("keydown", function (e) {
      var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? CDS.length - 1 : -1;
      if (j < 0 || j >= CDS.length) return;
      e.preventDefault();
      select(j, true);
      buttons[j].focus();
    });
    row.appendChild(b);
    return b;
  });

  // ---------- hover label ----------
  // only where the rack isn't a scroller; elsewhere the browser's own title tooltip does the job
  if (window.matchMedia("(hover: hover)").matches) (function () {
    var tip = el("div", "cd-tip");
    tip.setAttribute("aria-hidden", "true");
    row.appendChild(tip);
    var over = null, x = 0, last = 0, raf = 0;
    function frame(now) {
      // follow the CD every frame, since the rack itself moves when one is opened
      var to = over.offsetLeft + over.offsetWidth / 2 - tip.offsetWidth / 2;
      var min = 8 - row.getBoundingClientRect().left;
      to = Math.max(min, to);
      x = last && !still.matches ? to + (x - to) * Math.exp(-(now - last) / 55) : to;
      last = now;
      tip.style.transform = "translateX(" + x.toFixed(2) + "px)";
      raf = requestAnimationFrame(frame);
    }
    function hide() {
      if (over) over.title = CDS[buttons.indexOf(over)].name;
      over = null;
      last = 0;
      cancelAnimationFrame(raf);
      raf = 0;
      tip.classList.remove("is-on");
    }
    row.addEventListener("pointerover", function (e) {
      var b = e.target.closest(".cd");
      if (!b || b === over || e.pointerType === "touch" || !wide.matches) return;
      if (over) over.title = CDS[buttons.indexOf(over)].name;
      over = b;
      b.removeAttribute("title");
      tip.textContent = CDS[buttons.indexOf(b)].name;
      tip.classList.add("is-on");
      if (!raf) raf = requestAnimationFrame(frame);
    });
    row.addEventListener("pointerleave", hide);
  })();

  // ---------- dither reveal ----------
  // the screenshot arrives as coarse 1-bit dots, then finer ones, then the dots drop out in dither order
  var BAYER = [0];
  for (var n = 1; n < 8; n *= 2) {
    var next = [];
    for (var by = 0; by < n * 2; by++) for (var bx = 0; bx < n * 2; bx++) {
      next.push(4 * BAYER[(by % n) * n + (bx % n)] + [0, 2, 3, 1][(by >= n ? 2 : 0) + (bx >= n ? 1 : 0)]);
    }
    BAYER = next;
  }
  function ditherIn(shot, img) {
    if (still.matches || !img.decode) return;
    shot.classList.add("is-hidden");
    img.decode().then(function () {
      if (!shot.isConnected) return;
      var c = el("canvas"), g = c.getContext("2d", { willReadFrequently: true });
      function dots(w) {
        var h = Math.round(w * img.naturalHeight / img.naturalWidth);
        c.width = w;
        c.height = h;
        g.drawImage(img, 0, 0, w, h);
        var d = g.getImageData(0, 0, w, h), p = d.data, lum = [];
        for (var i = 0; i < p.length; i += 4) lum.push(p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11);
        // stretch the contrast so dark screenshots still read
        var s = lum.slice().sort(function (a, b) { return a - b; });
        var lo = s[Math.floor(s.length * 0.02)], hi = Math.max(lo + 1, s[Math.floor(s.length * 0.98)]);
        lum.forEach(function (l, k) {
          var on = (l - lo) / (hi - lo) > (BAYER[((k / w | 0) % 8) * 8 + (k % w) % 8] + 0.5) / 64;
          p[k * 4] = p[k * 4 + 1] = p[k * 4 + 2] = on ? 245 : 17;
          p[k * 4 + 3] = 255;
        });
        g.putImageData(d, 0, 0);
        return d;
      }
      var d = dots(80), step = 0, t0 = performance.now();
      shot.appendChild(c);
      shot.classList.remove("is-hidden");
      requestAnimationFrame(function tick(now) {
        if (!shot.isConnected) return;
        var t = now - t0;
        if (t > 200 && step === 0) { d = dots(160); step = 1; }
        if (t > 400) {
          var cut = (t - 400) / 400 * 64;
          if (cut >= 64) { c.remove(); return; }
          for (var k = 0, w = c.width; k < d.data.length / 4; k++) {
            if (BAYER[((k / w | 0) % 8) * 8 + (k % w) % 8] < cut) d.data[k * 4 + 3] = 0;
          }
          g.putImageData(d, 0, 0);
        }
        requestAnimationFrame(tick);
      });
    }).catch(function () {
      shot.classList.remove("is-hidden");
      var c = shot.querySelector("canvas");
      if (c) c.remove();
    });
  }

  // ---------- detail ----------
  function render(cd, i) {
    detail.textContent = "";
    detail.setAttribute("aria-labelledby", "cd-" + cd.id);

    var info = el("div", "cd-info");
    info.appendChild(el("p", "cd-kicker", "track " + pad(i + 1) + (cd.course ? " · " + cd.course : "") + (cd.year ? " · " + cd.year : "")));
    info.appendChild(el("h3", "cd-title", cd.name));

    var shot = el("div", "cd-shot" + (cd.portrait ? " is-portrait" : ""));
    var img = el("img");
    img.src = cd.image;
    img.alt = cd.alt;
    shot.appendChild(img);
    info.appendChild(shot);
    if (!cd.portrait) ditherIn(shot, img);

    info.appendChild(el("p", "cd-desc", cd.desc));
    if (cd.why) {
      info.appendChild(el("p", "cd-sub", "why i made it"));
      info.appendChild(el("p", "cd-desc cd-why", cd.why));
    }
    if (cd.built) {
      if (!cd.about) info.appendChild(el("p", "cd-sub", "what i built"));
      var ul = el("ul", "cd-built");
      cd.built.forEach(function (t) { ul.appendChild(el("li", null, t)); });
      info.appendChild(ul);
    }
    if (cd.tags.length) {
      var tags = el("div", "project-tags cd-tags");
      cd.tags.forEach(function (t) { tags.appendChild(el("span", null, t)); });
      info.appendChild(tags);
    }
    var links = cd.links || (cd.link ? [[cd.link.replace(/^https?:\/\//, "").replace(/\/$/, "") + " →", cd.link]] : []);
    if (links.length) {
      var lw = el("div", "cd-links");
      links.forEach(function (l) {
        var a = el("a", "cd-link", l[0]);
        a.href = l[1];
        if (!/^mailto:/.test(l[1])) { a.target = "_blank"; a.rel = "noopener"; }
        lw.appendChild(a);
      });
      info.appendChild(lw);
    }

    detail.appendChild(info);
    detail.classList.remove("is-open");
    void detail.offsetWidth;
    detail.classList.add("is-open");
  }

  var current = -1;

  // ---------- phone lines ----------
  var lines = (function () {
    var N = CDS.length, T = 28, RATIO = 10;
    var veil = el("div", "lines-veil"), box = el("div", "lines"), tip = el("div", "cd-tip");
    box.tabIndex = 0;
    box.setAttribute("role", "slider");
    box.setAttribute("aria-label", "Switch project");
    box.setAttribute("aria-orientation", "vertical");
    box.setAttribute("aria-valuemin", 1);
    box.setAttribute("aria-valuemax", N);
    var items = CDS.map(function (cd) {
      var line = el("i"), img = el("img");
      img.src = cd.album.spine;
      img.alt = "";
      img.draggable = false;
      box.appendChild(line);
      box.appendChild(img);
      return { line: line, img: img };
    });
    box.appendChild(tip);
    shelf.appendChild(veil);
    shelf.appendChild(box);

    var pitch = 16, top = 0;
    var held = false, finger = 0, k = 0, f = 0, raf = 0, last = 0, timer = 0;

    function layout() {
      pitch = Math.min(18, window.innerHeight * 0.6 / N);
      top = (window.innerHeight - pitch * N) / 2;
      box.style.top = top + "px";
      box.style.height = pitch * N + "px";
      var im = items[0].img;
      if (im.naturalWidth) RATIO = im.naturalHeight / im.naturalWidth;
      T = Math.min(30, (window.innerWidth - 76) / RATIO); // thickest a CD gets, so its whole length fits
      items.forEach(function (o) { o.img.style.width = T + "px"; o.img.style.height = T * RATIO + "px"; });
      draw();
    }
    function draw() {
      // k: 0 = lines, 1 = CDs. f: which CD is under the thumb, as a fraction
      var thick = [], c = [0];
      for (var i = 0; i < N; i++) {
        var d = i - f;
        thick.push(9 + (T - 9) * Math.exp(-d * d / 1.3));
        if (i) c.push(c[i - 1] + (thick[i - 1] + thick[i]) / 2 + 3 + 24 * Math.max(0, 1 - Math.abs(i - 1 - f)));
      }
      var lo = Math.floor(f), hi = Math.min(N - 1, lo + 1), mid = c[lo] + (c[hi] - c[lo]) * (f - lo);
      // keep the big CD on the thumb, but never let the stack run off the screen
      var at = finger - top;
      at = Math.max(at, 70 - top + mid);
      at = Math.min(at, window.innerHeight - 50 - top - (c[N - 1] - mid));
      var on = Math.round(f);
      items.forEach(function (o, i) {
        var rest = (i + 0.5) * pitch, y = rest + (at + c[i] - mid - rest) * k;
        var near = Math.exp(-(i - f) * (i - f) / 1.3), s = thick[i] / T;
        var x = 14 + 34 * near * k;
        var len = i === current ? 1 : 0.55;
        o.line.style.transform = "translate(" + x + "px," + (y - 1) + "px) scaleX(" + (len + 2 * k) + ")";
        o.line.style.opacity = (i === current ? 1 : 0.35) * Math.max(0, 1 - k * 2);
        o.img.style.transform = "translate(" + x + "px," + (y + thick[i] / 2) + "px) rotate(-90deg) scale(" + s + "," + s * (0.2 + 0.8 * k) + ")";
        o.img.style.opacity = Math.min(1, k * 2);
        if (i === on) {
          tip.style.transform = "translate(" + x + "px," + (y + thick[i] / 2 + 4) + "px)";
          tip.style.opacity = Math.max(0, k * 2 - 1);
          if (tip.textContent !== CDS[i].name) tip.textContent = CDS[i].name;
        }
      });
      veil.style.opacity = 0.9 * k;
    }
    function frame(now) {
      var dt = Math.min(50, now - last), e = still.matches ? 0 : Math.exp(-dt / 45);
      last = now;
      var tk = held ? 1 : 0, tf = held ? want() : Math.max(0, current);
      k = tk + (k - tk) * e;
      f = tf + (f - tf) * e;
      if (Math.abs(k - tk) < 0.002 && Math.abs(f - tf) < 0.002) { k = tk; f = tf; raf = 0; }
      else raf = requestAnimationFrame(frame);
      draw();
    }
    function run() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function want() { return Math.max(0, Math.min(N - 1, (finger - top) / pitch - 0.5)); }
    function pick(now) {
      var i = Math.round(want());
      clearTimeout(timer);
      if (i === current) return;
      if (now) select(i, true);
      else timer = setTimeout(function () { select(i, true); }, 70); // don't load every project on a fast swipe
    }
    box.addEventListener("pointerdown", function (e) {
      if (!e.isPrimary) return;
      e.preventDefault();
      box.setPointerCapture(e.pointerId);
      held = true;
      finger = e.clientY;
      if (k < 0.01) f = want();
      pick(false);
      run();
    });
    box.addEventListener("pointermove", function (e) {
      if (!held || !e.isPrimary) return;
      var was = Math.round(want());
      finger = e.clientY;
      if (Math.round(want()) !== was) {
        if (navigator.vibrate) navigator.vibrate(4);
        pick(false);
      }
      run();
    });
    function up(e) {
      if (!held || !e.isPrimary) return;
      held = false;
      pick(true);
      run();
    }
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    box.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    box.addEventListener("keydown", function (e) {
      var j = current + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0);
      if (j === current || j < 0 || j >= N) return;
      e.preventDefault();
      select(j, true);
    });
    window.addEventListener("resize", layout);
    items[0].img.addEventListener("load", layout);
    layout();
    return {
      sync: function () {
        box.setAttribute("aria-valuenow", current + 1);
        box.setAttribute("aria-valuetext", CDS[current].name);
        run();
        if (!held) draw();
      }
    };
  })();
  function centre() {
    // the rack squeezes up while a CD is open, so measure it at its closed size (34px CDs, 10px gaps)
    var off = Math.max(0, (shelf.clientWidth - (CDS.length * 44 - 2)) / 2);
    shelf.style.setProperty("--centre", off + "px");
  }
  function close() {
    current = -1;
    shelf.classList.remove("is-open");
    back.hidden = true;
    pushed = false;
    buttons.forEach(function (b, j) {
      b.classList.remove("is-selected");
      b.setAttribute("aria-selected", "false");
      b.tabIndex = j === 0 ? 0 : -1;
    });
    detail.textContent = "";
    history.replaceState(null, "", location.pathname);
  }
  function select(i, fromUser) {
    if (i === current) {
      if (fromUser && wide.matches) close(); // clicking the open CD again puts it back
      return;
    }
    var opening = current < 0;
    current = i;
    shelf.classList.add("is-open");
    back.hidden = false;
    lines.sync();
    buttons.forEach(function (b, j) {
      var on = j === i;
      b.classList.toggle("is-selected", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    render(CDS[i], i);
    var r = buttons[i].getBoundingClientRect(), rr = row.getBoundingClientRect();
    if (r.left < rr.left || r.right > rr.right) row.scrollTo({ left: row.scrollLeft + (r.left + r.width / 2) - (rr.left + rr.width / 2), behavior: fromUser ? "smooth" : "auto" });
    if (fromUser) {
      // phone: opening a CD is a step you can swipe back from
      if (phone.matches && opening) { history.pushState(null, "", "#" + CDS[i].id); pushed = true; }
      else history.replaceState(null, "", "#" + CDS[i].id);
      if (phone.matches) { window.scrollTo(0, 0); return; }
      // phone: glide down to the project, unless its top is already on screen
      if (!wide.matches) {
        var top = detail.getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight * 0.6) detail.scrollIntoView({ block: "start", behavior: "smooth" });
      }
    }
  }

  centre();
  window.addEventListener("resize", centre);
  if (wide.addEventListener) wide.addEventListener("change", centre);

  back.addEventListener("click", function () { if (pushed) history.back(); else close(); });
  window.addEventListener("popstate", function () { if (phone.matches && current >= 0 && !location.hash) close(); });

  var start = wide.matches || phone.matches ? -1 : 0;
  if (location.hash) {
    var k = CDS.findIndex(function (cd) { return "#" + cd.id === location.hash; });
    if (k >= 0) start = k;
  }
  if (start >= 0) select(start, false);
  else buttons[0].tabIndex = 0;
  // let the first layout settle before the rack is allowed to animate
  requestAnimationFrame(function () { shelf.classList.add("is-ready"); });
})();
