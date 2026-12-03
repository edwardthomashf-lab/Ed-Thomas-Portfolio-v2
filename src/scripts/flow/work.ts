import { motionOn, onFrame, type Frame } from '../motion/ticker';
import { Water, type WaterItem } from './water';

/**
 * The work index: Ford as the lead, the client sites stacked beside it. The
 * grid itself stays still; the screenshots are what float.
 *
 * - Each thumbnail bobs on a slow swell of its own.
 * - Scrolling fast drags the surfaces, so they bow against the scroll.
 * - The cursor is a light over the water and ripples the card it's on.
 *
 * When WebGL2 is available the thumbnails are redrawn as a liquid surface
 * (see water.ts); otherwise a CSS highlight follows the cursor. With Motion
 * off everything is a plain image.
 */

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export function initWork(): void {
  const index = document.querySelector<HTMLElement>('[data-work]');
  if (!index) return;
  const canvas = index.querySelector<HTMLCanvasElement>('[data-work-gl]')!;
  const cards = [...index.querySelectorAll<HTMLElement>('[data-work-card]')];
  const medias = cards.map((c) => c.querySelector<HTMLElement>('[data-media]')!);
  const root = document.documentElement;

  /** Each thumbnail's box on the canvas, without the bob. */
  let rests: { x: number; y: number; w: number; h: number }[] = [];
  /** The canvas's top in page coordinates, so the cursor can be placed without reading layout per frame. */
  let canvasPageTop = 0;
  let canvasLeft = 0;
  const bobs = new Float32Array(cards.length);

  function measure() {
    const c = canvas.getBoundingClientRect();
    canvasPageTop = c.top + window.scrollY;
    canvasLeft = c.left;
    rests = medias.map((m, i) => {
      const r = m.getBoundingClientRect();
      return { x: r.left - c.left, y: r.top - c.top - bobs[i], w: r.width, h: r.height };
    });
    water?.resize();
  }

  let visible = false;
  let paused = false;
  let hoverIndex = -1;
  /** The cursor in viewport coordinates, or null when it's outside the index. */
  let client: { x: number; y: number } | null = null;
  let light = 0;
  let drag = 0;
  const hovers = new Float32Array(cards.length);

  let water: Water | null = null;
  let glTried = false;
  const glItems: WaterItem[] = medias.map((el, i) => ({ el, x: 0, y: 0, w: 0, h: 0, tex: i, hover: 0, seed: i * 1.7 }));

  const imagesOn = () => root.dataset.images !== 'off';
  const glActive = () => Boolean(water && !water.lost && motionOn() && imagesOn());
  const isDark = () =>
    root.dataset.theme === 'dark' || (root.dataset.theme === 'custom' && root.dataset.tone === 'dark');

  function syncGlClasses() {
    const on = glActive();
    medias.forEach((m, i) => m.classList.toggle('is-gl', on && Boolean(water?.hasTexture(i))));
    if (!on) water?.clear();
  }

  async function startWater() {
    if (glTried || !motionOn() || !imagesOn()) return;
    glTried = true;
    try {
      water = new Water(canvas, cards.length);
    } catch {
      water = null;
      return;
    }
    water.resize();
    await Promise.all(
      medias.map(async (media, i) => {
        const img = media.querySelector('img');
        if (!img) return;
        img.loading = 'eager';
        try {
          await img.decode();
        } catch {
          await new Promise((r) => img.addEventListener('load', r, { once: true }));
        }
        water?.setTexture(i, img);
        syncGlClasses();
      }),
    );
  }

  function resetStatic() {
    medias.forEach((m) => (m.style.translate = ''));
    bobs.fill(0);
    syncGlClasses();
  }

  function frame(f: Frame) {
    if (!motionOn() || !visible || paused || !rests.length) return;
    const dt = f.delta / 16.67;
    const t = f.time / 1000;

    // The float: a few pixels of slow bob, each card out of step with the others.
    for (let i = 0; i < medias.length; i++) {
      const bob = Math.sin(t * 0.8 + i * 1.3) * (i === 0 ? 2.5 : 1.5);
      medias[i].style.translate = `0 ${bob.toFixed(2)}px`;
      bobs[i] = bob;
    }

    if (!glActive()) return;
    drag += (clamp(f.velocity / 28, -1, 1) - drag) * Math.min(1, 0.12 * dt);
    light += ((client ? 1 : 0) - light) * Math.min(1, 0.08 * dt);
    const pointer = client ? { x: client.x - canvasLeft, y: client.y - (canvasPageTop - f.scroll) } : null;

    for (let i = 0; i < glItems.length; i++) {
      hovers[i] += ((i === hoverIndex ? 1 : 0) - hovers[i]) * Math.min(1, 0.09 * dt);
      const g = glItems[i];
      const rest = rests[i];
      g.hover = hovers[i];
      g.x = rest.x;
      g.y = rest.y + bobs[i];
      g.w = rest.w;
      g.h = rest.h;
    }
    water!.render(glItems, { time: f.time, velocity: drag, pointer, light, dark: isDark() });
  }

  index.addEventListener('pointermove', (e) => {
    client = { x: e.clientX, y: e.clientY };
    if (hoverIndex >= 0 && !glActive()) {
      const m = medias[hoverIndex].getBoundingClientRect();
      medias[hoverIndex].style.setProperty('--mx', `${((e.clientX - m.left) / m.width) * 100}%`);
      medias[hoverIndex].style.setProperty('--my', `${((e.clientY - m.top) / m.height) * 100}%`);
    }
  });
  index.addEventListener('pointerleave', () => (client = null));

  // `cards` are Ford's button and the client rows' <li>s, so hovering
  // anywhere on a row counts.
  cards.forEach((card, i) => {
    card.addEventListener('pointerenter', () => {
      hoverIndex = i;
      medias[i].style.setProperty('--sheen', '1');
    });
    card.addEventListener('pointerleave', () => {
      if (hoverIndex === i) hoverIndex = -1;
      medias[i].style.setProperty('--sheen', '0');
    });
  });

  // Only animate while the index is near the screen; build WebGL lazily.
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) startWater();
    },
    { rootMargin: '25% 0px' },
  ).observe(index);

  // The page above can change height (fonts, images), which moves the canvas.
  new ResizeObserver(measure).observe(document.body);
  document.fonts?.ready.then(measure);
  measure();

  document.addEventListener('overlay:open', () => (paused = true));
  document.addEventListener('overlay:close', () => {
    paused = false;
    hoverIndex = -1;
  });
  document.addEventListener('settings:change', () => {
    if (!motionOn()) resetStatic();
    else {
      measure();
      startWater();
    }
    syncGlClasses();
  });

  onFrame(frame);
}
