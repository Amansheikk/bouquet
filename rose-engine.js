(function (global) {
  "use strict";

  const GOLDEN_ANGLE = 2.399963229728653;

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
  }

  function seeded(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function createVelvetTextures() {
    const size = 512;
    const colorCanvas = document.createElement("canvas");
    colorCanvas.width = size;
    colorCanvas.height = size;
    const ctx = colorCanvas.getContext("2d");

    // Rich crimson velvet vertical gradient (base claw -> petal edge)
    const grad = ctx.createLinearGradient(0, size, 0, 0);
    grad.addColorStop(0.0, "#24020B");
    grad.addColorStop(0.18, "#5A071E");
    grad.addColorStop(0.55, "#8F1238");
    grad.addColorStop(0.86, "#C41E3A");
    grad.addColorStop(1.0, "#DE3153");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle radial edge darkening for depth
    const rad = ctx.createRadialGradient(size * 0.5, size * 0.42, size * 0.12, size * 0.5, size * 0.5, size * 0.62);
    rad.addColorStop(0, "rgba(255, 190, 205, 0.08)");
    rad.addColorStop(0.65, "rgba(120, 8, 36, 0.0)");
    rad.addColorStop(1, "rgba(24, 2, 10, 0.34)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, size, size);

    // Bump / vein canvas
    const bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const bctx = bumpCanvas.getContext("2d");
    bctx.fillStyle = "#808080";
    bctx.fillRect(0, 0, size, size);

    // Fan organic botanical veins from bottom claw upward
    for (let i = 0; i < 64; i++) {
      const t = i / 63;
      const spread = (t - 0.5) * 2.0;
      const startX = size * (0.5 + spread * 0.06);
      const cpX = size * (0.5 + spread * 0.48);
      const cpY = size * 0.52;
      const endX = size * (0.5 + spread * 0.92);
      const endY = size * (0.04 + Math.abs(spread) * 0.14);

      ctx.beginPath();
      ctx.moveTo(startX, size);
      ctx.quadraticCurveTo(cpX, cpY, endX, endY);
      ctx.strokeStyle = i % 3 === 0 ? "rgba(255, 180, 196, 0.07)" : "rgba(38, 2, 12, 0.16)";
      ctx.lineWidth = i % 4 === 0 ? 1.8 : 0.9;
      ctx.stroke();

      bctx.beginPath();
      bctx.moveTo(startX, size);
      bctx.quadraticCurveTo(cpX, cpY, endX, endY);
      bctx.strokeStyle = i % 2 === 0 ? "rgba(210, 210, 210, 0.22)" : "rgba(70, 70, 70, 0.22)";
      bctx.lineWidth = 1.4;
      bctx.stroke();
    }

    // Velvet micro-grain
    for (let i = 0; i < 3600; i++) {
      const gx = seeded(i * 3 + 1) * size;
      const gy = seeded(i * 3 + 2) * size;
      const alpha = 0.025 + seeded(i * 3 + 3) * 0.035;
      ctx.fillStyle = i % 2 === 0 ? `rgba(255,220,230,${alpha})` : `rgba(18,2,8,${alpha})`;
      ctx.fillRect(gx, gy, 1.4, 1.4);
      bctx.fillStyle = i % 2 === 0 ? "rgba(165,165,165,0.12)" : "rgba(95,95,95,0.12)";
      bctx.fillRect(gx, gy, 1.5, 1.5);
    }

    const colorTex = new THREE.CanvasTexture(colorCanvas);
    colorTex.encoding = THREE.sRGBEncoding;
    colorTex.needsUpdate = true;

    const bumpTex = new THREE.CanvasTexture(bumpCanvas);
    bumpTex.needsUpdate = true;

    return { colorTex, bumpTex };
  }

  function createLeafTexture() {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    const grad = ctx.createLinearGradient(0, size, 0, 0);
    grad.addColorStop(0, "#192C14");
    grad.addColorStop(0.5, "#26421D");
    grad.addColorStop(1, "#355729");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Central midrib
    ctx.beginPath();
    ctx.moveTo(size * 0.5, size);
    ctx.lineTo(size * 0.5, 0);
    ctx.strokeStyle = "rgba(145, 185, 110, 0.35)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Lateral leaf veins
    for (let i = 1; i <= 10; i++) {
      const y = size * (1 - i / 11);
      ctx.beginPath();
      ctx.moveTo(size * 0.5, y);
      ctx.quadraticCurveTo(size * 0.25, y - 8, size * 0.06, y - 24);
      ctx.moveTo(size * 0.5, y);
      ctx.quadraticCurveTo(size * 0.75, y - 8, size * 0.94, y - 24);
      ctx.strokeStyle = "rgba(145, 185, 110, 0.22)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    tex.needsUpdate = true;
    return tex;
  }

  function createPetalGeometry(opts) {
    const segU = 14;
    const segV = 16;
    const width = opts.width;
    const height = opts.height;
    const cupClosed = opts.cupClosed;
    const cupOpen = opts.cupOpen;
    const reflex = opts.reflex;
    const seed = opts.seed;

    const basePos = [];
    const openPos = [];
    const uvs = [];
    const indices = [];

    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV;
      // Natural rose petal silhouette: slender base claw, wide rounded shoulders, subtle upper cleft
      const silhouette =
        0.12 +
        0.88 * Math.pow(Math.sin(Math.min(1, v * 0.94 + 0.04) * Math.PI * 0.84), 0.78);

      for (let iu = 0; iu <= segU; iu++) {
        const uNorm = iu / segU;
        const u = uNorm * 2 - 1; // -1..1

        const cleft = 1.0 - 0.05 * Math.exp(-u * u * 18) * smoothstep(0.65, 1.0, v);
        const xBase = u * width * 0.5 * silhouette;
        const yBase = v * height * cleft;

        // Closed bud vertex coordinates: cupped inward (-Z), tip pinched softly inward
        const zCup0 = -cupClosed * (u * u) * Math.sin(v * Math.PI * 0.92 + 0.15);
        const zPinch0 = -0.18 * Math.pow(v, 1.8) - 0.055 * u * Math.sin(v * Math.PI);
        const zBase = zCup0 + zPinch0;

        basePos.push(xBase, yBase, zBase);

        // Open bloom morph target: slightly wider relaxed shoulders, outward curled lip (+Z)
        const xOpen = xBase * (1.0 + 0.12 * v);
        const reflexT = Math.max(0, v - 0.42) / 0.58;
        const yDrop = Math.pow(reflexT, 2.1) * reflex * 0.24;
        const yOpen = yBase - yDrop;

        const zCup1 = -cupOpen * (u * u) * (1.0 - 0.45 * reflexT);
        const zCurl1 = Math.pow(reflexT, 1.85) * reflex;
        const ruffle = 0.026 * Math.sin(u * Math.PI * 2.5 + seed) * Math.pow(v, 1.4);
        const zOpen = zCup1 + zCurl1 + ruffle;

        openPos.push(xOpen, yOpen, zOpen);
        uvs.push(uNorm, v);
      }
    }

    for (let iv = 0; iv < segV; iv++) {
      for (let iu = 0; iu < segU; iu++) {
        const a = iv * (segU + 1) + iu;
        const b = a + 1;
        const c = a + (segU + 1);
        const d = c + 1;
        indices.push(a, b, d, a, d, c);
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.Float32BufferAttribute(basePos, 3));
    geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geom.setIndex(indices);
    geom.computeVertexNormals();

    // Compute smooth normals on the open state too so GPU morph normal blending lights curled edges realistically
    const openGeom = new THREE.BufferGeometry();
    openGeom.setAttribute("position", new THREE.Float32BufferAttribute(openPos, 3));
    openGeom.setIndex(indices);
    openGeom.computeVertexNormals();

    geom.morphAttributes.position = [openGeom.getAttribute("position")];
    geom.morphAttributes.normal = [openGeom.getAttribute("normal")];

    return geom;
  }

  function createSepalGeometry() {
    const segU = 8;
    const segV = 12;
    const basePos = [];
    const openPos = [];
    const uvs = [];
    const indices = [];

    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV;
      const w = 0.24 * Math.sin((1 - v * 0.88) * Math.PI * 0.72) * (1 - Math.pow(v, 2.4) * 0.88);
      for (let iu = 0; iu <= segU; iu++) {
        const uNorm = iu / segU;
        const u = uNorm * 2 - 1;
        const x = u * w;
        const y0 = v * 0.92;
        const z0 = -0.14 * Math.pow(v, 1.5) - 0.04 * u * u;
        basePos.push(x, y0, z0);

        // Open sepal curls gently backward/outward at the pointed tip
        const y1 = y0 * 0.92;
        const z1 = 0.28 * Math.pow(v, 2.0) - 0.03 * u * u;
        openPos.push(x, y1, z1);
        uvs.push(uNorm, v);
      }
    }

    for (let iv = 0; iv < segV; iv++) {
      for (let iu = 0; iu < segU; iu++) {
        const a = iv * (segU + 1) + iu;
        const b = a + 1;
        const c = a + (segU + 1);
        const d = c + 1;
        indices.push(a, b, d, a, d, c);
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.Float32BufferAttribute(basePos, 3));
    geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geom.setIndex(indices);
    geom.computeVertexNormals();

    const openGeom = new THREE.BufferGeometry();
    openGeom.setAttribute("position", new THREE.Float32BufferAttribute(openPos, 3));
    openGeom.setIndex(indices);
    openGeom.computeVertexNormals();

    geom.morphAttributes.position = [openGeom.getAttribute("position")];
    geom.morphAttributes.normal = [openGeom.getAttribute("normal")];
    return geom;
  }

  function createLeafBladeGeometry(width, length) {
    const geom = new THREE.PlaneGeometry(width, length, 8, 12);
    geom.translate(0, length * 0.5, 0);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const v = y / length;
      const u = x / (width * 0.5);
      const shape = Math.sin(Math.pow(v, 0.72) * Math.PI);
      const arch = Math.pow(v, 1.65) * 0.28;
      const fold = Math.abs(u) * 0.05;
      pos.setX(i, x * shape);
      pos.setZ(i, arch + fold);
    }
    geom.computeVertexNormals();
    return geom;
  }

  class BloomRoseEngine {
    constructor(container, options = {}) {
      this.container = container;
      this.options = options;
      this.bloomProgress = 0;
      this.targetBloom = 0;
      this.lightStrength = options.initialLight !== undefined ? options.initialLight : 1;
      this.cameraPush = options.initialCameraZ || 5.05;
      this.ambientActive = true;
      this.mouseX = 0;
      this.mouseY = 0;
      this.disposed = false;
      this.rafId = 0;
      this.clock = new THREE.Clock();

      this.initScene();
      this.buildRose();
      this.buildDust();
      this.bindEvents();
      this.renderFrame();
    }

    initScene() {
      const w = Math.max(1, this.container.clientWidth || 480);
      const h = Math.max(1, this.container.clientHeight || 480);

      this.scene = new THREE.Scene();

      this.camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 40);
      this.baseCameraY = 0.12;
      this.camera.position.set(0, this.baseCameraY, this.cameraPush);
      this.camera.lookAt(0, 0.08, 0);

      this.renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));
      this.renderer.setSize(w, h);
      this.renderer.setClearColor(0x000000, 0);
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.15;

      this.renderer.domElement.style.width = "100%";
      this.renderer.domElement.style.height = "100%";
      this.renderer.domElement.style.display = "block";
      this.renderer.domElement.style.pointerEvents = "none";
      this.container.appendChild(this.renderer.domElement);

      // Studio lighting rig
      this.ambientLight = new THREE.AmbientLight(0x3a0b1a, 0.55);
      this.scene.add(this.ambientLight);

      this.keyLight = new THREE.SpotLight(0xfff1e7, 2.4, 22, Math.PI / 4, 0.72, 1.2);
      this.keyLight.position.set(2.4, 3.8, 4.2);
      this.scene.add(this.keyLight);

      this.fillLight = new THREE.DirectionalLight(0xc9ab82, 0.78);
      this.fillLight.position.set(-3.2, 1.6, 2.8);
      this.scene.add(this.fillLight);

      // Crimson rim backlight that intensifies as petals open
      this.rimLight = new THREE.PointLight(0xe01b4c, 0.85, 14);
      this.rimLight.position.set(-0.4, 0.85, -2.2);
      this.scene.add(this.rimLight);

      this.topRimLight = new THREE.SpotLight(0xff9eb5, 0.9, 16, Math.PI / 3, 0.85, 1.0);
      this.topRimLight.position.set(0.2, 3.2, -3.0);
      this.scene.add(this.topRimLight);
    }

    buildRose() {
      const { colorTex, bumpTex } = createVelvetTextures();
      const leafTex = createLeafTexture();

      this.rootGroup = new THREE.Group();
      this.rootGroup.position.set(0, 0.06, 0);
      this.scene.add(this.rootGroup);

      this.stemGroup = new THREE.Group();
      this.rootGroup.add(this.stemGroup);

      const greenMat = new THREE.MeshStandardMaterial({
        map: leafTex,
        color: 0x3b5c2d,
        roughness: 0.56,
        metalness: 0.02,
        side: THREE.DoubleSide,
      });

      // Organic curved stem
      const stemCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.06, -3.6, -0.04),
        new THREE.Vector3(-0.04, -2.1, 0.03),
        new THREE.Vector3(0.02, -1.0, 0.01),
        new THREE.Vector3(0.0, -0.25, 0.0),
      ]);
      const stemGeo = new THREE.TubeGeometry(stemCurve, 28, 0.056, 12, false);
      const stemMesh = new THREE.Mesh(stemGeo, greenMat);
      this.stemGroup.add(stemMesh);

      // Subtle thorns
      const thornGeo = new THREE.ConeGeometry(0.032, 0.13, 8);
      [
        { y: -1.15, x: 0.05, rz: -1.2, ry: 0.2 },
        { y: -1.78, x: -0.05, rz: 1.25, ry: -0.5 },
        { y: -2.55, x: 0.04, rz: -1.15, ry: 1.4 },
      ].forEach((t) => {
        const thorn = new THREE.Mesh(thornGeo, greenMat);
        thorn.position.set(t.x, t.y, 0.01);
        thorn.rotation.set(0, t.ry, t.rz);
        this.stemGroup.add(thorn);
      });

      // Two balanced compound leaf branches framed cleanly below the bloom
      const leafSpecs = [
        { y: -0.76, ry: 0.45, tilt: 0.92, scale: 0.88 },
        { y: -1.24, ry: -2.35, tilt: 0.98, scale: 0.98 },
      ];
      leafSpecs.forEach((ls) => {
        const branch = new THREE.Group();
        branch.position.set(0, ls.y, 0);
        branch.rotation.set(ls.tilt, ls.ry, 0);

        const mainLeaf = new THREE.Mesh(createLeafBladeGeometry(0.46 * ls.scale, 0.88 * ls.scale), greenMat);
        branch.add(mainLeaf);

        [-1, 1].forEach((side) => {
          const sideLeaf = new THREE.Mesh(createLeafBladeGeometry(0.32 * ls.scale, 0.62 * ls.scale), greenMat);
          sideLeaf.position.set(side * 0.06, 0.22, 0.02);
          sideLeaf.rotation.set(0.18, side * 0.22, -side * 0.72);
          branch.add(sideLeaf);
        });
        this.stemGroup.add(branch);
      });

      // Calyx / receptacle cup
      const calyxPoints = [
        new THREE.Vector2(0.055, -0.36),
        new THREE.Vector2(0.085, -0.24),
        new THREE.Vector2(0.21, -0.10),
        new THREE.Vector2(0.24, 0.02),
        new THREE.Vector2(0.18, 0.05),
      ];
      const calyxGeo = new THREE.LatheGeometry(calyxPoints, 20);
      const calyxMesh = new THREE.Mesh(calyxGeo, greenMat);
      this.stemGroup.add(calyxMesh);

      // Head group
      this.headGroup = new THREE.Group();
      this.headGroup.position.set(0, 0.02, 0);
      this.rootGroup.add(this.headGroup);

      // 5 Articulated green sepals
      this.sepals = [];
      const sepalGeo = createSepalGeometry();
      for (let i = 0; i < 5; i++) {
        const yaw = new THREE.Group();
        yaw.rotation.y = (i / 5) * Math.PI * 2 + 0.25;
        const pivot = new THREE.Group();
        pivot.position.set(0, -0.02, 0.21);

        const mesh = new THREE.Mesh(sepalGeo, greenMat);
        mesh.morphTargetInfluences = [0];
        pivot.add(mesh);
        yaw.add(pivot);
        this.headGroup.add(yaw);

        this.sepals.push({
          pivot,
          mesh,
          start: 0.12 + i * 0.015,
          end: 0.44 + i * 0.015,
          closedX: -0.16,
          openX: 1.92 + (i % 2) * 0.14,
        });
      }

      // Velvet Crimson Petal Material
      this.petalMat = new THREE.MeshPhysicalMaterial({
        map: colorTex,
        bumpMap: bumpTex,
        bumpScale: 0.032,
        color: new THREE.Color(0xffffff),
        roughness: 0.54,
        metalness: 0.02,
        sheen: 1.0,
        sheenRoughness: 0.4,
        sheenColor: new THREE.Color(0xff7293),
        clearcoat: 0.08,
        clearcoatRoughness: 0.35,
        emissive: new THREE.Color(0x3a0414),
        emissiveIntensity: 0.22,
        side: THREE.DoubleSide,
      });

      // 34 Botanical Spiral Petals across 4 progressive whorls (inner -> outer)
      this.petals = [];
      const totalPetals = 34;
      for (let i = 0; i < totalPetals; i++) {
        const whorlNorm = i / (totalPetals - 1); // 0 = innermost heart, 1 = outermost guard petal
        const jitter = (seeded(i * 7 + 5) - 0.5) * 0.08;

        const width = 0.44 + whorlNorm * 0.68;
        const height = 0.86 + whorlNorm * 0.44;
        const radius = 0.045 + Math.pow(whorlNorm, 0.92) * 0.23;
        const yOffset = 0.06 - whorlNorm * 0.08;

        const geom = createPetalGeometry({
          width,
          height,
          cupClosed: 0.28 + (1 - whorlNorm) * 0.14,
          cupOpen: 0.18 + whorlNorm * 0.08,
          reflex: 0.18 + Math.pow(whorlNorm, 1.1) * 0.52,
          seed: i * 1.37,
        });

        const yaw = new THREE.Group();
        yaw.rotation.y = i * GOLDEN_ANGLE;

        const pivot = new THREE.Group();
        pivot.position.set(0, yOffset, radius);

        const mesh = new THREE.Mesh(geom, this.petalMat);
        mesh.morphTargetInfluences = [0];
        pivot.add(mesh);
        yaw.add(pivot);
        this.headGroup.add(yaw);

        // Outer petals release first (0.16..0.62), inner spiral loosens later (0.56..0.98)
        const openStart = 0.62 - whorlNorm * 0.48 + jitter * 0.4;
        const openEnd = Math.min(1.0, openStart + 0.36 + (1 - whorlNorm) * 0.08);
        const closedTilt = -0.14 + whorlNorm * 0.08;
        const openTilt = 0.24 + Math.pow(whorlNorm, 1.05) * 1.12 + jitter * 0.6;

        this.petals.push({
          pivot,
          mesh,
          whorlNorm,
          openStart: Math.max(0.08, openStart),
          openEnd,
          closedTilt,
          openTilt,
          baseYaw: i * GOLDEN_ANGLE,
          yaw,
        });
      }

      // Tilt the flower head delicately toward the macro camera
      this.rootGroup.rotation.x = 0.14;
      this.applyBloom(0);
    }

    buildDust() {
      const count = 42;
      const positions = new Float32Array(count * 3);
      this.dustSeeds = [];
      for (let i = 0; i < count; i++) {
        const x = (seeded(i * 5 + 1) - 0.5) * 4.4;
        const y = (seeded(i * 5 + 2) - 0.5) * 3.6;
        const z = (seeded(i * 5 + 3) - 0.5) * 2.8;
        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;
        this.dustSeeds.push({ x, y, z, speed: 0.3 + seeded(i * 5 + 4) * 0.5, phase: seeded(i * 5 + 5) * 6.28 });
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      this.dustMat = new THREE.PointsMaterial({
        color: 0xf4dec4,
        size: 0.028,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
      });
      this.dustPoints = new THREE.Points(geo, this.dustMat);
      this.scene.add(this.dustPoints);
    }

    bindEvents() {
      this.onResize = () => {
        if (this.disposed || !this.container) return;
        const w = Math.max(1, this.container.clientWidth);
        const h = Math.max(1, this.container.clientHeight);
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
      };
      window.addEventListener("resize", this.onResize);

      // Subtle desktop mouse parallax; automatically skipped on touch devices
      this.isFinePointer = window.matchMedia("(pointer: fine)").matches;
      this.onPointerMove = (e) => {
        if (!this.isFinePointer || this.disposed) return;
        this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        this.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
      };
      if (this.isFinePointer) {
        window.addEventListener("pointermove", this.onPointerMove, { passive: true });
      }

      // Pause WebGL render loop automatically when scrolled offscreen to save battery/GPU
      this.isVisible = true;
      this.observer = new IntersectionObserver(
        (entries) => {
          this.isVisible = entries[0].isIntersecting;
          if (this.isVisible && !this.rafId && !this.disposed) {
            this.clock.getDelta();
            this.renderFrame();
          }
        },
        { threshold: 0.02 }
      );
      this.observer.observe(this.container);
    }

    setBloomProgress(p) {
      this.targetBloom = clamp01(p);
    }

    setLighting(strength) {
      this.lightStrength = Math.max(0, strength);
    }

    setCameraZ(z) {
      this.cameraPush = z;
    }

    setDustOpacity(op) {
      if (this.dustMat) this.dustMat.opacity = op;
    }

    applyBloom(p) {
      this.bloomProgress = p;

      // Sepals unhinge outward and downward
      for (let i = 0; i < this.sepals.length; i++) {
        const s = this.sepals[i];
        const st = smoothstep(s.start, s.end, p);
        s.pivot.rotation.x = s.closedX + (s.openX - s.closedX) * st;
        s.mesh.morphTargetInfluences[0] = st;
      }

      // Spiral petals unfold layer by layer
      for (let i = 0; i < this.petals.length; i++) {
        const pt = this.petals[i];
        const t = smoothstep(pt.openStart, pt.openEnd, p);
        pt.pivot.rotation.x = pt.closedTilt + (pt.openTilt - pt.closedTilt) * t;
        pt.mesh.morphTargetInfluences[0] = t;
      }

      // Crimson edge & inner backlight intensifies as rose opens
      const glowFactor = smoothstep(0.35, 0.95, p);
      this.rimLight.intensity = (0.4 + glowFactor * 2.1) * this.lightStrength;
      this.topRimLight.intensity = (0.5 + glowFactor * 1.4) * this.lightStrength;
      this.keyLight.intensity = (0.08 + this.lightStrength * 2.4) * (0.85 + p * 0.25);
      this.fillLight.intensity = 0.72 * this.lightStrength;
      this.ambientLight.intensity = 0.14 + 0.45 * this.lightStrength;
      this.petalMat.emissiveIntensity = 0.14 + glowFactor * 0.22;
    }

    renderFrame() {
      if (this.disposed || !this.isVisible) {
        this.rafId = 0;
        return;
      }
      this.rafId = requestAnimationFrame(() => this.renderFrame());

      const t = this.clock.getElapsedTime();
      const diff = this.targetBloom - this.bloomProgress;
      const nextBloom = Math.abs(diff) > 0.0005 ? this.bloomProgress + diff * 0.14 : this.targetBloom;
      this.applyBloom(nextBloom);

      // Gentle living breathing motion in stem & flower head
      if (this.ambientActive) {
        this.rootGroup.rotation.z = Math.sin(t * 0.75) * 0.018 + this.mouseX * -0.04;
        this.rootGroup.rotation.y = Math.sin(t * 0.45) * 0.06 + this.mouseX * 0.1;
        this.rootGroup.rotation.x = 0.14 + Math.cos(t * 0.6) * 0.014 + this.mouseY * 0.05;
      }

      // Smooth camera parallax + subtle directional spotlight response
      const targetCamX = this.mouseX * 0.22;
      const targetCamY = this.baseCameraY - this.mouseY * 0.14;
      this.camera.position.x += (targetCamX - this.camera.position.x) * 0.06;
      this.camera.position.y += (targetCamY - this.camera.position.y) * 0.06;
      this.camera.position.z += (this.cameraPush - this.camera.position.z) * 0.1;
      this.camera.lookAt(0, 0.08, 0);

      this.keyLight.position.x = 2.4 + this.mouseX * 0.55;
      this.keyLight.position.y = 3.8 - this.mouseY * 0.45;

      // Atmospheric floating dust
      if (this.dustPoints && this.ambientActive) {
        const pos = this.dustPoints.geometry.attributes.position;
        for (let i = 0; i < this.dustSeeds.length; i++) {
          const d = this.dustSeeds[i];
          pos.setY(i, d.y + Math.sin(t * d.speed + d.phase) * 0.14);
          pos.setX(i, d.x + Math.cos(t * d.speed * 0.7 + d.phase) * 0.08);
        }
        pos.needsUpdate = true;
      }

      this.renderer.render(this.scene, this.camera);
    }

    dispose() {
      this.disposed = true;
      cancelAnimationFrame(this.rafId);
      if (this.observer) this.observer.disconnect();
      window.removeEventListener("resize", this.onResize);
      if (this.isFinePointer) {
        window.removeEventListener("pointermove", this.onPointerMove);
      }
      this.scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      this.renderer.dispose();
      if (this.renderer.domElement.parentNode === this.container) {
        this.container.removeChild(this.renderer.domElement);
      }
    }
  }

  if (typeof global.THREE === "undefined") {
    return;
  }

  global.BloomRoseEngine = BloomRoseEngine;
})(window);
