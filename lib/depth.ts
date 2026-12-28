/**
 * Couche d'immersion 3D — progressive, sans dépendance.
 * - Héros d'accueil : parallaxe pointeur/scroll.
 * - Parallaxe de profondeur au défilement sur les médias pleine largeur.
 * Tout est désactivé si l'utilisateur préfère réduire les mouvements.
 */
const REDUCE = "(prefers-reduced-motion: reduce)";
const FINE = "(hover: hover) and (pointer: fine)";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function prefersReducedMotion() {
  return window.matchMedia(REDUCE).matches;
}

function hasFinePointer() {
  return window.matchMedia(FINE).matches;
}

/* ------------------------------------------------------------------ */
/* A. Héros d'accueil : scène de profondeur                            */
/* ------------------------------------------------------------------ */

function initHeroParallax(hero: HTMLElement, signal: AbortSignal) {
  // Pointeur : valeurs lissées (lerp) pour un mouvement soyeux sans transition CSS.
  const pointer = { tx: 0, ty: 0, x: 0, y: 0, raf: 0 };

  const write = () => {
    hero.style.setProperty("--mx", pointer.x.toFixed(4));
    hero.style.setProperty("--my", pointer.y.toFixed(4));
  };

  const tick = () => {
    pointer.raf = 0;
    pointer.x += (pointer.tx - pointer.x) * 0.14;
    pointer.y += (pointer.ty - pointer.y) * 0.14;
    const settled = Math.abs(pointer.tx - pointer.x) < 0.002 && Math.abs(pointer.ty - pointer.y) < 0.002;
    if (settled) {
      pointer.x = pointer.tx;
      pointer.y = pointer.ty;
    }
    write();
    if (!settled) pointer.raf = requestAnimationFrame(tick);
  };

  const queue = () => {
    if (!pointer.raf) pointer.raf = requestAnimationFrame(tick);
  };

  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch" || !hasFinePointer()) return;
    const rect = hero.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.tx = clamp(((e.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
    pointer.ty = clamp(((e.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
    queue();
  }, { passive: true, signal });

  hero.addEventListener("pointerleave", () => {
    pointer.tx = 0;
    pointer.ty = 0;
    queue();
  }, { passive: true, signal });

  // Défilement : l'image de fond retarde.
  return () => {
    const rect = hero.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    if (rect.bottom < -240 || rect.top > vh + 240) return;
    const progress = clamp(-rect.top / Math.max(1, rect.height), 0, 1);
    hero.style.setProperty("--scroll-y", `${(progress * 38).toFixed(1)}px`);
  };
}

/* ------------------------------------------------------------------ */
/* B. Parallaxe de profondeur sur les médias pleine largeur            */
/* ------------------------------------------------------------------ */

function initMediaDepths() {
  const wraps = document.querySelectorAll<HTMLElement>("[data-depth]");
  return Array.from(wraps).map((wrap) => () => {
    const rect = wrap.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    if (rect.bottom < -120 || rect.top > vh + 120) return;
    const center = rect.top + rect.height / 2;
    const span = vh / 2 + rect.height / 2;
    const n = clamp((center - vh / 2) / Math.max(1, span), -1, 1);
    wrap.style.setProperty("--depth-n", n.toFixed(3));
  });
}

/* ------------------------------------------------------------------ */
/* Boot                                                                */
/* ------------------------------------------------------------------ */

/** Active les effets de la page courante jusqu'à l'abandon de `signal`. */
export function initDepth(signal: AbortSignal) {
  if (prefersReducedMotion()) return;

  const scrollTasks: (() => void)[] = [];

  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (hero) {
    scrollTasks.push(initHeroParallax(hero, signal));
  }

  scrollTasks.push(...initMediaDepths());

  if (scrollTasks.length) {
    let ticking = false;
    const run = () => {
      ticking = false;
      for (const task of scrollTasks) task();
    };
    const request = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(run);
    };
    window.addEventListener("scroll", request, { passive: true, signal });
    window.addEventListener("resize", request, { signal });
    run();
  }
}
