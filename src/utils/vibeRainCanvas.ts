interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

const MIN_DROP_COUNT = 28;
const DROP_DENSITY_DIVISOR = 9500;
const MIN_DROP_LENGTH = 10;
const DROP_LENGTH_RANGE = 18;
const MIN_DROP_SPEED = 3.2;
const DROP_SPEED_RANGE = 4.5;
const MIN_DROP_ALPHA = 0.14;
const DROP_ALPHA_RANGE = 0.28;
const RAIN_X_DRIFT = 0.14;
const RESPAWN_Y_OFFSET = 20;
const RESPAWN_X_PADDING = 40;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function createRainDrops(width: number, height: number): RainDrop[] {
  const count = Math.max(
    MIN_DROP_COUNT,
    Math.floor((width * height) / DROP_DENSITY_DIVISOR)
  );
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    len: MIN_DROP_LENGTH + Math.random() * DROP_LENGTH_RANGE,
    speed: MIN_DROP_SPEED + Math.random() * DROP_SPEED_RANGE,
    alpha: MIN_DROP_ALPHA + Math.random() * DROP_ALPHA_RANGE,
  }));
}

function syncCanvasDimensions(canvas: HTMLCanvasElement): RainDrop[] | null {
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    return null;
  }

  canvas.width = rect.width;
  canvas.height = rect.height;
  return createRainDrops(rect.width, rect.height);
}

function drawDrop(ctx: CanvasRenderingContext2D, drop: RainDrop): void {
  ctx.strokeStyle = `rgba(125, 211, 252, ${drop.alpha})`;
  ctx.beginPath();
  ctx.moveTo(drop.x, drop.y);
  ctx.lineTo(drop.x - drop.len * RAIN_X_DRIFT, drop.y + drop.len);
  ctx.stroke();
}

function advanceDrop(drop: RainDrop, canvas: HTMLCanvasElement): void {
  drop.y += drop.speed;
  drop.x -= drop.speed * RAIN_X_DRIFT;
  if (drop.y > canvas.height + RESPAWN_Y_OFFSET) {
    drop.y = -drop.len;
    drop.x = Math.random() * (canvas.width + RESPAWN_X_PADDING);
  }
}

function renderRainFrame(canvas: HTMLCanvasElement, drops: RainDrop[]): void {
  const ctx = canvas.getContext('2d');
  if (ctx === null) {
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineWidth = 1;
  for (const drop of drops) {
    drawDrop(ctx, drop);
    advanceDrop(drop, canvas);
  }
}

function clearRainCanvas(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (ctx !== null) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

export function startVibeRain(canvas: HTMLCanvasElement): () => void {
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
    clearRainCanvas(canvas);
    return () => undefined;
  }

  let drops = syncCanvasDimensions(canvas) ?? [];
  let rafId: number | null = null;
  let isStopped = false;

  function step(): void {
    if (isStopped) {
      return;
    }

    renderRainFrame(canvas, drops);
    rafId = window.requestAnimationFrame(step);
  }

  function handleResize(): void {
    const nextDrops = syncCanvasDimensions(canvas);
    if (nextDrops !== null) {
      drops = nextDrops;
    }
  }

  window.addEventListener('resize', handleResize);
  rafId = window.requestAnimationFrame(step);

  return () => {
    isStopped = true;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    window.removeEventListener('resize', handleResize);
    clearRainCanvas(canvas);
  };
}
