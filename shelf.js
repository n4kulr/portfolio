// CD shelf for the projects page: a row of jewel-case spines. Picking one slides it up and shows the project.
(function () {
  var row = document.getElementById("shelf-row");
  var detail = document.getElementById("cd-detail");
  if (!row || !detail) return;
  var shelf = row.parentElement;
  // PC: the rack starts centred; picking a CD slides it left and opens the project beside it
  var wide = window.matchMedia("(min-width: 1060px)");
  var phone = window.matchMedia("(max-width: 600px)");
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");

  var CDS = [
    {
      id: "guessify", name: "Guessify",
      short: "Guess the song from a few seconds",
      link: "https://guessify.uk",
      image: "images/guessify-demo.jpg", alt: "Guessify gameplay preview",
      album: { title: "Blonde", artist: "Frank Ocean", spine: "images/spines/blonde.jpg" },
      desc: "Hear a few seconds of a song, name it before the timer runs out. Play solo, in a party room, or online against other people.",
      why: "i used to play guess-the-song games all the time as a kid, so this is my take on one. it's still my favourite kind of game.",
      tags: ["React", "Vite", "JavaScript", "PartyKit", "Cloudflare Workers", "Vercel"]
    },
    {
      id: "truffle", name: "Truffle",
      short: "A true shuffle for Spotify playlists",
      link: "https://shufflify-rho.vercel.app",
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
      id: "drawmethis", name: "drawmethis",
      short: "Draw something, send it to Discord",
      link: "https://drawmethis.vercel.app/",
      image: "images/drawmethis-demo.jpg", alt: "drawmethis with a cat drawn on the canvas",
      album: { title: "Who Really Cares", artist: "TV Girl", spine: "images/spines/who-really-cares.jpg" },
      desc: "Sketch something in the browser, hit send, and it drops straight into a Discord channel.",
      why: "made so me and my friends could mess around sending each other drawings. no accounts, no app, just draw and send.",
      tags: ["React", "Vite", "GSAP", "Framer Motion", "Discord"]
    },
    {
      id: "ipod-black-hole", name: "iPod nano + black hole",
      short: "Two 3D scenes in the browser",
      image: "images/ipod-demo.jpg", alt: "3D iPod nano taken apart, with its parts floating in a row",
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
      id: "outliner", name: "Outliner",
      short: "UNSW course outlines on one calendar",
      link: "https://outliner-vert.vercel.app",
      image: "images/outliner-demo.jpg", alt: "Outliner month calendar with the course outline drop panel",
      album: { title: "Gemini Rights", artist: "Steve Lacy", spine: "images/spines/gemini-rights.jpg" },
      desc: "Drop in your UNSW course outlines and every assessment lands on one calendar, with week numbers worked out and an export to Google, Apple or Outlook.",
      why: "started as practice for AI automation, then turned out to be useful for real once i started my internship.",
      tags: ["Next.js", "TypeScript", "React", "Tailwind CSS", "PDF parsing", "iCal"]
    },
    {
      id: "compengsoc", name: "CompEngSoc",
      short: "UNSW's Computer Engineering Society site",
      link: "https://compengsoc.vercel.app",
      image: "images/compengsoc-demo.jpg", alt: "CompEngSoc home page with a clickable 4-bit counter board",
      album: { title: "Graduation", artist: "Kanye West", spine: "images/spines/graduation.jpg" },
      desc: "The website for UNSW's Computer Engineering Society, with a working 4-bit counter board on the front page. A team project, still in progress.",
      tags: ["Next.js", "TypeScript", "React", "Three.js", "GSAP", "Sanity"]
    },
    {
      id: "hitthatbeat", name: "hitthatbeat",
      short: "Play any song as a rhythm game",
      link: "https://hitthatbeat.vercel.app",
      image: "images/hitthatbeat-demo.jpg", alt: "hitthatbeat main menu",
      album: { title: "Speak Now", artist: "Taylor Swift", spine: "images/spines/speak-now.jpg" },
      desc: "Drop in any song and play it as a four-lane rhythm game, with charts from easy to expert built straight from the audio.",
      why: "made for my sister. she loves rhythm games like RoBeats on Roblox, so now any song she likes can be one.",
      tags: ["TypeScript", "Vite", "Vercel"]
    },
    {
      id: "sayvit", name: "Sayvit",
      short: "An iOS inbox for links and notes",
      link: "https://github.com/n4kulr/sayvit",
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
      id: "linkedout", name: "LinkedOut",
      short: "A social network for failures",
      link: "https://linkedout-iota.vercel.app/",
      image: "images/linkedout-demo.jpg", alt: "LinkedOut feed of failure posts",
      album: { title: "Die Lit", artist: "Playboi Carti", spine: "images/spines/die-lit.jpg" },
      desc: "A social network for failures and rejections.",
      why: "built with a team at UNSW's 2025 Terrible Ideas Hackathon, where the brief is to make a bad idea as well as you can. we flipped linkedin upside down and it won.",
      tags: ["Node.js", "Express", "PostgreSQL", "JavaScript", "Vercel"]
    },
    {
      id: "screno", name: "Screno",
      short: "Makes your phone boring while you focus",
      image: "images/screno-demo.jpg", alt: "Screno home screen on an iPhone",
      album: { title: "reputation", artist: "Taylor Swift", spine: "images/spines/reputation.jpg" },
      desc: "An iOS screen-time app that makes your phone boring by turning it black and white during focus sessions. Still in progress.",
      tags: ["Swift", "SwiftUI", "Screen Time API", "Shortcuts", "iOS"]
    },
    {
      id: "fotos", name: "fotos",
      short: "A private photo and video gallery",
      link: "https://manjumedia.vercel.app",
      image: "images/fotos-demo.jpg", alt: "fotos album on a phone",
      album: { title: "Whole Lotta Red", artist: "Playboi Carti", spine: "images/spines/whole-lotta-red.jpg" },
      desc: "A private photo and video gallery that installs like an app, hidden behind a passcode lock screen.",
      why: "made for my mum, so all our family photos are in one place and she can open them whenever she wants.",
      tags: ["JavaScript", "PWA", "Cloudflare Workers", "sharp"]
    },
    {
      id: "bloo", name: "bloo",
      short: "A tiny Mac app for yt-dlp",
      link: "https://github.com/n4kulr/bloo",
      image: "images/bloo-demo.jpg", alt: "bloo download window on a Mac",
      album: { title: "BALLADS 1", artist: "Joji", spine: "images/spines/ballads-1.jpg" },
      desc: "A tiny native Mac app for yt-dlp. Paste a link, pick a quality, download.",
      tags: ["Python", "Cocoa", "yt-dlp", "macOS"]
    },
    {
      id: "cool-finds", name: "Cool finds",
      short: "Good things from around the internet",
      link: "https://cool-finds-flame.vercel.app",
      image: "images/cool-finds-demo.jpg", alt: "Cool finds category grid with dithered artwork",
      album: { title: "Lover", artist: "Taylor Swift", spine: "images/spines/lover.jpg" },
      desc: "My collection of good things from around the internet: art, UI, motion, type, games and code.",
      tags: ["JavaScript", "HTML", "CSS", "Python"]
    },
    {
      id: "secure-gate", name: "Secure Gate",
      short: "Card and keypad access on an STM32",
      year: "2026", course: "DESN2000",
      image: "images/secure-gate-dither.png", alt: "Dithered station ticket gates, one lane closed and one open",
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
      id: "toohak", name: "Toohak",
      short: "A Kahoot-style quiz app",
      year: "2025", course: "COMP1531",
      image: "images/toohak-dither.png", alt: "Dithered triangle, diamond, circle and square cut like gems",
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
      id: "gitavadi", name: "Gitavadi",
      short: "The Bhagavad Gita on iOS",
      year: "2025",
      image: "images/gitavadi-dither.png", alt: "Dithered flowers and leaves",
      album: { title: "WRLD ON DRUGS", artist: "Future & Juice WRLD", spine: "images/spines/wrld-on-drugs.jpg" },
      desc: "A native iOS reader for all 18 chapters and 700 verses of the Bhagavad Gita.",
      why: "made for my mum again. she's religious and reads the Gita, so i built her a clean, simple way to read it on her phone. it was also my first proper go at Swift.",
      tags: ["Swift", "SwiftUI", "iOS"]
    },
    {
      id: "fire-rescue-robot", name: "Fire Rescue Robot",
      short: "An Arduino robot that picks up targets",
      year: "2024", course: "DESN1000",
      image: "images/fire-rescue-dither.png", alt: "Dithered flames",
      album: { title: "Eternal Atake", artist: "Lil Uzi Vert", spine: "images/spines/eternal-atake.jpg" },
      desc: "A first-year Arduino robot that finds a target with light sensors, drives up on servos and grabs it with an arm.",
      built: [
        "One of my first hardware builds",
        "Team effort on the wiring, the mechanical design, and getting the pickup to actually grab"
      ],
      tags: ["Arduino", "C", "Sensors", "Servo Motors"]
    },
    {
      id: "about", name: "about me",
      short: "Computer Engineering at UNSW",
      about: true,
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

  // ---------- halftone reveal ----------
  // the picture shows through rows of round dots that grow, corner to corner, until they join up
  function halftoneIn(shot, img) {
    if (still.matches || !img.decode) return;
    shot.classList.add("is-hidden");
    img.decode().then(function () {
      if (!shot.isConnected) return;
      var c = el("canvas"), g = c.getContext("2d");
      var w = shot.clientWidth, h = shot.clientHeight, q = Math.min(2, window.devicePixelRatio || 1);
      var gap = 9, ms = 800, t0 = 0;
      c.width = w * q;
      c.height = h * q;
      g.scale(q, q);
      function draw(t) {
        var grow = (t < 0.5 ? 2 * t * t : 1 - Math.pow(2 - 2 * t, 2) / 2) * 1.6;
        g.globalCompositeOperation = "source-over";
        g.fillStyle = "#fff";
        g.fillRect(0, 0, w, h);
        g.globalCompositeOperation = "destination-out";
        g.beginPath();
        for (var j = 0, y = 0; y < h + gap; y += gap / 2, j++) {
          for (var x = j % 2 ? gap / 2 : 0; x < w + gap; x += gap) {
            var r = Math.min(1, Math.max(0, grow - (x / w + y / h) * 0.3)) * gap * 0.56;
            if (r > 0.2) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); }
          }
        }
        g.fill();
      }
      draw(0);
      shot.appendChild(c);
      shot.classList.remove("is-hidden");
      requestAnimationFrame(function tick(now) {
        if (!shot.isConnected) return;
        t0 = t0 || now;
        var t = (now - t0) / ms;
        if (t >= 1) { c.remove(); return; }
        draw(t);
        requestAnimationFrame(tick);
      });
    }).catch(function () { shot.classList.remove("is-hidden"); });
  }

  // ---------- detail ----------
  function render(cd, i, dragging) {
    detail.textContent = "";
    detail.setAttribute("aria-labelledby", "cd-" + cd.id);

    var info = el("div", "cd-info");
    info.appendChild(el("p", "cd-kicker", "track " + pad(i + 1) + (cd.course ? " · " + cd.course : "") + (cd.year ? " · " + cd.year : "")));
    info.appendChild(el("h3", "cd-title", cd.name));

    var shot = el("div", "cd-shot" + (cd.portrait ? " is-portrait" : ""));
    var img = el("img");
    if (dragging) img.decoding = "sync";
    img.src = cd.image;
    img.alt = cd.alt;
    shot.appendChild(img);
    info.appendChild(shot);
    if (!cd.portrait && !dragging) halftoneIn(shot, img);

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
    if (dragging) return; // no entrance animation while flicking through
    void detail.offsetWidth;
    detail.classList.add("is-open");
  }

  var current = -1;

  // ---------- lines ----------
  // a line per project on the left edge: on PC while a CD is open, elsewhere once the rack has scrolled away.
  // hold and drag to flick through the projects, which open as you pass them. mouse: hovering shows the names
  var lines = (function () {
    var N = CDS.length;
    var box = el("div", "lines"), tip = el("div", "cd-tip");
    box.tabIndex = 0;
    box.setAttribute("role", "slider");
    box.setAttribute("aria-label", "Switch project");
    box.setAttribute("aria-orientation", "vertical");
    box.setAttribute("aria-valuemin", 1);
    box.setAttribute("aria-valuemax", N);
    var items = CDS.map(function () { return box.appendChild(el("i")); });
    var tipName = tip.appendChild(el("b")), tipShort = tip.appendChild(el("span"));
    box.appendChild(tip);
    shelf.appendChild(box);

    var pitch = 16, top = 0, held = false, hover = false, finger = 0, inset = 6, loaded = false;
    var k = 0, f = 0, raf = 0, last = 0; // k: how far held, f: which line is under the thumb

    function layout() {
      pitch = Math.min(14, window.innerHeight * 0.6 / N);
      top = (window.innerHeight - pitch * N) / 2;
      inset = phone.matches ? 6 : 16;
      box.style.top = top + "px";
      box.style.height = pitch * N + "px";
      show();
      draw();
    }
    function show() {
      if (!held) box.classList.toggle("is-on", current >= 0 && (wide.matches || row.getBoundingClientRect().bottom < top));
    }
    // line length by distance from the thumb: 24, 16, 10, then 8px
    var LEN = [24, 16, 10, 8];
    function length(d) {
      var a = Math.min(3, Math.floor(d)), b = Math.min(3, a + 1);
      return LEN[a] + (LEN[b] - LEN[a]) * (d - a);
    }
    function draw() {
      var on = Math.round(f);
      items.forEach(function (line, i) {
        var len = 8 + (length(Math.abs(i - f)) - 8) * k;
        line.style.transform = "translate(" + inset + "px," + ((i + 0.5) * pitch - 1) + "px) scaleX(" + len / 24 + ")";
        line.style.opacity = i === current || (k > 0.5 && i === on) ? 1 : 0.35;
      });
      if (tipName.textContent !== CDS[on].name) {
        tipName.textContent = CDS[on].name;
        tipShort.textContent = CDS[on].short;
      }
      tip.style.transform = "translate(" + (inset + (hover ? 28 : 44) + 10 * k) + "px," + ((f + 0.5) * pitch) + "px) translateY(-50%)";
      tip.style.opacity = k;
    }
    function want() { return Math.max(0, Math.min(N - 1, (finger - top) / pitch - 0.5)); }
    function frame(now) {
      var e = still.matches ? 0 : Math.exp(-Math.min(50, now - last) / 40);
      last = now;
      var tk = held || hover ? 1 : 0, tf = want();
      k = tk + (k - tk) * e;
      f = tf + (f - tf) * e;
      if (Math.abs(k - tk) < 0.002 && Math.abs(f - tf) < 0.002) { k = tk; f = tf; raf = 0; }
      else raf = requestAnimationFrame(frame);
      draw();
    }
    function run() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }

    box.addEventListener("pointerdown", function (e) {
      if (!e.isPrimary) return;
      e.preventDefault();
      box.setPointerCapture(e.pointerId);
      held = true;
      finger = e.clientY;
      if (k < 0.01) f = want();
      if (!loaded) { loaded = true; CDS.forEach(function (cd) { new Image().src = cd.image; }); }
      detail.setAttribute("aria-busy", "true");
      select(Math.round(want()), true, true);
      run();
    });
    box.addEventListener("pointermove", function (e) {
      if (e.pointerType === "mouse" && !hover) { hover = true; if (k < 0.01) { finger = e.clientY; f = want(); } }
      if (!(held || hover) || !e.isPrimary) return;
      finger = e.clientY;
      var on = Math.round(want());
      if (held && on !== current) {
        select(on, true, true, true);
        if (navigator.vibrate) navigator.vibrate(4);
      }
      run();
    });
    function up(e) {
      if (!held || !e.isPrimary) return;
      held = false;
      detail.removeAttribute("aria-busy");
      history.replaceState(null, "", "#" + CDS[current].id);
      show();
      run();
    }
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    box.addEventListener("pointerleave", function () { hover = false; run(); });
    box.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    box.addEventListener("keydown", function (e) {
      var j = current + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0);
      if (j === current || j < 0 || j >= N) return;
      e.preventDefault();
      select(j, true, true);
    });
    window.addEventListener("resize", layout);
    window.addEventListener("scroll", show, { passive: true });
    layout();
    return {
      hide: show,
      sync: function () {
        box.setAttribute("aria-valuenow", current + 1);
        box.setAttribute("aria-valuetext", CDS[current].name);
        show();
        draw();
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
    lines.hide();
    shelf.classList.remove("is-open");
    buttons.forEach(function (b, j) {
      b.classList.remove("is-selected");
      b.setAttribute("aria-selected", "false");
      b.tabIndex = j === 0 ? 0 : -1;
    });
    detail.textContent = "";
    history.replaceState(null, "", location.pathname);
  }
  function select(i, fromUser, fromLines, dragging) {
    if (i === current) {
      if (fromLines) return;
      if (fromUser && wide.matches) close(); // clicking the open CD again puts it back
      else if (fromUser && phone.matches) detail.scrollIntoView({ block: "start", behavior: "smooth" });
      return;
    }
    current = i;
    shelf.classList.add("is-open");
    lines.sync();
    buttons.forEach(function (b, j) {
      var on = j === i;
      b.classList.toggle("is-selected", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    render(CDS[i], i, dragging);
    var r = buttons[i].getBoundingClientRect(), rr = row.getBoundingClientRect();
    if (r.left < rr.left || r.right > rr.right) row.scrollTo({ left: row.scrollLeft + (r.left + r.width / 2) - (rr.left + rr.width / 2), behavior: fromUser && !dragging ? "smooth" : "auto" });
    if (fromUser) {
      // Safari limits how often the address can change, so a drag sets it once, on release
      if (!dragging) history.replaceState(null, "", "#" + CDS[i].id);
      // phone: glide down to the project, unless its top is already on screen
      if (fromLines) { if (!wide.matches || detail.getBoundingClientRect().top < 0) detail.scrollIntoView({ block: "start" }); }
      else if (!wide.matches) {
        var top = detail.getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight * 0.6) detail.scrollIntoView({ block: "start", behavior: "smooth" });
      }
    }
  }

  centre();
  window.addEventListener("resize", centre);
  if (wide.addEventListener) wide.addEventListener("change", centre);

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
