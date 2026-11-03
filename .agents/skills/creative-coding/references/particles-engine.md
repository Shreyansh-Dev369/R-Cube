# High-Performance Particle Engine Template

```ts
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

export class ParticleSimulation {
  private particles: Particle[] = [];
  private ctx: CanvasRenderingContext2D;
  private width: number = 0;
  private height: number = 0;

  constructor(ctx: CanvasRenderingContext2D, count: number = 100) {
    this.ctx = ctx;
    this.resize(ctx.canvas.width, ctx.canvas.height);
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2
      });
    }
  }

  resize(w: number, h: number) {
    this.width = w;
    this.height = h;
  }

  update(dt: number) {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
    this.ctx.beginPath();

    for (const p of this.particles) {
      p.x += p.vx * dt * 60;
      p.y += p.vy * dt * 60;
      if (p.x < 0) p.x = this.width;
      if (p.x > this.width) p.x = 0;
      if (p.y < 0) p.y = this.height;
      if (p.y > this.height) p.y = 0;

      this.ctx.moveTo(p.x, p.y);
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    }
    this.ctx.fill();
  }
}
```