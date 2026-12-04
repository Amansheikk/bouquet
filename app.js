(function () {
  "use strict";

  const FLORAL_UNIVERSES = [
    {
      id: "roses",
      index: "01",
      name: "Eternal Roses",
      subtitle: "Velvet Crimson & Dark Foliage",
      quote: "Love in full bloom.",
      description:
        "Hand-gathered Ecuadorian crimson roses tied in heavy mulberry satin—an unmistakable declaration of devotion.",
      emotion: "Love",
      emotionDetail: "Deep crimson layers that speak before a single word is spoken.",
      occasion: "Romance",
      occasionLine: "Candlelit evenings, unspoken promises, and anniversaries.",
      colors: {
        deep: "#590D22",
        primary: "#A4133C",
        soft: "#FFB3C1",
        textOnDeep: "#FFF8F1",
      },
      assets: {
        bouquet: "./bouquet-roses.webp",
        flower: "./flower-rose.webp",
        petals: [
          "./roses-1.webp",
          "./roses-2.webp",
          "./roses-3.webp",
          "./roses-4.webp",
          "./roses-5.webp",
          "./roses-6.webp",
        ],
      },
    },
    {
      id: "peonies",
      index: "02",
      name: "Peony Dreams",
      subtitle: "Blush Ruffled Petals & Silk",
      quote: "Softness in every petal.",
      description:
        "Cloud-like Sarah Bernhardt peonies opening in silk-ribboned tiers of rosewater, champagne, and dawn blush.",
      emotion: "Romance",
      emotionDetail: "Weightless layers unfolding like morning light through linen.",
      occasion: "Weddings",
      occasionLine: "Vows beneath glasshouses, bridal mornings, and first dances.",
      colors: {
        deep: "#B76E79",
        primary: "#ECA8BA",
        soft: "#FFF0F5",
        textOnDeep: "#FFF8F1",
      },
      assets: {
        bouquet: "./bouquet-peonies.webp",
        flower: "./flower-peony.webp",
        petals: [
          "./peonies-1.webp",
          "./peonies-2.webp",
          "./peonies-3.webp",
          "./peonies-4.webp",
          "./peonies-5.webp",
          "./peonies-6.webp",
        ],
      },
    },
    {
      id: "sunflowers",
      index: "03",
      name: "Golden Sunshine",
      subtitle: "Radiant Petals & Warm Pollen",
      quote: "Send a little sunshine.",
      description:
        "Sun-drenched golden blooms sculpted with warm amber centers, radiating unmistakable warmth into any room.",
      emotion: "Happiness",
      emotionDetail: "Solar gold petals capturing the late-afternoon glow of summer.",
      occasion: "Birthdays",
      occasionLine: "Milestone toasts, bright mornings, and joyful surprises.",
      colors: {
        deep: "#C98B19",
        primary: "#F8C537",
        soft: "#FFF1B8",
        textOnDeep: "#2A1B04",
      },
      assets: {
        bouquet: "./bouquet-sunflowers.webp",
        flower: "./flower-sunflower.webp",
        petals: [
          "./sunflowers-1.webp",
          "./sunflowers-2.webp",
          "./sunflowers-3.webp",
          "./sunflowers-4.webp",
          "./sunflowers-5.webp",
          "./sunflowers-6.webp",
        ],
      },
    },
    {
      id: "lavender",
      index: "04",
      name: "Lavender Whisper",
      subtitle: "Aromatic Sprigs & Drifting Blossoms",
      quote: "Beauty in the quiet.",
      description:
        "Wild-harvested French lavender bundled in misty violet hues—composed for stillness, breath, and calm.",
      emotion: "Calm",
      emotionDetail: "Fragrant purple florets that soften the rhythm of the day.",
      occasion: "Just Because",
      occasionLine: "Quiet Sunday tables, mindful pauses, and gentle reminders.",
      colors: {
        deep: "#493267",
        primary: "#9676BA",
        soft: "#E8DDF5",
        textOnDeep: "#FFF8F1",
      },
      assets: {
        bouquet: "./bouquet-lavender.webp",
        flower: "./flower-lavender.webp",
        petals: [
          "./lavender-1.webp",
          "./lavender-2.webp",
          "./lavender-3.webp",
          "./lavender-4.webp",
          "./lavender-5.webp",
          "./lavender-6.webp",
        ],
      },
    },
    {
      id: "lilies",
      index: "05",
      name: "Ivory Elegance",
      subtitle: "Porcelain Lilies & Dew-Kissed Leaves",
      quote: "Purity in every bloom.",
      description:
        "Architectural white Casablanca lilies paired with sculptural emerald foliage and luminous morning dew.",
      emotion: "Elegance",
      emotionDetail: "Graceful porcelain trumpets balanced with botanical poise.",
      occasion: "Celebrations",
      occasionLine: "Gallery openings, new homes, and luminous milestones.",
      colors: {
        deep: "#52634B",
        primary: "#DCDDC9",
        soft: "#FFF9EE",
        textOnDeep: "#FFF8F1",
      },
      assets: {
        bouquet: "./bouquet-lilies.webp",
        flower: "./flower-lily.webp",
        petals: [
          "./lilies-1.webp",
          "./lilies-2.webp",
          "./lilies-3.webp",
          "./lilies-4.webp",
          "./lilies-5.webp",
          "./lilies-6.webp",
        ],
      },
    },
    {
      id: "tulips",
      index: "06",
      name: "Tulip Symphony",
      subtitle: "Coral Petals & Flowing Ribbons",
      quote: "Every moment deserves flowers.",
      description:
        "Dutch coral-peach tulips arching naturally with kinetic grace, finished in trailing terracotta silk ribbons.",
      emotion: "Affection",
      emotionDetail: "Warm apricot curves that bend toward light and laughter.",
      occasion: "Thank You",
      occasionLine: "Warm gratitude, thoughtful gestures, and everyday poetry.",
      colors: {
        deep: "#D85C55",
        primary: "#FFA98E",
        soft: "#FFE5D5",
        textOnDeep: "#FFF8F1",
      },
      assets: {
        bouquet: "./bouquet-tulips.webp",
        flower: "./flower-tulip.webp",
        petals: [
          "./tulips-1.webp",
          "./tulips-2.webp",
          "./tulips-3.webp",
          "./tulips-4.webp",
          "./tulips-5.webp",
          "./tulips-6.webp",
        ],
      },
    },
  ];

  const WRAP_STYLES = [
    {
      id: "ivory-gold",
      name: "Ivory & Gold",
      paperColor: "#FFF8F1",
      paperFoldColor: "#F2E6D8",
      paperBorder: "#C5A46D",
      ribbonColor: "#C5A46D",
      ribbonHighlight: "#E6CFA3",
      tagBg: "#FFF8F1",
      tagText: "#590D22",
      accent: "#C5A46D",
    },
    {
      id: "blush-burgundy",
      name: "Blush & Burgundy",
      paperColor: "#ECA8BA",
      paperFoldColor: "#D98DA1",
      paperBorder: "#792B43",
      ribbonColor: "#792B43",
      ribbonHighlight: "#A4133C",
      tagBg: "#FFF8F1",
      tagText: "#792B43",
      accent: "#792B43",
    },
    {
      id: "green-cream",
      name: "Botanical & Cream",
      paperColor: "#52634B",
      paperFoldColor: "#3F4E39",
      paperBorder: "#DCDDC9",
      ribbonColor: "#FFF9EE",
      ribbonHighlight: "#C5A46D",
      tagBg: "#FFF9EE",
      tagText: "#3F4E39",
      accent: "#52634B",
    },
  ];

  const STORY_CHAPTERS = [
    {
      step: "01",
      title: "Sunrise Garden",
      caption: "05:15 AM — FIRST LIGHT",
      description:
        "Before the city wakes, petals open slowly in cool highland mist, holding the quiet promise of dawn.",
      image: "./story-garden.webp",
      tone: "#52634B",
    },
    {
      step: "02",
      title: "Morning Dew",
      caption: "06:00 AM — BOTANICAL CLARITY",
      description:
        "Every bloom is harvested at peak turgor, glistening with crystal droplets that preserve fragrance and form.",
      image: "./story-dew.webp",
      tone: "#792B43",
    },
    {
      step: "03",
      title: "Fresh Stems",
      caption: "07:30 AM — ARTISAN SELECTION",
      description:
        "Stems are hand-trimmed on a crisp diagonal, paired by movement, curvature, and seasonal color harmony.",
      image: "./story-stems.webp",
      tone: "#C5A46D",
    },
    {
      step: "04",
      title: "Floral Studio",
      caption: "09:00 AM — ATELIER COMPOSITION",
      description:
        "Inside our atelier, each arrangement is sculpted in three dimensions—balancing negative space and silhouette.",
      image: "./story-studio.webp",
      tone: "#B76E79",
    },
    {
      step: "05",
      title: "Luxury Wrapping",
      caption: "10:30 AM — THE FINAL SIGNATURE",
      description:
        "Heavy cotton papers, crisp folds, and raw-edge silk ribbons seal the sentiment before it leaves our hands.",
      image: "./story-wrapping.webp",
      tone: "#590D22",
    },
  ];

  const BOUQUET_SLOTS = [
    { x: 0, y: -18, rot: 0, scale: 1.0, z: 25 },
    { x: -46, y: -8, rot: -16, scale: 0.94, z: 22 },
    { x: 46, y: -8, rot: 16, scale: 0.94, z: 22 },
    { x: -84, y: 12, rot: -26, scale: 0.88, z: 18 },
    { x: 84, y: 12, rot: 26, scale: 0.88, z: 18 },
    { x: -26, y: 18, rot: -8, scale: 0.96, z: 28 },
    { x: 26, y: 18, rot: 8, scale: 0.96, z: 28 },
    { x: -64, y: 24, rot: -20, scale: 0.86, z: 15 },
    { x: 64, y: 24, rot: 20, scale: 0.86, z: 15 },
  ];

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => window.innerWidth < 768;

  function seeded(seed) {
    const x = Math.sin(seed * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  }

  function createPetalField(containerEl, petals, density) {
    if (!containerEl) return { triggerStorm: function () {}, updatePetals: function () {} };
    const count = density === "low" ? (isMobile() ? 10 : 18) : isMobile() ? 15 : 27;
    const seeds = [];
    const nodes = [];
    const ambientTweens = [];
    let isVisible = true;

    containerEl.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const layer = i % 3;
      const r1 = seeded(i + 1);
      const r2 = seeded(i + 101);
      const r3 = seeded(i + 202);
      const r4 = seeded(i + 303);
      const r5 = seeded(i + 404);
      const size = Math.round(layer === 0 ? 28 + r3 * 18 : layer === 1 ? 42 + r3 * 24 : 60 + r3 * 30);
      const opacity = layer === 0 ? 0.36 + r5 * 0.2 : layer === 1 ? 0.6 + r5 * 0.22 : 0.75 + r5 * 0.2;
      const rot = Math.round(r4 * 360);

      const img = document.createElement("img");
      img.src = petals[i % petals.length];
      img.alt = "";
      img.draggable = false;
      img.className = `petal-item gpu-layer ${layer === 0 ? "petal-back" : layer === 1 ? "petal-mid" : "petal-front"}`;
      img.style.left = `${4 + r1 * 92}%`;
      img.style.top = `${4 + r2 * 92}%`;
      img.style.width = `${size}px`;
      img.style.height = `${size}px`;
      img.style.opacity = String(opacity);
      img.style.transform = `translate(-50%, -50%) rotate(${rot}deg)`;

      containerEl.appendChild(img);
      nodes.push(img);
      seeds.push({
        layer,
        rot,
        opacity,
        driftX: (r1 - 0.5) * (layer === 0 ? 28 : layer === 1 ? 46 : 74),
        driftY: (r2 - 0.5) * (layer === 0 ? 24 : layer === 1 ? 42 : 66),
        duration: 4.5 + r3 * 4.5,
      });
    }

    if (!reducedMotion && window.gsap) {
      seeds.forEach((s, idx) => {
        ambientTweens.push(
          gsap.to(nodes[idx], {
            x: `+=${s.driftX}`,
            y: `+=${s.driftY}`,
            rotation: `+=${s.layer === 2 ? 42 : 26}`,
            duration: s.duration,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          })
        );
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        ambientTweens.forEach((t) => (isVisible && !reducedMotion ? t.resume() : t.pause()));
      },
      { threshold: 0.05 }
    );
    observer.observe(containerEl);

    return {
      updatePetals(nextPetals) {
        nodes.forEach((node, idx) => {
          node.src = nextPetals[idx % nextPetals.length];
        });
      },
      triggerStorm(direction) {
        if (reducedMotion || !window.gsap) return;
        ambientTweens.forEach((t) => t.pause());
        const dir = direction >= 0 ? 1 : -1;
        const tl = gsap.timeline({
          onComplete: () => {
            if (isVisible) ambientTweens.forEach((t) => t.resume());
          },
        });
        seeds.forEach((s, idx) => {
          const mult = s.layer === 0 ? 0.85 : s.layer === 1 ? 1.25 : 1.7;
          const swirlX = (180 + seeded(idx + 77) * 320) * mult;
          const swirlY = (seeded(idx + 55) - 0.5) * 280 * mult;
          tl.to(
            nodes[idx],
            {
              x: -dir * swirlX,
              y: swirlY,
              rotation: s.rot + dir * (220 + idx * 18),
              scale: 1.38 * mult * 0.72,
              opacity: Math.min(0.98, s.opacity + 0.25),
              duration: 0.58,
              ease: "power3.in",
            },
            0.02 * (idx % 5)
          ).to(
            nodes[idx],
            {
              x: 0,
              y: 0,
              rotation: s.rot + dir * 360,
              scale: 1,
              opacity: s.opacity,
              duration: 0.82,
              ease: "expo.out",
            },
            0.62 + 0.015 * (idx % 6)
          );
        });
      },
    };
  }

  function unlockScroll(lenisInstance) {
    document.documentElement.classList.remove("intro-locking");
    document.documentElement.classList.add("intro-skipped");
    if (lenisInstance && typeof lenisInstance.start === "function") {
      lenisInstance.start();
    }
    if (window.ScrollTrigger) {
      ScrollTrigger.refresh();
    }
  }

  function playHeroStagger() {
    if (reducedMotion || !window.gsap) return;
    const tl = gsap.timeline();
    tl.fromTo("#hero-bouquet-wrap", { scale: 0.9, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 1.05, ease: "power3.out" })
      .fromTo("#hero-bg-title", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.08)
      .fromTo(".hero-header", { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.75, ease: "power2.out" }, 0.16)
      .fromTo("#hero-copy-wrap", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 0.22)
      .fromTo(".hero-controls, #hero-hint-bar", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power2.out" }, 0.3);
  }

  function initIntro(getLenis) {
    const curtain = document.getElementById("bloom-intro");
    const spotlight = document.getElementById("intro-spotlight");
    const canvasHost = document.getElementById("intro-rose-canvas");
    const wordmark = document.getElementById("intro-wordmark");
    const tagline = document.getElementById("intro-tagline");
    const dedication = document.getElementById("intro-dedication");
    const wipePetal = document.getElementById("intro-wipe-petal");
    const skipBtn = document.getElementById("skip-intro-btn");

    const urlReplay = window.location.search.indexOf("replay=1") !== -1;
    const alreadySeen = !urlReplay && sessionStorage.getItem("bloom_intro_seen") === "1";

    if (!curtain || !canvasHost || reducedMotion || alreadySeen || !window.gsap || !window.BloomRoseEngine) {
      if (curtain) curtain.remove();
      unlockScroll(getLenis());
      return;
    }

    const lenis = getLenis();
    if (lenis && typeof lenis.stop === "function") lenis.stop();

    const engine = new window.BloomRoseEngine(canvasHost, {
      initialLight: 0.0,
      initialCameraZ: 6.2,
    });
    engine.setDustOpacity(0);

    const state = {
      light: 0,
      cameraZ: 6.2,
      bloom: 0,
      dust: 0,
    };

    let finished = false;
    function completeIntro(immediate) {
      if (finished) return;
      finished = true;
      sessionStorage.setItem("bloom_intro_seen", "1");
      if (urlReplay && window.history && window.history.replaceState) {
        window.history.replaceState({}, "", window.location.pathname + window.location.hash);
      }
      engine.dispose();
      curtain.remove();
      unlockScroll(getLenis());
      if (!immediate) {
        playHeroStagger();
      }
    }

    const tl = gsap.timeline({
      onComplete: () => completeIntro(false),
    });

    // Phase 1 (0 - 0.8s): The Awakening from midnight burgundy
    tl.to(spotlight, { opacity: 1, duration: 0.8, ease: "power2.out" }, 0)
      .to(
        state,
        {
          light: 0.95,
          dust: 0.34,
          duration: 0.8,
          ease: "power2.out",
          onUpdate: () => {
            engine.setLighting(state.light);
            engine.setDustOpacity(state.dust);
          },
        },
        0
      )
      // Phase 2 (0.8 - 1.5s): The Living Rose camera push-in & rim shimmer
      .to(
        state,
        {
          cameraZ: 4.75,
          light: 1.08,
          duration: 0.75,
          ease: "power2.inOut",
          onUpdate: () => {
            engine.setCameraZ(state.cameraZ);
            engine.setLighting(state.light);
          },
        },
        0.78
      )
      // Phase 3 (1.5 - 3.5s): Continuous multi-layer 3D rose blooming
      .to(
        state,
        {
          bloom: 1.0,
          light: 1.25,
          duration: 2.05,
          ease: "power2.inOut",
          onUpdate: () => {
            engine.setBloomProgress(state.bloom);
            engine.setLighting(state.light);
          },
        },
        1.48
      )
      // Phase 4 (3.5 - 4.3s): Masked editorial brand & tagline reveal
      .fromTo(
        wordmark,
        { y: "105%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 0.72, ease: "power3.out" },
        3.5
      )
      .fromTo(
        tagline,
        { y: "110%", opacity: 0 },
        { y: "0%", opacity: 0.92, duration: 0.62, ease: "power3.out" },
        3.72
      )
      .fromTo(
        dedication,
        { y: "110%", opacity: 0 },
        { y: "0%", opacity: 0.92, duration: 0.58, ease: "power3.out" },
        3.88
      )
      // Phase 5 (4.3 - 5.15s): Camera push toward open rose + foreground petal wipe into Hero
      .to(
        state,
        {
          cameraZ: 2.75,
          duration: 0.85,
          ease: "power2.in",
          onUpdate: () => engine.setCameraZ(state.cameraZ),
        },
        4.3
      )
      .fromTo(
        wipePetal,
        { x: "-10vw", opacity: 0, rotation: -22, scale: 1.55 },
        { x: "160vw", opacity: 1, rotation: 16, scale: 2.75, duration: 0.85, ease: "power2.inOut" },
        4.32
      )
      .to(
        curtain,
        { opacity: 0, duration: 0.55, ease: "power2.inOut" },
        4.55
      );

    skipBtn?.addEventListener("click", () => {
      tl.kill();
      completeIntro(true);
      playHeroStagger();
    });
  }

  function initHero() {
    const section = document.getElementById("hero");
    const spotlight = document.getElementById("hero-spotlight");
    const petalHost = document.getElementById("hero-petals");
    const bouquetWrap = document.getElementById("hero-bouquet-wrap");
    const bouquetImg = document.getElementById("hero-bouquet-img");
    const bgTitle = document.getElementById("hero-bg-title");
    const subtitleEl = document.getElementById("hero-subtitle");
    const titleEl = document.getElementById("hero-title");
    const copyWrap = document.getElementById("hero-copy-wrap");
    const idxLabelEl = document.getElementById("hero-index-label");
    const quoteEl = document.getElementById("hero-quote");
    const descEl = document.getElementById("hero-desc");
    const counterEl = document.getElementById("hero-counter");
    const dotsEl = document.getElementById("hero-dots");
    const headerDot = document.getElementById("header-dot");
    const ctaBtn = document.getElementById("hero-cta-btn");
    const hintBar = document.getElementById("hero-hint-bar");
    const ribbon = document.getElementById("hero-ribbon");
    const ribbonMain = document.getElementById("hero-ribbon-main");
    const ribbonDash = document.getElementById("hero-ribbon-dash");
    const stage = document.getElementById("hero-stage");
    const prevBtn = document.getElementById("hero-prev-btn");
    const nextBtn = document.getElementById("hero-next-btn");

    let activeIndex = 0;
    let isTransitioning = false;

    const petalField = createPetalField(petalHost, FLORAL_UNIVERSES[0].assets.petals, "normal");

    function preloadAdjacent(idx) {
      const len = FLORAL_UNIVERSES.length;
      [FLORAL_UNIVERSES[(idx + 1) % len], FLORAL_UNIVERSES[(idx - 1 + len) % len]].forEach((u) => {
        const im = new Image();
        im.src = u.assets.bouquet;
      });
    }

    function applyUniverseContent(u) {
      const isLight = u.colors.textOnDeep === "#FFF8F1";
      section.style.color = u.colors.textOnDeep;
      spotlight.style.background = `radial-gradient(circle at 50% 48%, ${u.colors.primary}66 0%, ${u.colors.soft}22 28%, transparent 68%)`;
      headerDot.style.color = u.colors.soft;
      subtitleEl.textContent = u.subtitle;
      subtitleEl.style.color = u.colors.soft;
      titleEl.textContent = u.name;
      titleEl.style.color = u.colors.soft;
      ribbonMain.setAttribute("stroke", u.colors.soft);
      ribbonDash.setAttribute("stroke", u.colors.primary);
      bouquetImg.src = u.assets.bouquet;
      bouquetImg.alt = `${u.name} luxury floral bouquet`;
      idxLabelEl.textContent = `${u.index} — ${u.name}`;
      idxLabelEl.style.color = u.colors.soft;
      quoteEl.textContent = `“${u.quote}”`;
      descEl.textContent = u.description;
      counterEl.textContent = `${u.index} / 0${FLORAL_UNIVERSES.length}`;
      ctaBtn.style.borderColor = isLight ? "rgba(255,248,241,0.32)" : "rgba(42,27,4,0.32)";
      ctaBtn.style.backgroundColor = isLight ? "rgba(255,248,241,0.08)" : "rgba(42,27,4,0.08)";
      hintBar.style.borderColor = isLight ? "rgba(255,248,241,0.14)" : "rgba(42,27,4,0.14)";
      [prevBtn, nextBtn].forEach((b) => {
        b.style.borderColor = isLight ? "rgba(255,248,241,0.34)" : "rgba(42,27,4,0.34)";
        b.style.backgroundColor = isLight ? "rgba(255,248,241,0.08)" : "rgba(42,27,4,0.08)";
      });
      petalField.updatePetals(u.assets.petals);

      Array.from(dotsEl.children).forEach((btn, idx) => {
        const pill = btn.querySelector(".dot-pill");
        const active = idx === activeIndex;
        btn.setAttribute("aria-selected", String(active));
        pill.style.width = active ? "24px" : "7px";
        pill.style.backgroundColor = active
          ? u.colors.soft
          : isLight
          ? "rgba(255,248,241,0.35)"
          : "rgba(42,27,4,0.35)";
      });
    }

    FLORAL_UNIVERSES.forEach((u, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dot-btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-label", `View ${u.name}`);
      const pill = document.createElement("span");
      pill.className = "dot-pill";
      btn.appendChild(pill);
      btn.addEventListener("click", () => goToUniverse(idx, idx > activeIndex ? 1 : -1));
      dotsEl.appendChild(btn);
    });

    applyUniverseContent(FLORAL_UNIVERSES[0]);
    preloadAdjacent(0);

    function goToUniverse(targetIdx, direction) {
      if (isTransitioning) return;
      const len = FLORAL_UNIVERSES.length;
      const normalized = ((targetIdx % len) + len) % len;
      if (normalized === activeIndex) return;

      isTransitioning = true;
      activeIndex = normalized;
      const nextU = FLORAL_UNIVERSES[normalized];
      preloadAdjacent(normalized);

      if (reducedMotion || !window.gsap) {
        section.style.backgroundColor = nextU.colors.deep;
        applyUniverseContent(nextU);
        isTransitioning = false;
        return;
      }

      const dir = direction >= 0 ? 1 : -1;
      petalField.triggerStorm(dir);

      const tl = gsap.timeline({
        onComplete: () => {
          isTransitioning = false;
        },
      });

      tl.to(bouquetWrap, { scale: 1.12, duration: 0.24, ease: "power2.out" })
        .to(
          bouquetWrap,
          { xPercent: -dir * 48, rotation: -dir * 9, opacity: 0, scale: 0.92, duration: 0.45, ease: "power3.in" },
          0.16
        )
        .to([bgTitle, copyWrap], { x: -dir * 60, opacity: 0, duration: 0.38, ease: "power2.in" }, 0.14)
        .to(ribbon, { scaleX: 1.25, opacity: 0, duration: 0.35, ease: "power2.in" }, 0.14)
        .to(section, { backgroundColor: nextU.colors.deep, duration: 0.65, ease: "sine.inOut" }, 0.3)
        .call(() => applyUniverseContent(nextU), [], 0.6)
        .fromTo(
          bouquetWrap,
          { xPercent: dir * 52, rotation: dir * 9, scale: 0.84, opacity: 0 },
          { xPercent: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.78, ease: "expo.out" },
          0.66
        )
        .fromTo(bgTitle, { x: dir * 70, opacity: 0 }, { x: 0, opacity: 1, duration: 0.72, ease: "power3.out" }, 0.7)
        .fromTo(copyWrap, { y: 24, x: dir * 24, opacity: 0 }, { y: 0, x: 0, opacity: 1, duration: 0.68, ease: "power3.out" }, 0.76)
        .fromTo(ribbon, { scaleX: 0.7, opacity: 0 }, { scaleX: 1, opacity: 0.48, duration: 0.78, ease: "power2.out" }, 0.74);
    }

    nextBtn.addEventListener("click", () => goToUniverse(activeIndex + 1, 1));
    prevBtn.addEventListener("click", () => goToUniverse(activeIndex - 1, -1));
    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") goToUniverse(activeIndex + 1, 1);
      if (e.key === "ArrowLeft") goToUniverse(activeIndex - 1, -1);
    });

    if (!reducedMotion && window.gsap) {
      gsap.to(bouquetWrap, { y: -12, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      if (window.Draggable) {
        Draggable.create(stage, {
          type: "x",
          trigger: stage,
          lockAxis: true,
          edgeResistance: 0.85,
          bounds: { minX: -120, maxX: 120 },
          onDragEnd: function () {
            const delta = this.x;
            gsap.to(this.target, { x: 0, duration: 0.45, ease: "power3.out" });
            if (delta <= -52) goToUniverse(activeIndex + 1, 1);
            else if (delta >= 52) goToUniverse(activeIndex - 1, -1);
          },
        });
      }

      window.addEventListener("mousemove", (e) => {
        if (isMobile()) return;
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        gsap.to(bgTitle, { x: nx * -26, y: ny * -14, duration: 0.9, ease: "power2.out", overwrite: "auto" });
      });
    }
  }

  function initScrollBloom() {
    const section = document.getElementById("bloom-scroll");
    const stage = document.getElementById("bloom-scroll-stage");
    const aura = document.getElementById("bloom-scroll-aura");
    const header = document.getElementById("bloom-scroll-header");
    const quoteHeading = document.getElementById("bloom-quote-heading");
    const quoteSub = document.getElementById("bloom-quote-sub");
    const fill = document.getElementById("bloom-progress-fill");
    const label = document.getElementById("bloom-progress-label");
    if (!section || !stage || !window.BloomRoseEngine) return;

    const engine = new window.BloomRoseEngine(stage, {
      initialLight: 0.48,
      initialCameraZ: 5.5,
    });

    function updateUi(p) {
      const pct = Math.round(p * 100);
      fill.style.width = `${pct}%`;
      label.textContent = `Bloom (${pct}%)`;
      aura.style.background = `radial-gradient(circle at 50% 48%, rgba(143, 18, 56, ${0.14 + p * 0.28}) 0%, rgba(48, 10, 23, ${0.32 + p * 0.25}) 38%, rgba(18, 6, 9, 0.96) 76%)`;
    }

    if (reducedMotion || !window.gsap || !window.ScrollTrigger) {
      engine.setLighting(1.15);
      engine.setCameraZ(4.55);
      engine.setBloomProgress(1.0);
      updateUi(1);
      return;
    }

    const animState = {
      bloom: 0,
      light: 0.48,
      cameraZ: 5.5,
    };

    const syncEngine = () => {
      engine.setBloomProgress(animState.bloom);
      engine.setLighting(animState.light);
      engine.setCameraZ(animState.cameraZ);
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => (isMobile() ? "+=175%" : "+=270%"),
        pin: true,
        scrub: 0.55,
        invalidateOnRefresh: true,
        onUpdate: (self) => updateUi(self.progress),
      },
    });

    // 0-15%: Tight rosebud, light increases, gentle push-in, reveal heading
    tl.to(
      animState,
      {
        bloom: 0.06,
        light: 1.02,
        cameraZ: 4.92,
        duration: 0.15,
        ease: "none",
        onUpdate: syncEngine,
      },
      0
    )
      .fromTo(
        header,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.13, ease: "power2.out" },
        0.02
      )
      // 15-35%: Sepals bend down, outer petals loosen
      .to(
        animState,
        {
          bloom: 0.34,
          light: 1.12,
          duration: 0.2,
          ease: "none",
          onUpdate: syncEngine,
        },
        0.15
      )
      // 35-60%: Outer and middle petals unfold smoothly
      .to(
        animState,
        {
          bloom: 0.64,
          cameraZ: 4.72,
          duration: 0.25,
          ease: "none",
          onUpdate: syncEngine,
        },
        0.35
      )
      // 60-85%: Spiral layers open, crimson richness deepens
      .to(
        animState,
        {
          bloom: 0.89,
          light: 1.24,
          cameraZ: 4.55,
          duration: 0.25,
          ease: "none",
          onUpdate: syncEngine,
        },
        0.6
      )
      // 85-100%: Settle at full bloom + masked reveal of quote & description
      .to(
        animState,
        {
          bloom: 1.0,
          duration: 0.12,
          ease: "power1.out",
          onUpdate: syncEngine,
        },
        0.85
      )
      .fromTo(
        quoteHeading,
        { y: "105%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 0.1, ease: "power2.out" },
        0.85
      )
      .fromTo(
        quoteSub,
        { y: "105%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 0.1, ease: "power2.out" },
        0.88
      );
  }

  function initStory() {
    const container = document.getElementById("story-chapters");
    if (!container) return;

    STORY_CHAPTERS.forEach((ch, idx) => {
      const isEven = idx % 2 === 1;
      const art = document.createElement("article");
      art.className = `story-chapter ${isEven ? "is-even" : ""}`;
      art.innerHTML = `
        <div class="story-media">
          <div class="story-mask">
            <img class="story-img gpu-layer" src="${ch.image}" alt="${ch.title} — ${ch.caption}" loading="lazy" />
            <span class="story-badge">Chapter ${ch.step}</span>
          </div>
        </div>
        <div class="story-copy">
          <p class="eyebrow" style="color:${ch.tone}">${ch.caption}</p>
          <h3>${ch.title}</h3>
          <div class="story-divider"></div>
          <p class="story-desc">${ch.description}</p>
        </div>
      `;
      container.appendChild(art);
    });

    if (reducedMotion || !window.gsap || !window.ScrollTrigger) return;
    document.querySelectorAll(".story-chapter").forEach((chapter) => {
      const mask = chapter.querySelector(".story-mask");
      const img = chapter.querySelector(".story-img");
      const copy = chapter.querySelector(".story-copy");
      gsap.fromTo(
        mask,
        { clipPath: "inset(14% 8% 14% 8% round 16px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 16px)",
          ease: "power3.out",
          scrollTrigger: { trigger: chapter, start: "top 78%", end: "top 25%", scrub: 0.7 },
        }
      );
      gsap.fromTo(
        img,
        { scale: 1.18, yPercent: -6 },
        {
          scale: 1,
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: chapter, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
      gsap.fromTo(
        copy,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: chapter, start: "top 74%", toggleActions: "play none none reverse" },
        }
      );
    });
  }

  function initHorizontalCollection() {
    const section = document.getElementById("collection");
    const track = document.getElementById("hc-track");
    if (!section || !track) return;

    FLORAL_UNIVERSES.forEach((u) => {
      const isLight = u.colors.textOnDeep === "#FFF8F1";
      const panel = document.createElement("div");
      panel.className = "hc-panel";
      panel.style.backgroundColor = u.colors.deep;
      panel.style.color = u.colors.textOnDeep;

      panel.innerHTML = `
        <div class="hc-panel-spotlight" style="background: radial-gradient(circle at 50% 52%, ${u.colors.primary}66 0%, transparent 66%)"></div>
        <div class="petal-layer hc-petals" aria-hidden="true"></div>
        <svg class="hc-panel-ribbon" viewBox="0 0 1200 320" aria-hidden="true">
          <path d="M -60 220 C 260 40, 480 300, 720 140 C 920 10, 1080 260, 1260 110" fill="none" stroke="${u.colors.soft}" stroke-width="2" />
        </svg>
        <div class="hc-panel-bgtext">
          <div class="hc-panel-num" style="color:${u.colors.soft}">${u.index}</div>
          <div class="hc-panel-name" style="color:${u.colors.soft}">${u.name}</div>
        </div>
        <div class="hc-bouquet gpu-layer">
          <img src="${u.assets.bouquet}" alt="${u.name}" loading="lazy" />
        </div>
        <div class="hc-caption" style="border-color:${isLight ? "rgba(255,248,241,0.18)" : "rgba(42,27,4,0.18)"}">
          <div>
            <span class="eyebrow" style="color:${u.colors.soft}">${u.index} / ${u.emotion}</span>
            <h3>${u.name}</h3>
          </div>
          <p class="hc-caption-quote">“${u.quote}”</p>
        </div>
      `;
      track.appendChild(panel);
      createPetalField(panel.querySelector(".hc-petals"), u.assets.petals, "low");
    });

    if (reducedMotion || !window.gsap || !window.ScrollTrigger) return;
    const panels = gsap.utils.toArray(".hc-panel");
    const scrollTween = gsap.to(panels, {
      xPercent: -100 * (panels.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        end: () => `+=${track.scrollWidth - window.innerWidth}`,
        invalidateOnRefresh: true,
      },
    });

    panels.forEach((panel) => {
      const bouquet = panel.querySelector(".hc-bouquet");
      const title = panel.querySelector(".hc-panel-bgtext");
      gsap.fromTo(
        bouquet,
        { scale: 0.86, y: 24 },
        {
          scale: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: { trigger: panel, containerAnimation: scrollTween, start: "left 75%", end: "left 25%", scrub: true },
        }
      );
      gsap.fromTo(
        title,
        { opacity: 0.25, x: 60 },
        {
          opacity: 1,
          x: 0,
          ease: "power2.out",
          scrollTrigger: { trigger: panel, containerAnimation: scrollTween, start: "left 85%", end: "left 30%", scrub: true },
        }
      );
    });
  }

  function initBouquetAtelier() {
    const stage = document.getElementById("atelier-stage");
    const orbit = document.getElementById("atelier-orbit");
    const center = document.getElementById("atelier-center");
    const stemsGroup = document.getElementById("bouquet-stems-group");
    const emptyHint = document.getElementById("atelier-empty");
    const burstLayer = document.getElementById("petal-burst-layer");
    const flyingStem = document.getElementById("flying-stem");
    const chipsBar = document.getElementById("selected-stems-bar");
    const wrapStylesList = document.getElementById("wrap-styles-list");
    const resetBtn = document.getElementById("atelier-reset-btn");
    const wrapBtn = document.getElementById("atelier-wrap-btn");
    const wrapBtnLabel = document.getElementById("wrap-btn-label");

    const backPaper = document.getElementById("wrap-back-paper");
    const leftFold = document.getElementById("wrap-left-fold");
    const rightFold = document.getElementById("wrap-right-fold");
    const ribbonBand = document.getElementById("wrap-ribbon-band");
    const bow = document.getElementById("wrap-bow");
    const giftTag = document.getElementById("wrap-gift-tag");

    let stems = [];
    let isWrapped = false;
    let currentWrap = WRAP_STYLES[0];

    function applyWrapTheme() {
      backPaper.style.backgroundColor = currentWrap.paperColor;
      backPaper.style.border = `1px solid ${currentWrap.paperBorder}55`;
      leftFold.style.backgroundColor = currentWrap.paperFoldColor;
      leftFold.style.borderRight = `1px solid ${currentWrap.paperBorder}66`;
      rightFold.style.backgroundColor = currentWrap.paperColor;
      rightFold.style.borderLeft = `1px solid ${currentWrap.paperBorder}66`;
      ribbonBand.style.background = `linear-gradient(90deg, ${currentWrap.ribbonColor}, ${currentWrap.ribbonHighlight}, ${currentWrap.ribbonColor})`;
      document.getElementById("bow-left").setAttribute("fill", currentWrap.ribbonColor);
      document.getElementById("bow-tail-l").setAttribute("fill", currentWrap.ribbonColor);
      document.getElementById("bow-knot").setAttribute("fill", currentWrap.ribbonColor);
      document.getElementById("bow-right").setAttribute("fill", currentWrap.ribbonHighlight);
      document.getElementById("bow-tail-r").setAttribute("fill", currentWrap.ribbonHighlight);
      giftTag.style.backgroundColor = currentWrap.tagBg;
      giftTag.style.color = currentWrap.tagText;
      giftTag.style.borderColor = `${currentWrap.accent}55`;
    }

    function burstPetals(petals) {
      if (reducedMotion || !window.gsap) return;
      burstLayer.innerHTML = "";
      const tl = gsap.timeline({ onComplete: () => (burstLayer.innerHTML = "") });
      for (let i = 0; i < 10; i++) {
        const img = document.createElement("img");
        img.src = petals[i % petals.length];
        img.alt = "";
        img.className = "burst-petal gpu-layer";
        burstLayer.appendChild(img);
        const angle = (i / 10) * Math.PI * 2 + (i % 2) * 0.2;
        const dist = 75 + (i % 3) * 42;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist - 20;
        const rot = (i % 2 === 0 ? 1 : -1) * (90 + i * 28);
        tl.fromTo(
          img,
          { x: 0, y: -30, scale: 0.3, opacity: 0, rotation: 0 },
          { x: dx, y: dy, scale: 1, opacity: 0.95, rotation: rot, duration: 0.55, ease: "power3.out" },
          0
        ).to(img, { y: dy + 45, opacity: 0, scale: 0.7, duration: 0.45, ease: "power2.in" }, 0.48);
      }
    }

    function animateFlyingStem(src, btnEl) {
      if (reducedMotion || !window.gsap || !window.MotionPathPlugin) return;
      const stageRect = stage.getBoundingClientRect();
      const centerRect = center.getBoundingClientRect();
      const btnRect = btnEl.getBoundingClientRect();
      const startX = btnRect.left + btnRect.width / 2 - stageRect.left;
      const startY = btnRect.top + btnRect.height / 2 - stageRect.top;
      const endX = centerRect.left - stageRect.left + centerRect.width / 2;
      const endY = centerRect.top - stageRect.top + centerRect.height / 2;
      const ctrlX = (startX + endX) / 2;
      const ctrlY = Math.min(startY, endY) - 110;

      flyingStem.src = src;
      flyingStem.hidden = false;
      gsap.set(flyingStem, { x: startX, y: startY, xPercent: -50, yPercent: -50, scale: 0.72, opacity: 1 });
      gsap.to(flyingStem, {
        duration: 0.62,
        ease: "power2.out",
        scale: 1,
        rotation: startX < endX ? 10 : -10,
        motionPath: {
          path: [
            { x: startX, y: startY },
            { x: ctrlX, y: ctrlY },
            { x: endX, y: endY },
          ],
          curviness: 1.35,
        },
        onComplete: () => {
          flyingStem.hidden = true;
        },
      });
    }

    function renderBouquet() {
      stemsGroup.innerHTML = "";
      chipsBar.innerHTML = "";
      emptyHint.style.display = stems.length === 0 ? "block" : "none";
      resetBtn.disabled = stems.length === 0;

      stems.forEach((stem, idx) => {
        const u = FLORAL_UNIVERSES.find((item) => item.id === stem.universeId);
        const slot = BOUQUET_SLOTS[idx] || BOUQUET_SLOTS[0];
        if (!u) return;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "placed-stem-btn";
        btn.title = `Remove ${u.name}`;
        btn.setAttribute("aria-label", `Remove ${u.name} from bouquet`);
        btn.style.zIndex = String(slot.z);
        btn.style.transform = `translate(${slot.x}px, ${slot.y}px) rotate(${slot.rot}deg) scale(${slot.scale})`;
        btn.innerHTML = `<img src="${u.assets.flower}" alt="${u.name}" />`;
        btn.addEventListener("click", () => removeStem(stem.uid));
        stemsGroup.appendChild(btn);

        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "stem-chip";
        chip.innerHTML = `<span class="stem-chip-dot" style="background:${u.colors.primary}"></span><span>${u.name}</span><span aria-hidden="true">×</span>`;
        chip.addEventListener("click", () => removeStem(stem.uid));
        chipsBar.appendChild(chip);
      });

      document.querySelectorAll(".orbit-card").forEach((c) => {
        c.disabled = stems.length >= BOUQUET_SLOTS.length;
      });
    }

    function setWrappedState(next) {
      isWrapped = next;
      wrapBtnLabel.textContent = isWrapped ? "Unwrap Bouquet" : "Wrap My Bouquet";
      applyWrapTheme();

      if (reducedMotion || !window.gsap) {
        [backPaper, leftFold, rightFold, ribbonBand, bow, giftTag].forEach(
          (el) => (el.style.opacity = isWrapped ? "1" : "0")
        );
        return;
      }

      const tl = gsap.timeline();
      if (isWrapped) {
        tl.to(stemsGroup, { y: -26, scale: 0.94, duration: 0.45, ease: "power2.out" })
          .fromTo(backPaper, { opacity: 0, scaleY: 0.55, y: 40 }, { opacity: 1, scaleY: 1, y: 0, duration: 0.48, ease: "power3.out" }, "-=0.2")
          .fromTo(leftFold, { opacity: 0, x: -45, rotation: -16 }, { opacity: 1, x: 0, rotation: -6, duration: 0.5, ease: "power3.out" }, "-=0.3")
          .fromTo(rightFold, { opacity: 0, x: 45, rotation: 16 }, { opacity: 1, x: 0, rotation: 6, duration: 0.5, ease: "power3.out" }, "<")
          .fromTo(ribbonBand, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.42, ease: "power2.out" }, "-=0.15")
          .fromTo(bow, { scale: 0, opacity: 0, rotation: -15 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.48, ease: "back.out(1.7)" }, "-=0.1")
          .fromTo(giftTag, { opacity: 0, y: 18, rotation: -6 }, { opacity: 1, y: 0, rotation: -3, duration: 0.45, ease: "power2.out" }, "-=0.2");
      } else {
        tl.to([giftTag, bow, ribbonBand, leftFold, rightFold, backPaper], {
          opacity: 0,
          duration: 0.28,
          ease: "power2.in",
        }).to(stemsGroup, { y: 0, scale: 1, duration: 0.38, ease: "power2.out" }, "-=0.15");
      }
    }

    function addStem(u, btnEl) {
      if (isWrapped) setWrappedState(false);
      if (stems.length >= BOUQUET_SLOTS.length) return;
      stems.push({ uid: `${u.id}-${Date.now()}-${Math.random()}`, universeId: u.id });
      animateFlyingStem(u.assets.flower, btnEl);
      burstPetals(u.assets.petals);
      renderBouquet();
    }

    function removeStem(uid) {
      if (isWrapped) setWrappedState(false);
      stems = stems.filter((s) => s.uid !== uid);
      renderBouquet();
    }

    FLORAL_UNIVERSES.forEach((u, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `orbit-card orbit-pos-${idx}`;
      btn.setAttribute("aria-label", `Add ${u.name} stem to bouquet`);
      btn.innerHTML = `
        <div class="orbit-img-wrap">
          <img src="${u.assets.flower}" alt="${u.name}" loading="lazy" />
        </div>
        <span class="orbit-name">${u.name}</span>
        <span class="orbit-add">+ Add Stem</span>
      `;
      btn.addEventListener("click", () => addStem(u, btn));
      orbit.appendChild(btn);
    });

    WRAP_STYLES.forEach((style, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `wrap-style-btn ${idx === 0 ? "active" : ""}`;
      btn.innerHTML = `<span class="wrap-swatch" style="background:${style.paperColor}"></span><span>${style.name}</span>`;
      btn.addEventListener("click", () => {
        currentWrap = style;
        document.querySelectorAll(".wrap-style-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        applyWrapTheme();
      });
      wrapStylesList.appendChild(btn);
    });

    resetBtn.addEventListener("click", () => {
      if (isWrapped) setWrappedState(false);
      stems = [];
      renderBouquet();
    });

    wrapBtn.addEventListener("click", () => {
      if (stems.length === 0) {
        stems = [
          { uid: "preset-1", universeId: "roses" },
          { uid: "preset-2", universeId: "peonies" },
          { uid: "preset-3", universeId: "lilies" },
        ];
        renderBouquet();
      }
      setWrappedState(!isWrapped);
    });

    applyWrapTheme();
    renderBouquet();
  }

  function initLanguageAndOccasionsAndFinale() {
    const langList = document.getElementById("language-list");
    const langGlow = document.getElementById("language-glow");
    const langOrbGlow = document.getElementById("language-orb-glow");
    const langImg = document.getElementById("language-flower-img");
    const langName = document.getElementById("language-name");
    const langQuote = document.getElementById("language-quote");
    const langDetail = document.getElementById("language-detail");

    function selectLanguage(u) {
      langGlow.style.background = `radial-gradient(circle at 75% 45%, ${u.colors.primary}44 0%, transparent 60%)`;
      langOrbGlow.style.backgroundColor = u.colors.primary;
      langImg.src = u.assets.flower;
      langImg.alt = u.name;
      langName.textContent = u.name;
      langQuote.textContent = `“${u.quote}”`;
      langDetail.textContent = u.emotionDetail;
      Array.from(langList.children).forEach((row, i) => {
        row.classList.toggle("active", FLORAL_UNIVERSES[i].id === u.id);
      });
    }

    FLORAL_UNIVERSES.forEach((u, idx) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = `language-row ${idx === 0 ? "active" : ""}`;
      row.innerHTML = `
        <div class="language-row-left">
          <span class="language-idx">${u.index}</span>
          <span class="language-word">${u.emotion}</span>
        </div>
        <span class="language-flower-label">${u.name}</span>
      `;
      row.addEventListener("mouseenter", () => selectLanguage(u));
      row.addEventListener("click", () => selectLanguage(u));
      langList.appendChild(row);
    });

    const occGrid = document.getElementById("occasions-grid");
    FLORAL_UNIVERSES.forEach((u) => {
      const card = document.createElement("article");
      card.className = "occasion-card";
      card.style.background = `linear-gradient(155deg, ${u.colors.soft}44 0%, #FFFDF9 72%)`;
      card.innerHTML = `
        <div class="occasion-top">
          <span class="occasion-tag">${u.occasion}</span>
          <span class="occasion-idx">${u.index}</span>
        </div>
        <div class="occasion-img-wrap">
          <img src="${u.assets.bouquet}" alt="${u.occasion} — ${u.name}" loading="lazy" />
        </div>
        <div>
          <h3>${u.name}</h3>
          <p>${u.occasionLine}</p>
        </div>
      `;
      occGrid.appendChild(card);
    });

    // Waterfall petals
    const allPetals = FLORAL_UNIVERSES.flatMap((u) => u.assets.petals.slice(0, 3));
    const wfHost = document.getElementById("waterfall-petals");
    const wfSection = document.getElementById("waterfall");
    allPetals.forEach((src, idx) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "";
      img.loading = "lazy";
      img.className = "waterfall-petal gpu-layer";
      img.style.left = `${4 + ((idx * 11) % 92)}%`;
      img.style.top = `${-12 + ((idx * 17) % 55)}%`;
      const sz = 34 + (idx % 4) * 14;
      img.style.width = `${sz}px`;
      img.style.height = `${sz}px`;
      img.style.opacity = String(0.45 + (idx % 3) * 0.2);
      wfHost.appendChild(img);
    });

    if (!reducedMotion && window.gsap && window.ScrollTrigger) {
      document.querySelectorAll(".waterfall-petal").forEach((drop, idx) => {
        const speed = 120 + (idx % 5) * 75;
        gsap.fromTo(
          drop,
          { y: -140 - (idx % 4) * 50, rotation: idx * 25 },
          {
            y: speed * 3.4,
            rotation: idx * 25 + (idx % 2 === 0 ? 180 : -180),
            ease: "none",
            scrollTrigger: { trigger: wfSection, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
    }

    // Grand Finale
    createPetalField(document.getElementById("finale-petals"), allPetals, "low");
    const finaleGrid = document.getElementById("finale-bouquets");
    FLORAL_UNIVERSES.forEach((u) => {
      const item = document.createElement("div");
      item.className = "grand-bouquet gpu-layer";
      item.innerHTML = `
        <div class="grand-bouquet-img-wrap">
          <img src="${u.assets.bouquet}" alt="${u.name}" loading="lazy" />
        </div>
        <div>
          <span class="grand-bouquet-idx" style="color:${u.colors.soft}">${u.index}</span>
          <span class="grand-bouquet-name">${u.name}</span>
        </div>
      `;
      finaleGrid.appendChild(item);
    });

    if (!reducedMotion && window.gsap && window.ScrollTrigger) {
      gsap.fromTo(
        ".grand-bouquet",
        { y: 55, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: "#finale", start: "top 72%", toggleActions: "play none none reverse" },
        }
      );
    }

    // Footer growing flowers
    const footerStems = document.getElementById("footer-stems");
    FLORAL_UNIVERSES.forEach((u, idx) => {
      const stem = document.createElement("div");
      stem.className = "footer-stem gpu-layer";
      stem.style.transform = `rotate(${(idx - 2.5) * 4}deg)`;
      stem.innerHTML = `<img src="${u.assets.flower}" alt="" loading="lazy" />`;
      footerStems.appendChild(stem);
    });

    if (!reducedMotion && window.gsap && window.ScrollTrigger) {
      gsap.fromTo(
        ".footer-stem",
        { yPercent: 55, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: "#footer", start: "top 82%", toggleActions: "play none none reverse" },
        }
      );
      gsap.fromTo(
        ".footer-wordmark",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: "#footer", start: "top 85%" },
        }
      );
    }
  }

  function initSmoothScroll() {
    let lenis = null;
    if (!reducedMotion && window.Lenis && window.gsap && window.ScrollTrigger) {
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    document.querySelectorAll("[data-scroll]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const selector = btn.getAttribute("data-scroll");
        if (!selector) return;
        if (lenis) {
          lenis.scrollTo(selector, {
            duration: 1.35,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
        } else {
          document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    const replayBtn = document.getElementById("replay-intro-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        sessionStorage.removeItem("bloom_intro_seen");
        window.scrollTo(0, 0);
        window.location.search = "?replay=1";
      });
    }

    return lenis;
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (window.gsap) {
      gsap.registerPlugin(
        window.ScrollTrigger,
        window.Draggable,
        window.Flip,
        window.MotionPathPlugin
      );
    }

    const lenisInstance = initSmoothScroll();
    initIntro(() => lenisInstance);
    initHero();
    initScrollBloom();
    initStory();
    initHorizontalCollection();
    initBouquetAtelier();
    initLanguageAndOccasionsAndFinale();

    if (window.ScrollTrigger) {
      window.setTimeout(() => ScrollTrigger.refresh(), 400);
    }
  });
})();
