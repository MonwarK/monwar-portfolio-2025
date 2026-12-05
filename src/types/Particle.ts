interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  /** Rendered offset toward the mouse */
  offsetX: number;
  offsetY: number;
  scale: number;
  /** Current rendered opacity */
  alpha: number;
}

export type { Particle };
