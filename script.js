(function () {
  "use strict";

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==========================================================================
     1. 3D CODE ARCHITECTURE & SCROLL CAMERA UNIVERSE
     - Scene 1: 3D Kinetic Code Helix + Perspective Cyber Floor (No generic planet)
     - Scene 2: Glowing 3D Python Pathway + 12 Milestone Arches (W1-W12)
     - Scene 3: 3D Algorithm Constellation synced with DSA Lab
     - Scene 4: 7 Concentric Orbital Time Rings
     - Scene 5-6: Golden-Blue Dawn Horizon & Sunbeams
     ========================================================================== */
  function initCodeUniverse() {
    var canvas = document.getElementById("universe-canvas");
    if (!canvas || !canvas.getContext) {
      return { setFocusedTopic: function () {}, triggerPulse: function () {} };
    }

    var ctx = canvas.getContext("2d");
    var width = 0;
    var height = 0;

    var state = {
      scrollProgress: 0,
      targetScroll: 0,
      mouseX: 0,
      mouseY: 0,
      focusedTopic: "Arrays",
      pulseEnergy: 0,
      time: 0
    };

    if (!prefersReducedMotion) {
      document.addEventListener("mousemove", function (e) {
        state.mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        state.mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      });
    }

    function updateScroll() {
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      state.targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    }

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function project(wx, wy, wz, camX, camY, camZ) {
      var dz = camZ - wz;
      if (dz <= 0.8) return null;
      var fov = Math.min(width, height) * 0.9;
      var scale = fov / dz;
      return {
        x: width * 0.5 + (wx - camX) * scale,
        y: height * 0.48 - (wy - camY) * scale,
        scale: scale,
        dz: dz
      };
    }

    // 3D Starfield + Code Glyphs
    var glyphs = ["def", "for", "return", "yield", "O(n)", "[]", "{}"];
    var stars = [];
    for (var s = 0; s < 220; s++) {
      stars.push({
        x: (Math.random() - 0.5) * 58,
        y: (Math.random() - 0.5) * 32,
        z: -Math.random() * 210,
        size: Math.random() * 2 + 0.7,
        glyph: s % 12 === 0 ? glyphs[s % glyphs.length] : null
      });
    }

    // 3D Pathway Points (z = -14 to -86)
    var pathway = [];
    for (var p = 0; p <= 70; p++) {
      var pz = -14 - p * 1.05;
      pathway.push({
        x: Math.sin(pz * 0.08) * 3.4,
        y: -2.4 + Math.cos(pz * 0.05) * 0.45,
        z: pz
      });
    }

    // 3D DSA Nodes (z around -106)
    var dsaTopics = [
      "Arrays", "Strings", "Searching", "Sorting",
      "Linked Lists", "Stacks", "Queues", "Recursion",
      "Trees", "Graphs", "Hashing", "Dynamic Programming"
    ];
    var dsaLinks = {
      "Arrays": ["Strings", "Searching", "Sorting", "Hashing", "Dynamic Programming"],
      "Strings": ["Arrays", "Hashing", "Recursion", "Dynamic Programming"],
      "Searching": ["Arrays", "Sorting", "Trees", "Graphs"],
      "Sorting": ["Arrays", "Searching", "Recursion"],
      "Linked Lists": ["Stacks", "Queues", "Recursion"],
      "Stacks": ["Linked Lists", "Recursion", "Trees", "Graphs"],
      "Queues": ["Linked Lists", "Trees", "Graphs"],
      "Recursion": ["Sorting", "Linked Lists", "Stacks", "Trees", "Dynamic Programming"],
      "Trees": ["Searching", "Stacks", "Queues", "Recursion", "Graphs"],
      "Graphs": ["Searching", "Stacks", "Queues", "Trees", "Dynamic Programming"],
      "Hashing": ["Arrays", "Strings", "Dynamic Programming"],
      "Dynamic Programming": ["Arrays", "Strings", "Recursion", "Graphs", "Hashing"]
    };
    var dsaNodes = dsaTopics.map(function (name, idx) {
      var a = (idx / dsaTopics.length) * Math.PI * 2;
      return { name: name, bx: Math.cos(a) * 7, by: Math.sin(a) * 4, bz: Math.sin(a * 2) * 7 };
    });

    function render() {
      state.scrollProgress = prefersReducedMotion
        ? state.targetScroll
        : lerp(state.scrollProgress, state.targetScroll, 0.08);
      state.pulseEnergy = Math.max(0, state.pulseEnergy * 0.94);
      state.time += 0.016;

      var prog = state.scrollProgress;
      var camZ = lerp(6, -168, prog);
      var camX = Math.sin(camZ * 0.04) * 1.2 + state.mouseX * 0.85;
      var camY = 0.6 + state.mouseY * 0.4;

      // Sky & Horizon Transition
      var horizonMix = Math.max(0, (prog - 0.66) / 0.34);
      var bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(
        0,
        "rgb(" + Math.round(lerp(2, 10, horizonMix)) + "," +
        Math.round(lerp(5, 24, horizonMix)) + "," +
        Math.round(lerp(14, 60, horizonMix)) + ")"
      );
      bgGrad.addColorStop(
        1,
        "rgb(" + Math.round(lerp(6, 37, horizonMix)) + "," +
        Math.round(lerp(14, 99, horizonMix)) + "," +
        Math.round(lerp(36, 200, horizonMix)) + ")"
      );
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Perspective Cyber Floor Grid (Volumetric Horizon Reflection)
      var floorY = height * 0.72;
      ctx.strokeStyle = horizonMix > 0.1
        ? "rgba(252, 211, 77, " + (0.14 + horizonMix * 0.15).toFixed(2) + ")"
        : "rgba(79, 179, 240, 0.11)";
      ctx.lineWidth = 1;
      for (var gx = -10; gx <= 10; gx++) {
        ctx.beginPath();
        ctx.moveTo(width * 0.5 + gx * 28 - camX * 14, floorY);
        ctx.lineTo(width * 0.5 + gx * 185 - camX * 40, height);
        ctx.stroke();
      }
      for (var gz = 1; gz <= 6; gz++) {
        var gy = floorY + Math.pow(gz / 6, 1.7) * (height - floorY);
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Scene 5-6 Golden-Blue Horizon Glow
      if (horizonMix > 0.02) {
        var sunGrad = ctx.createRadialGradient(width * 0.5, floorY, 8, width * 0.5, floorY, width * 0.52);
        sunGrad.addColorStop(0, "rgba(253, 224, 71, " + (0.42 * horizonMix).toFixed(2) + ")");
        sunGrad.addColorStop(0.35, "rgba(245, 158, 11, " + (0.24 * horizonMix).toFixed(2) + ")");
        sunGrad.addColorStop(0.7, "rgba(79, 179, 240, " + (0.22 * horizonMix).toFixed(2) + ")");
        sunGrad.addColorStop(1, "rgba(37, 99, 235, 0)");
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // 1. Stars & 3D Code Glyphs
      ctx.font = "600 11px Consolas, monospace";
      stars.forEach(function (st) {
        var p = project(st.x, st.y, st.z, camX, camY, camZ);
        if (!p || p.dz > 130) return;
        var alpha = Math.min(1, (1 - p.dz / 130) * 0.8);
        if (st.glyph) {
          ctx.fillStyle = "rgba(79, 179, 240, " + (alpha * 0.55).toFixed(2) + ")";
          ctx.fillText(st.glyph, p.x, p.y);
        } else {
          ctx.fillStyle = "rgba(147, 197, 253, " + alpha.toFixed(2) + ")";
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.7, st.size * p.scale * 0.02), 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 2. Scene 1: 3D Kinetic Code Helix (z = -6 to -26)
      var helixSpin = prefersReducedMotion ? 0 : state.time * 0.9;
      for (var h = 0; h < 28; h++) {
        var hz = -6 - h * 0.75;
        var ha = h * 0.42 + helixSpin;
        var hr = 3.2 + state.pulseEnergy * 0.9;
        var pA = project(Math.cos(ha) * hr, Math.sin(ha) * hr + 0.5, hz, camX, camY, camZ);
        var pB = project(Math.cos(ha + Math.PI) * hr, Math.sin(ha + Math.PI) * hr + 0.5, hz, camX, camY, camZ);
        if (!pA || !pB || pA.dz > 50) continue;
        var hAlpha = Math.max(0, 1 - pA.dz / 50);

        ctx.strokeStyle = "rgba(79, 179, 240, " + (hAlpha * (0.28 + state.pulseEnergy * 0.4)).toFixed(2) + ")";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(pA.x, pA.y);
        ctx.lineTo(pB.x, pB.y);
        ctx.stroke();

        ctx.fillStyle = "rgba(79, 179, 240, " + (hAlpha * 0.85).toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(pA.x, pA.y, Math.max(2, pA.scale * 0.09), 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(252, 211, 77, " + (hAlpha * 0.8).toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(pB.x, pB.y, Math.max(2, pB.scale * 0.09), 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Scene 2: Glowing 3D Python Pathway + 12 Milestone Gates
      ctx.lineWidth = 2.8;
      for (var i = 1; i < pathway.length; i++) {
        var prev = project(pathway[i - 1].x, pathway[i - 1].y, pathway[i - 1].z, camX, camY, camZ);
        var curr = project(pathway[i].x, pathway[i].y, pathway[i].z, camX, camY, camZ);
        if (!prev || !curr || curr.dz > 95) continue;
        var pAlpha = Math.max(0.08, 1 - curr.dz / 95);
        ctx.strokeStyle = "rgba(79, 179, 240, " + (pAlpha * 0.78).toFixed(2) + ")";
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(curr.x, curr.y);
        ctx.stroke();
      }

      for (var w = 0; w < 12; w++) {
        var wz = -22 - w * 5.4;
        var wx = Math.sin(wz * 0.08) * 3.4;
        var wy = -1.6 + Math.cos(wz * 0.05) * 0.45;
        var gate = project(wx, wy, wz, camX, camY, camZ);
        if (!gate || gate.dz > 75) continue;
        var gAlpha = Math.max(0, 1 - gate.dz / 75);
        ctx.strokeStyle = "rgba(79, 179, 240, " + (gAlpha * 0.6).toFixed(2) + ")";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(gate.x, gate.y, Math.max(5, gate.scale * 0.72), 0, Math.PI * 2);
        ctx.stroke();
      }

      // 4. Scene 3: 3D Algorithm Constellation (z around -106)
      var dsaRot = prefersReducedMotion ? 0 : state.time * 0.22;
      var projectedDsa = {};
      dsaNodes.forEach(function (node) {
        var rx = node.bx * Math.cos(dsaRot) - node.bz * Math.sin(dsaRot);
        var rz = node.bx * Math.sin(dsaRot) + node.bz * Math.cos(dsaRot) - 106;
        var pn = project(rx, node.by, rz, camX, camY, camZ);
        if (pn && pn.dz < 85) projectedDsa[node.name] = pn;
      });

      var focusLinks = dsaLinks[state.focusedTopic] || [];
      Object.keys(projectedDsa).forEach(function (name) {
        var p1 = projectedDsa[name];
        (dsaLinks[name] || []).forEach(function (target) {
          var p2 = projectedDsa[target];
          if (!p2) return;
          var active = name === state.focusedTopic || target === state.focusedTopic;
          ctx.strokeStyle = active ? "rgba(79, 179, 240, 0.8)" : "rgba(148, 163, 184, 0.16)";
          ctx.lineWidth = active ? 2 : 1;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        });
      });

      Object.keys(projectedDsa).forEach(function (name) {
        var p = projectedDsa[name];
        var isFocus = name === state.focusedTopic;
        var isLinked = focusLinks.indexOf(name) !== -1;
        var rad = Math.max(3, p.scale * (isFocus ? 0.28 : isLinked ? 0.18 : 0.11));
        ctx.fillStyle = isFocus ? "#F59E0B" : isLinked ? "#4FB3F0" : "rgba(147, 197, 253, 0.5)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fill();
      });

      // 5. Scene 4: 7 Concentric Orbital Time Rings (z: -126 to -146)
      for (var d = 0; d < 7; d++) {
        var ringZ = -126 - d * 3.1;
        var rc = project(0, 0, ringZ, camX, camY, camZ);
        if (!rc || rc.dz > 65) continue;
        var rAlpha = Math.max(0, 1 - rc.dz / 65);
        var isSat = d === 5;
        var isSun = d === 6;
        ctx.strokeStyle = isSat
          ? "rgba(37, 99, 235, " + (rAlpha * 0.9).toFixed(2) + ")"
          : isSun
          ? "rgba(245, 158, 11, " + (rAlpha * 0.9).toFixed(2) + ")"
          : "rgba(79, 179, 240, " + (rAlpha * 0.45).toFixed(2) + ")";
        ctx.lineWidth = isSat || isSun ? 2.5 : 1.5;
        ctx.beginPath();
        ctx.arc(rc.x, rc.y, Math.max(10, rc.scale * 4.1), 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        window.requestAnimationFrame(render);
      }
    }

    render();

    return {
      setFocusedTopic: function (topic) {
        state.focusedTopic = topic;
        if (prefersReducedMotion) render();
      },
      triggerPulse: function () {
        state.pulseEnergy = 1;
      }
    };
  }

  function initMobileNav() {
    var toggleButton = document.getElementById("nav-toggle");
    var navMenu = document.getElementById("primary-nav");
    if (!toggleButton || !navMenu) return;

    function setMenuOpen(isOpen) {
      toggleButton.setAttribute("aria-expanded", String(isOpen));
      navMenu.classList.toggle("is-open", isOpen);
    }

    toggleButton.addEventListener("click", function () {
      var expanded = toggleButton.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        toggleButton.focus();
      }
    });
  }

  function initScrollHUD() {
    var progressBar = document.getElementById("scroll-progress-bar");
    var hudSteps = document.querySelectorAll(".hud-step");
    var scenes = document.querySelectorAll(".story-scene");

    function onScroll() {
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      if (progressBar) progressBar.style.width = pct.toFixed(1) + "%";

      var activeIdx = 0;
      var triggerY = window.innerHeight * 0.42;
      scenes.forEach(function (sec, idx) {
        if (sec.getBoundingClientRect().top <= triggerY) activeIdx = idx;
      });
      hudSteps.forEach(function (step, idx) {
        step.classList.toggle("is-active", idx === activeIdx);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initHeroStory(universe) {
    var codeEl = document.getElementById("hero-typed-code");
    var outputEl = document.getElementById("hero-exec-output");
    var statusEl = document.getElementById("hero-exec-status");
    var filenameEl = document.getElementById("hero-filename");
    var replayBtn = document.getElementById("replay-story-btn");
    var stepBtns = document.querySelectorAll(".stage-step-btn");
    var railSteps = document.querySelectorAll(".rail-step");
    if (!codeEl || !outputEl) return;

    var chapters = [
      {
        filename: "day_01_first_line.py",
        code: 'message = "Day 1: Consistency begins."\nprint(message)',
        output: "Day 1: Consistency begins. [Signal: Helix Ignited]",
        railIndex: 1
      },
      {
        filename: "days_01_to_84_habit.py",
        code: 'days_completed = sum(7 for week in range(1, 13))\nprint(f"Python Mastery: {days_completed} days")',
        output: "Python Mastery: 84 days [Signal: Pathway Unlocked]",
        railIndex: 2
      },
      {
        filename: "week_13_dsa_unlock.py",
        code: 'tracks = ["Arrays", "Trees", "Graphs", "DP"]\nprint("DSA Begins - Week 13:", ", ".join(tracks))',
        output: "DSA Begins - Week 13: Arrays, Trees, Graphs, DP",
        railIndex: 4
      }
    ];

    var timerId = null;

    function runChapter(idx) {
      if (timerId) {
        window.clearInterval(timerId);
        timerId = null;
      }
      var ch = chapters[idx] || chapters[0];
      if (filenameEl) filenameEl.textContent = ch.filename;

      stepBtns.forEach(function (btn, i) {
        btn.classList.toggle("is-active", i === idx);
      });
      railSteps.forEach(function (step, i) {
        step.classList.toggle("is-active", i <= ch.railIndex);
      });

      universe.triggerPulse();

      if (prefersReducedMotion) {
        codeEl.textContent = ch.code;
        if (statusEl) statusEl.textContent = "Executed";
        outputEl.textContent = ch.output;
        return;
      }

      codeEl.textContent = "";
      outputEl.textContent = "";
      if (statusEl) statusEl.textContent = "Writing code...";

      var pos = 0;
      timerId = window.setInterval(function () {
        pos += 2;
        codeEl.textContent = ch.code.slice(0, pos);
        if (pos >= ch.code.length) {
          window.clearInterval(timerId);
          timerId = null;
          if (statusEl) statusEl.textContent = "Executed";
          outputEl.textContent = ch.output;
          universe.triggerPulse();
        }
      }, 24);
    }

    stepBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-hero-step"), 10);
        runChapter(isNaN(idx) ? 0 : idx);
      });
    });

    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        runChapter(0);
      });
    }

    runChapter(0);
  }

  function initCurriculumWorkbench() {
    var phaseBtns = document.querySelectorAll(".phase-btn");
    var weekItems = document.querySelectorAll(".week-item");
    var tagEl = document.getElementById("inspector-week-tag");
    var titleEl = document.getElementById("inspector-week-title");
    var summaryEl = document.getElementById("inspector-week-summary");
    var codeEl = document.getElementById("inspector-week-code");
    var focusEl = document.getElementById("inspector-week-focus");
    if (!weekItems.length || !codeEl) return;

    var weekDetails = {
      "1": {
        tag: "Week 1 · Days 1–7",
        title: "Python Introduction, Setup, Variables and Data Types.",
        summary: "Configure Python cleanly and understand how integers, floats, strings, and booleans store data.",
        code: 'name = "Consistency.AI"\nday = 1\nis_active = True\nprint(type(day), name)',
        focus: "Environment setup, variable naming, and core data types."
      },
      "2": {
        tag: "Week 2 · Days 8–14",
        title: "Operators, Input, Output and Conditional Statements.",
        summary: "Take user input, apply arithmetic and logical operators, and branch program flow with if/elif/else.",
        code: 'score = int(input("Score: "))\nif score >= 80:\n    print("Strong progress")\nelse:\n    print("Keep practicing")',
        focus: "Decision-making logic and clean input/output formatting."
      },
      "3": {
        tag: "Week 3 · Days 15–21",
        title: "Loops, Nested Loops and Pattern Problems.",
        summary: "Master for and while loops, iteration control, and nested loops for visual pattern challenges.",
        code: 'for row in range(1, 5):\n    print("*" * row)',
        focus: "Loop invariants, break/continue, and grid patterns."
      },
      "4": {
        tag: "Week 4 · Days 22–28",
        title: "Functions, Parameters, Return Values and Scope.",
        summary: "Break solutions into reusable functions with clear parameters, return values, and local/global scope.",
        code: 'def square(n: int) -> int:\n    return n * n\n\nprint(square(9))',
        focus: "Modular decomposition and predictable return values."
      },
      "5": {
        tag: "Week 5 · Days 29–35",
        title: "Strings and String Manipulation.",
        summary: "Slice, search, format, and transform text using Python string methods.",
        code: 'text = "consistency"\nprint(text[::-1], text.upper())',
        focus: "Indexing, slicing, immutability, and string parsing."
      },
      "6": {
        tag: "Week 6 · Days 36–42",
        title: "Lists and List Operations.",
        summary: "Store ordered collections, slice sublists, sort elements, and write clean list comprehensions.",
        code: 'nums = [4, 1, 9, 2]\nevens = [x for x in sorted(nums) if x % 2 == 0]',
        focus: "Dynamic arrays, sorting, and list comprehensions."
      },
      "7": {
        tag: "Week 7 · Days 43–49",
        title: "Tuples, Sets and Dictionaries.",
        summary: "Choose the right built-in structure: immutable tuples, unique sets, and fast key-value dictionaries.",
        code: 'freq = {}\nfor ch in "python":\n    freq[ch] = freq.get(ch, 0) + 1',
        focus: "Hash-based lookups and frequency counting."
      },
      "8": {
        tag: "Week 8 · Days 50–56",
        title: "Object-Oriented Programming.",
        summary: "Model real-world entities using classes, constructors, methods, encapsulation, and inheritance.",
        code: 'class Learner:\n    def __init__(self, name):\n        self.name = name\n    def greet(self):\n        return f"Hi, {self.name}"',
        focus: "Classes, objects, attributes, and clean OOP design."
      },
      "9": {
        tag: "Week 9 · Days 57–63",
        title: "Exception Handling and File Handling.",
        summary: "Handle runtime errors gracefully with try/except and read/write files safely using context managers.",
        code: 'try:\n    with open("notes.txt", "r") as f:\n        data = f.read()\nexcept FileNotFoundError:\n    data = ""',
        focus: "Defensive error handling and persistent file I/O."
      },
      "10": {
        tag: "Week 10 · Days 64–70",
        title: "Modules, Libraries and Code Organization.",
        summary: "Structure multi-file Python programs using modules, standard libraries, and clean imports.",
        code: 'from math import sqrt\nfrom collections import Counter\nprint(sqrt(144), Counter("code"))',
        focus: "Standard library fluency and maintainable project layout."
      },
      "11": {
        tag: "Week 11 · Days 71–77",
        title: "Problem Solving and Python Practice.",
        summary: "Apply all Python concepts together to solve multi-step logic and coding problems.",
        code: 'def is_palindrome(s: str) -> bool:\n    clean = s.lower().strip()\n    return clean == clean[::-1]',
        focus: "Translating problem statements into edge-case-safe Python."
      },
      "12": {
        tag: "Week 12 · Days 78–84",
        title: "Revision, Coding Challenges and Assessment.",
        summary: "Consolidate Days 1–84 through timed coding challenges and assessment before Week 13 DSA.",
        code: '# Day 84 Readiness Check\nassert sum(range(1, 11)) == 55\nprint("Ready for Week 13 DSA!")',
        focus: "Full Python revision and transition readiness for DSA."
      }
    };

    function selectWeek(weekNum) {
      var info = weekDetails[weekNum] || weekDetails["1"];
      weekItems.forEach(function (item) {
        var active = item.getAttribute("data-week") === weekNum;
        item.classList.toggle("is-selected", active);
        var btn = item.querySelector(".week-select-btn");
        if (btn) btn.setAttribute("aria-pressed", String(active));
      });
      if (tagEl) tagEl.textContent = info.tag;
      if (titleEl) titleEl.textContent = info.title;
      if (summaryEl) summaryEl.textContent = info.summary;
      if (codeEl) codeEl.textContent = info.code;
      if (focusEl) focusEl.textContent = info.focus;
    }

    weekItems.forEach(function (item) {
      var btn = item.querySelector(".week-select-btn");
      if (btn) {
        btn.addEventListener("click", function () {
          selectWeek(item.getAttribute("data-week"));
        });
      }
    });

    phaseBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var phase = btn.getAttribute("data-phase");
        phaseBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        var firstVisible = null;
        weekItems.forEach(function (item) {
          var matches = phase === "all" || item.getAttribute("data-phase") === phase;
          item.classList.toggle("is-hidden", !matches);
          if (matches && !firstVisible) firstVisible = item.getAttribute("data-week");
        });
        if (firstVisible) selectWeek(firstVisible);
      });
    });

    selectWeek("1");
  }

  function initDsaLab(universe) {
    var svg = document.getElementById("dsa-svg");
    var buttons = document.querySelectorAll(".dsa-topic-btn");
    var statusEl = document.getElementById("viz-status");
    var noteEl = document.getElementById("dsa-pattern-note");
    var runBtn = document.getElementById("viz-run-btn");
    if (!svg || !buttons.length) return;

    var nodes = [
      { id: "Arrays", x: 110, y: 80 },
      { id: "Strings", x: 230, y: 55 },
      { id: "Searching", x: 355, y: 65 },
      { id: "Sorting", x: 465, y: 100 },
      { id: "Linked Lists", x: 80, y: 185 },
      { id: "Stacks", x: 185, y: 175 },
      { id: "Queues", x: 295, y: 175 },
      { id: "Recursion", x: 410, y: 185 },
      { id: "Trees", x: 130, y: 285 },
      { id: "Graphs", x: 255, y: 295 },
      { id: "Hashing", x: 375, y: 285 },
      { id: "Dynamic Programming", x: 480, y: 265 }
    ];

    var links = {
      "Arrays": ["Strings", "Searching", "Sorting", "Hashing", "Dynamic Programming"],
      "Strings": ["Arrays", "Hashing", "Recursion", "Dynamic Programming"],
      "Searching": ["Arrays", "Sorting", "Trees", "Graphs"],
      "Sorting": ["Arrays", "Searching", "Recursion"],
      "Linked Lists": ["Stacks", "Queues", "Recursion"],
      "Stacks": ["Linked Lists", "Recursion", "Trees", "Graphs"],
      "Queues": ["Linked Lists", "Trees", "Graphs"],
      "Recursion": ["Sorting", "Linked Lists", "Stacks", "Trees", "Dynamic Programming"],
      "Trees": ["Searching", "Stacks", "Queues", "Recursion", "Graphs"],
      "Graphs": ["Searching", "Stacks", "Queues", "Trees", "Dynamic Programming"],
      "Hashing": ["Arrays", "Strings", "Dynamic Programming"],
      "Dynamic Programming": ["Arrays", "Strings", "Recursion", "Graphs", "Hashing"]
    };

    var descriptions = {
      "Arrays": "Contiguous memory foundation connecting directly to Searching, Sorting, Hashing, and Dynamic Programming.",
      "Strings": "Character sequences powering pattern matching, sliding windows, and text manipulation.",
      "Searching": "Binary search and traversal strategies that turn linear scans into logarithmic lookups.",
      "Sorting": "Ordering algorithms (merge, quick, heap) that unlock fast searching and greedy solutions.",
      "Linked Lists": "Pointer-based dynamic sequences forming the backbone for Stacks, Queues, and memory graphs.",
      "Stacks": "LIFO structure used in expression parsing, backtracking, and depth-first traversal.",
      "Queues": "FIFO structure essential for level-order tree traversal and shortest-path graph BFS.",
      "Recursion": "Self-referential decomposition that powers divide-and-conquer, Trees, and Dynamic Programming.",
      "Trees": "Hierarchical structures enabling fast search, syntax representation, and balanced indexing.",
      "Graphs": "Networks of nodes and edges modeling routes, dependencies, and state transitions.",
      "Hashing": "Constant-time key-value lookup for frequency maps, caching, and deduplication.",
      "Dynamic Programming": "Optimal substructure and memoization turning exponential recursion into efficient solutions."
    };

    var activeTopic = "Arrays";
    var traversalTimer = null;

    function getNode(id) {
      return nodes.find(function (n) { return n.id === id; });
    }

    function renderSvg(visitedSet) {
      var ns = "http://www.w3.org/2000/svg";
      while (svg.firstChild) svg.removeChild(svg.firstChild);

      var activeLinks = links[activeTopic] || [];

      nodes.forEach(function (n) {
        (links[n.id] || []).forEach(function (targetId) {
          if (n.id > targetId) return;
          var t = getNode(targetId);
          if (!t) return;
          var isHighlighted = n.id === activeTopic || targetId === activeTopic;
          var line = document.createElementNS(ns, "line");
          line.setAttribute("x1", n.x);
          line.setAttribute("y1", n.y);
          line.setAttribute("x2", t.x);
          line.setAttribute("y2", t.y);
          line.setAttribute("stroke", isHighlighted ? "#4FB3F0" : "rgba(148, 163, 184, 0.22)");
          line.setAttribute("stroke-width", isHighlighted ? "2.5" : "1.2");
          svg.appendChild(line);
        });
      });

      nodes.forEach(function (n) {
        var isActive = n.id === activeTopic;
        var isConnected = activeLinks.indexOf(n.id) !== -1;
        var isVisited = visitedSet && visitedSet[n.id];

        var g = document.createElementNS(ns, "g");
        g.style.cursor = "pointer";
        g.addEventListener("click", function () {
          selectTopic(n.id);
        });

        var circle = document.createElementNS(ns, "circle");
        circle.setAttribute("cx", n.x);
        circle.setAttribute("cy", n.y);
        circle.setAttribute("r", isActive ? "14" : isConnected || isVisited ? "10" : "7");
        circle.setAttribute(
          "fill",
          isVisited ? "#F59E0B" : isActive ? "#2563EB" : isConnected ? "#4FB3F0" : "#334155"
        );
        circle.setAttribute("stroke", isActive || isVisited ? "#FFFFFF" : "rgba(255,255,255,0.25)");
        circle.setAttribute("stroke-width", isActive ? "2.5" : "1.5");
        g.appendChild(circle);

        var label = document.createElementNS(ns, "text");
        label.setAttribute("x", n.x);
        label.setAttribute("y", n.y - 18);
        label.setAttribute("text-anchor", "middle");
        label.setAttribute("fill", isActive || isVisited ? "#FCD34D" : "#E2E8F0");
        label.setAttribute("font-size", "11");
        label.setAttribute("font-weight", isActive ? "700" : "600");
        label.textContent = n.id === "Dynamic Programming" ? "DP" : n.id;
        g.appendChild(label);

        svg.appendChild(g);
      });
    }

    function selectTopic(topic) {
      if (traversalTimer) {
        window.clearInterval(traversalTimer);
        traversalTimer = null;
      }
      activeTopic = topic;
      buttons.forEach(function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-topic") === topic);
      });
      var connCount = (links[topic] || []).length;
      if (statusEl) statusEl.textContent = "Selected: " + topic + " · " + connCount + " connected patterns";
      if (noteEl) noteEl.innerHTML = "<strong>" + topic + ":</strong> " + (descriptions[topic] || "");
      universe.setFocusedTopic(topic);
      renderSvg(null);
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectTopic(btn.getAttribute("data-topic"));
      });
    });

    if (runBtn) {
      runBtn.addEventListener("click", function () {
        if (traversalTimer) {
          window.clearInterval(traversalTimer);
          traversalTimer = null;
        }
        var queue = [activeTopic];
        var seen = {};
        var order = [];
        seen[activeTopic] = true;
        while (queue.length) {
          var curr = queue.shift();
          order.push(curr);
          (links[curr] || []).forEach(function (next) {
            if (!seen[next]) {
              seen[next] = true;
              queue.push(next);
            }
          });
        }

        var visited = {};
        var step = 0;
        traversalTimer = window.setInterval(function () {
          if (step >= order.length) {
            window.clearInterval(traversalTimer);
            traversalTimer = null;
            if (statusEl) statusEl.textContent = "BFS Complete: visited all " + order.length + " connected nodes";
            return;
          }
          var nodeId = order[step];
          visited[nodeId] = true;
          if (statusEl) statusEl.textContent = "BFS Step " + (step + 1) + "/" + order.length + ": Visiting " + nodeId;
          renderSvg(visited);
          step++;
        }, prefersReducedMotion ? 10 : 360);
      });
    }

    selectTopic("Arrays");
  }

  function initFaqAccordion() {
    var triggers = document.querySelectorAll(".faq-trigger");
    if (!triggers.length) return;

    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var isExpanded = trigger.getAttribute("aria-expanded") === "true";
        var panelId = trigger.getAttribute("aria-controls");
        var panel = panelId ? document.getElementById(panelId) : null;
        trigger.setAttribute("aria-expanded", String(!isExpanded));
        if (panel) panel.hidden = isExpanded;
      });
    });
  }

  function initRegistrationForm() {
    var form = document.getElementById("registration-form");
    if (!form) return;

    var nameInput = document.getElementById("full-name");
    var emailInput = document.getElementById("email-address");
    var phoneInput = document.getElementById("phone-number");

    var nameError = document.getElementById("full-name-error");
    var emailError = document.getElementById("email-address-error");
    var phoneError = document.getElementById("phone-number-error");

    var successBox = document.getElementById("form-success");
    var successText = document.getElementById("form-success-text");

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var phonePattern = /^\d{10}$/;

    function setFieldError(input, errorEl, message) {
      if (message) {
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = message;
      } else {
        input.removeAttribute("aria-invalid");
        errorEl.textContent = "";
      }
    }

    function validateName() {
      var value = nameInput.value.trim();
      if (!value) {
        setFieldError(nameInput, nameError, "Please enter your full name.");
        return false;
      }
      setFieldError(nameInput, nameError, "");
      return true;
    }

    function validateEmail() {
      var value = emailInput.value.trim();
      if (!value) {
        setFieldError(emailInput, emailError, "Please enter your email address.");
        return false;
      }
      if (!emailPattern.test(value)) {
        setFieldError(emailInput, emailError, "Please enter a valid email address (for example, name@example.com).");
        return false;
      }
      setFieldError(emailInput, emailError, "");
      return true;
    }

    function validatePhone() {
      var value = phoneInput.value.trim();
      if (!value) {
        setFieldError(phoneInput, phoneError, "Please enter your 10-digit Indian phone number.");
        return false;
      }
      if (!phonePattern.test(value)) {
        setFieldError(phoneInput, phoneError, "Phone number must be exactly 10 digits (numbers only, no spaces or country code).");
        return false;
      }
      setFieldError(phoneInput, phoneError, "");
      return true;
    }

    nameInput.addEventListener("input", function () {
      if (nameInput.getAttribute("aria-invalid") === "true") validateName();
    });

    emailInput.addEventListener("input", function () {
      if (emailInput.getAttribute("aria-invalid") === "true") validateEmail();
    });

    phoneInput.addEventListener("input", function () {
      if (phoneInput.getAttribute("aria-invalid") === "true") validatePhone();
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      successBox.hidden = true;

      var isNameValid = validateName();
      var isEmailValid = validateEmail();
      var isPhoneValid = validatePhone();

      if (!isNameValid || !isEmailValid || !isPhoneValid) {
        if (!isNameValid) nameInput.focus();
        else if (!isEmailValid) emailInput.focus();
        else phoneInput.focus();
        return;
      }

      var submittedName = nameInput.value.trim();
      successText.textContent =
        "Thank you, " +
        submittedName +
        ". Your details passed frontend validation. This is a static demo, so no information was saved or transmitted.";
      successBox.hidden = false;
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var universe = initCodeUniverse();
    initMobileNav();
    initScrollHUD();
    initHeroStory(universe);
    initCurriculumWorkbench();
    initDsaLab(universe);
    initFaqAccordion();
    initRegistrationForm();
  });
})();
