(() => {
  const STORAGE_KEY = "ng_xmas_enabled";
  const root = document.documentElement;

  const getSavedState = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  };

  const setSavedState = (enabled) => {
    try {
      localStorage.setItem(STORAGE_KEY, String(enabled));
    } catch {
      // Ignora errori di storage (es. modalità restrittiva)
    }
  };

  const syncButtons = (enabled) => {
    document.querySelectorAll("[data-xmas-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(enabled));
      btn.textContent = enabled ? "Addobbi: ON" : "Addobbi: OFF";
    });
  };

  const buildLights = () => {
    if (document.querySelector(".xmas-lights")) return;

    const palette = ["#ef4444", "#22c55e", "#fbbf24", "#38bdf8", "#f43f5e"];
    const lights = document.createElement("div");
    lights.className = "xmas-lights";
    lights.setAttribute("aria-hidden", "true");

    const count = window.innerWidth < 640 ? 9 : 15;
    for (let i = 0; i < count; i++) {
      const bulb = document.createElement("span");
      const isSnowball = i % 4 === 2;
      bulb.className = isSnowball ? "xmas-bulb is-snowball" : "xmas-bulb";
      bulb.style.setProperty("--bulb-color", palette[i % palette.length]);
      bulb.style.setProperty("--bulb-delay", `${(i * 0.14).toFixed(2)}s`);
      lights.appendChild(bulb);
    }

    document.body.appendChild(lights);
  };

  const buildSnow = () => {
    if (document.querySelector(".xmas-layer")) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const flakeCount = prefersReduced ? 0 : window.innerWidth < 640 ? 22 : 42;
    if (flakeCount === 0) return;

    const layer = document.createElement("div");
    layer.className = "xmas-layer";
    layer.setAttribute("aria-hidden", "true");

    for (let i = 0; i < flakeCount; i++) {
      const flake = document.createElement("span");
      flake.className = "xmas-flake";

      const x = (Math.random() * 100).toFixed(2);
      const size = (4 + Math.random() * 5.5).toFixed(1);
      const duration = (8.5 + Math.random() * 9).toFixed(2);
      const swayDuration = (2.6 + Math.random() * 2.8).toFixed(2);
      const delay = (-Math.random() * 14).toFixed(2);
      const drift = (8 + Math.random() * 16).toFixed(1);
      const opacity = (0.35 + Math.random() * 0.55).toFixed(2);

      flake.style.setProperty("--x", `${x}%`);
      flake.style.setProperty("--size", `${size}px`);
      flake.style.setProperty("--duration", `${duration}s`);
      flake.style.setProperty("--sway-duration", `${swayDuration}s`);
      flake.style.setProperty("--delay", `${delay}s`);
      flake.style.setProperty("--drift", `${drift}px`);
      flake.style.setProperty("--opacity", opacity);

      layer.appendChild(flake);
    }

    document.body.appendChild(layer);
  };

  const attachSantaHatToBrand = () => {
    const brandSpan = document.querySelector("header a span.font-extrabold");
    if (!brandSpan || brandSpan.dataset.xmasHatApplied) return;

    const text = brandSpan.textContent || "";
    const trimmed = text.trim();
    if (!trimmed) return;

    const firstChar = trimmed[0];
    const rest = trimmed.slice(1);

    const anchor = document.createElement("span");
    anchor.className = "xmas-hat-anchor";
    anchor.textContent = firstChar;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 64 48");
    svg.setAttribute("class", "xmas-santa-hat");
    svg.setAttribute("aria-hidden", "true");

    const cap = document.createElementNS(svgNS, "path");
    cap.setAttribute("d", "M12 36 C16 14, 38 6, 54 22 C46 23, 38 27, 34 36 Z");
    cap.setAttribute("fill", "#ef4444");

    const trim = document.createElementNS(svgNS, "rect");
    trim.setAttribute("x", "8");
    trim.setAttribute("y", "33");
    trim.setAttribute("width", "32");
    trim.setAttribute("height", "9");
    trim.setAttribute("rx", "4.5");
    trim.setAttribute("fill", "#f8fafc");

    const pom = document.createElementNS(svgNS, "circle");
    pom.setAttribute("cx", "55");
    pom.setAttribute("cy", "23");
    pom.setAttribute("r", "6");
    pom.setAttribute("fill", "#ffffff");

    svg.append(cap, trim, pom);
    anchor.appendChild(svg);

    brandSpan.textContent = "";
    brandSpan.append(anchor, rest);
    brandSpan.dataset.xmasHatApplied = "true";
  };

  const applyState = (enabled) => {
    root.classList.toggle("xmas-off", !enabled);
    syncButtons(enabled);
  };

  const updateYear = () => {
    const yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    const enabled = getSavedState();
    buildLights();
    buildSnow();
    attachSantaHatToBrand();
    applyState(enabled);
    updateYear();

    document.addEventListener("click", (event) => {
      const toggle = event.target.closest("[data-xmas-toggle]");
      if (!toggle) return;
      const next = root.classList.contains("xmas-off");
      setSavedState(next);
      applyState(next);
    });
  });
})();