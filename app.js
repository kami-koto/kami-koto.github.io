(() => {
  const routes = ["home", "projekte", "kompetenzen", "werdegang", "kontakt"];
  let currentIndex = 0;

  const navButtons = Array.from(document.querySelectorAll(".nav-btn"));
  const indicator = document.getElementById("nav-indicator");
  const pages = Array.from(document.querySelectorAll(".page"));

  function updateIndicator(activeBtn) {
    if (!indicator || !activeBtn) return;
    const parentRect = activeBtn.parentElement.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const offsetLeft = btnRect.left - parentRect.left + activeBtn.parentElement.scrollLeft;
    indicator.style.width = `${btnRect.width}px`;
    indicator.style.transform = `translateX(${offsetLeft - 4}px)`;
  }

  function navigateTo(route, updateHash = true) {
    const nextIndex = routes.indexOf(route);
    if (nextIndex === -1) return;

    const direction = nextIndex >= currentIndex ? "enter-from-right" : "enter-from-left";
    currentIndex = nextIndex;

    navButtons.forEach((btn) => {
      const isMatch = btn.dataset.target === route;
      btn.classList.toggle("active", isMatch);
      if (isMatch) {
        updateIndicator(btn);
        btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });

    pages.forEach((page) => {
      page.classList.remove("active", "enter-from-right", "enter-from-left");
      if (page.dataset.route === route) {
        void page.offsetWidth;
        page.classList.add("active", direction);
      }
    });

    if (updateHash) {
      history.replaceState(null, "", `#${route}`);
    }

    if (route === "projekte" && window.__resizeCadViewer) {
      requestAnimationFrame(() => window.__resizeCadViewer());
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-target]");
    if (!trigger) return;
    const targetRoute = trigger.dataset.target;
    if (routes.includes(targetRoute)) {
      e.preventDefault();
      navigateTo(targetRoute);
    }
  });

  document.addEventListener("keydown", (e) => {
    const card = e.target.closest(".overview-card[data-target]");
    if (card && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      navigateTo(card.dataset.target);
    }
  });

  window.addEventListener("resize", () => {
    const activeBtn = document.querySelector(".nav-btn.active");
    updateIndicator(activeBtn);
  });

  window.addEventListener("hashchange", () => {
    const hashRoute = window.location.hash.replace("#", "").toLowerCase();
    if (routes.includes(hashRoute)) {
      navigateTo(hashRoute, false);
    }
  });

  // Initial route & indicator position
  const initialHash = window.location.hash.replace("#", "").toLowerCase();
  if (routes.includes(initialHash) && initialHash !== "home") {
    navigateTo(initialHash, false);
  } else {
    requestAnimationFrame(() => updateIndicator(navButtons[0]));
  }

  // Kompetenzen category filter
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const skillCards = Array.from(document.querySelectorAll(".skill-card"));

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

      skillCards.forEach((card) => {
        if (filter === "all") {
          card.classList.remove("dimmed", "highlighted");
        } else if (card.dataset.category === filter) {
          card.classList.remove("dimmed");
          card.classList.add("highlighted");
        } else {
          card.classList.add("dimmed");
          card.classList.remove("highlighted");
        }
      });
    });
  });

  // One-click email copy
  const copyBtn = document.getElementById("btn-copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email;
      const label = copyBtn.querySelector("span");
      try {
        await navigator.clipboard.writeText(email);
        label.textContent = "Kopiert!";
        setTimeout(() => {
          label.textContent = "E-Mail kopieren";
        }, 2000);
      } catch {
        label.textContent = email;
      }
    });
  }

  // Interactive 3D CAD Viewer (Three.js + automatic assets/model.glb detection)
  function initCadViewer() {
    const canvas = document.getElementById("cad-canvas");
    const container = document.getElementById("cad-dropzone");
    const sourceLabel = document.getElementById("viewer-source-label");
    const wireframeBtn = document.getElementById("btn-wireframe");
    const resetBtn = document.getElementById("btn-reset-cam");
    const fileInput = document.getElementById("glb-file-input");

    if (!canvas || !container || typeof THREE === "undefined") return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 100);
    const defaultCamPos = new THREE.Vector3(3.4, 2.5, 3.8);
    camera.position.copy(defaultCamPos);
    camera.lookAt(0, 0, 0);

    // Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x1b1b24, 1.1);
    scene.add(hemiLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.25);
    dirLight1.position.set(5, 8, 6);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x8fa4ff, 0.55);
    dirLight2.position.set(-5, -2, -4);
    scene.add(dirLight2);

    // Subtle CAD Reference Grid
    const gridHelper = new THREE.GridHelper(6, 12, 0x2f2f3d, 0x1c1c24);
    gridHelper.position.y = -0.85;
    scene.add(gridHelper);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    let isWireframe = false;

    function buildProceduralBracket() {
      const group = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x2b2d38,
        metalness: 0.45,
        roughness: 0.35
      });
      const accentMat = new THREE.MeshStandardMaterial({
        color: 0x64748b,
        metalness: 0.7,
        roughness: 0.25
      });

      // Base plate
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.18, 1.5), bodyMat);
      base.position.y = -0.55;
      group.add(base);

      // Angled ergonomic mount backplate (Stream Deck / peripheral mount style)
      const back = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.35, 0.16), bodyMat);
      back.position.set(0, 0.05, -0.42);
      back.rotation.x = -0.32;
      group.add(back);

      // Side reinforcement ribs
      [-1.08, 1.08].forEach((xPos) => {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 0.95), bodyMat);
        rib.position.set(xPos, -0.05, -0.15);
        group.add(rib);
      });

      // Front retention lip
      const lip = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.22, 0.14), accentMat);
      lip.position.set(0, -0.45, 0.68);
      group.add(lip);

      // M4 mounting bushings
      [
        [-0.85, -0.45, 0.25],
        [0.85, -0.45, 0.25],
        [-0.85, 0.35, -0.48],
        [0.85, 0.35, -0.48]
      ].forEach(([x, y, z]) => {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 20), accentMat);
        ring.position.set(x, y, z);
        if (y > 0) ring.rotation.x = Math.PI / 2 - 0.32;
        group.add(ring);
      });

      return group;
    }

    function setModel(object3d, labelText) {
      while (rootGroup.children.length > 0) {
        rootGroup.remove(rootGroup.children[0]);
      }

      const box = new THREE.Box3().setFromObject(object3d);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 2.6 / maxDim;

      object3d.position.sub(center);
      const wrapper = new THREE.Group();
      wrapper.add(object3d);
      wrapper.scale.setScalar(scale);

      rootGroup.add(wrapper);
      if (sourceLabel && labelText) {
        sourceLabel.textContent = labelText;
      }
    }

    // Load default procedural CAD bracket first
    setModel(buildProceduralBracket(), "3D-CAD VORSCHAU · MAUS ZUM DREHEN");

    // Auto-load assets/model.glb if placed by user
    if (typeof THREE.GLTFLoader !== "undefined") {
      const loader = new THREE.GLTFLoader();
      loader.load(
        "assets/model.glb",
        (gltf) => {
          setModel(gltf.scene, "FUSION 360 (.GLB) · MAUS ZUM DREHEN");
        },
        undefined,
        () => {
          // Keep procedural bracket cleanly if assets/model.glb is not added yet
        }
      );
    }

    // Local .glb preview via file picker or drag-and-drop
    function loadGlbFile(file) {
      if (!file || typeof THREE.GLTFLoader === "undefined") return;
      const url = URL.createObjectURL(file);
      const loader = new THREE.GLTFLoader();
      loader.load(url, (gltf) => {
        setModel(gltf.scene, `${file.name.toUpperCase()} · MAUS ZUM DREHEN`);
        URL.revokeObjectURL(url);
      });
    }

    if (fileInput) {
      fileInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
          loadGlbFile(e.target.files[0]);
        }
      });
    }

    container.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    container.addEventListener("drop", (e) => {
      e.preventDefault();
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
        loadGlbFile(e.dataTransfer.files[0]);
      }
    });

    if (wireframeBtn) {
      wireframeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        isWireframe = !isWireframe;
        wireframeBtn.textContent = isWireframe ? "Solid" : "Wireframe";
        rootGroup.traverse((child) => {
          if (child.isMesh && child.material) {
            child.material.wireframe = isWireframe;
          }
        });
      });
    }

    // Orbit rotation & zoom controls
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let autoRotate = true;

    container.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".viewer-hud-bottom")) return;
      isDragging = true;
      autoRotate = false;
      prevX = e.clientX;
      prevY = e.clientY;
    });

    window.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      rootGroup.rotation.y += dx * 0.01;
      rootGroup.rotation.x = Math.max(-1.1, Math.min(1.1, rootGroup.rotation.x + dy * 0.01));
    });

    window.addEventListener("pointerup", () => {
      isDragging = false;
    });

    container.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const factor = e.deltaY > 0 ? 1.08 : 0.92;
        camera.position.multiplyScalar(factor);
        const len = camera.position.length();
        if (len < 2.2) camera.position.setLength(2.2);
        if (len > 9.0) camera.position.setLength(9.0);
      },
      { passive: false }
    );

    if (resetBtn) {
      resetBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        rootGroup.rotation.set(0, 0, 0);
        camera.position.copy(defaultCamPos);
        camera.lookAt(0, 0, 0);
        autoRotate = true;
      });
    }

    function resize() {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
    }

    window.__resizeCadViewer = resize;
    window.addEventListener("resize", resize);
    resize();

    function animate() {
      requestAnimationFrame(animate);
      if (autoRotate && !isDragging) {
        rootGroup.rotation.y += 0.0045;
      }
      renderer.render(scene, camera);
    }
    animate();
  }

  initCadViewer();
})();
