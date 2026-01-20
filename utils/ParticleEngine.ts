
// Particle FX Engine
// Optimized for performance with Object Pooling

export interface ParticleTheme {
  colors: string[];
  baseSize: number;
  glowStrength: number;
}

// 仪式感金色系
export const DEFAULT_THEME: ParticleTheme = {
  colors: ['#F7D560', '#E1C16E', '#B8860B', '#FFFACD', '#ffffff'],
  baseSize: 1.5, // 稍微调小基准大小，显得更精致
  glowStrength: 15,
};

export type ParticleIntensity = 'idle' | 'burst';

class Particle {
  x: number = 0;
  y: number = 0;
  vx: number = 0;
  vy: number = 0;
  life: number = 0;
  maxLife: number = 0;
  size: number = 0;
  alpha: number = 0;
  color: string = '#fff';
  active: boolean = false;
  drag: number = 0.95; 
  growth: number = 0;
  wander: number = 0; // 随机漂移参数

  reset(x: number, y: number, theme: ParticleTheme) {
    this.x = x;
    this.y = y;
    this.active = true;
    this.color = theme.colors[Math.floor(Math.random() * theme.colors.length)];
    this.wander = Math.random() * 0.05;
  }
}

export class ParticleEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private pool: Particle[] = [];
  private maxParticles: number = 300; 
  private theme: ParticleTheme;
  private width: number = 0;
  private height: number = 0;
  private animationId: number = 0;
  private reducedMotion: boolean = false;
  
  // State Management
  private intensity: ParticleIntensity = 'idle';
  private globalSpeed: number = 0.2; // 默认慢速
  private spawnChance: number = 0.15; // 默认生成率

  constructor(canvas: HTMLCanvasElement, theme: ParticleTheme = DEFAULT_THEME) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: true })!; // Ensure alpha channel
    this.theme = theme;
    
    // Check reduced motion
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.reducedMotion) {
      this.maxParticles = 50;
      this.globalSpeed = 0; // Static stars if reduced motion
    }

    // Initialize Pool
    for (let i = 0; i < this.maxParticles; i++) {
      this.pool.push(new Particle());
    }

    this.resize();
    window.addEventListener('resize', this.resize.bind(this));
    this.loop = this.loop.bind(this);
    this.loop();
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (parent) {
      this.width = parent.clientWidth;
      this.height = parent.clientHeight;
      const dpr = window.devicePixelRatio || 1;
      this.canvas.width = this.width * dpr;
      this.canvas.height = this.height * dpr;
      this.ctx.scale(dpr, dpr);
    }
  }

  setIntensity(level: ParticleIntensity) {
      if (this.reducedMotion) return;
      
      this.intensity = level;
      if (level === 'burst') {
          this.globalSpeed = 1.2; // 加速
          this.spawnChance = 0.8; // 大量生成
      } else {
          this.globalSpeed = 0.2; // 恢复慢速漂浮
          this.spawnChance = 0.15;
      }
  }

  private getParticle(): Particle | null {
    for (const p of this.pool) {
      if (!p.active) return p;
    }
    return null;
  }

  // --- Emitters ---

  // 1. Ambient Background (Controlled by Intensity)
  emitAmbient() {
    if (this.reducedMotion) return;
    
    // Throttling based on spawnChance
    if (Math.random() > this.spawnChance) return;

    const p = this.getParticle();
    if (p) {
      p.reset(Math.random() * this.width, this.height + 10, this.theme); // Start from bottom
      
      // Idle: Upward slow float. Burst: Chaotic fast
      if (this.intensity === 'burst') {
          p.vx = (Math.random() - 0.5) * 3;
          p.vy = -(Math.random() * 3 + 2);
          p.maxLife = 50 + Math.random() * 30;
      } else {
          p.vx = (Math.random() - 0.5) * 0.3;
          p.vy = -(Math.random() * 0.5 + 0.2); // Very slow rise
          p.maxLife = 300 + Math.random() * 200; // Long life
      }
      
      p.size = Math.random() * this.theme.baseSize;
      p.alpha = 0;
      p.drag = 1;
    }
  }

  // 2. Specific Burst (Explosion at coordinate)
  emitBurst(x: number, y: number, intensity: number = 1) {
    if (this.reducedMotion) return;
    const count = 20 * intensity;
    for (let i = 0; i < count; i++) {
      const p = this.getParticle();
      if (p) {
        p.reset(x, y, this.theme);
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;
        p.vx = Math.cos(angle) * speed;
        p.vy = Math.sin(angle) * speed;
        p.life = 0;
        p.maxLife = 40 + Math.random() * 20;
        p.size = Math.random() * 2 + 1;
        p.alpha = 1;
        p.drag = 0.94;
        p.growth = -0.01;
      }
    }
  }

  // 3. Swirl
  emitSwirl(x: number, y: number) {
    if (this.reducedMotion) return;
    for (let i = 0; i < 4; i++) {
        const p = this.getParticle();
        if (p) {
            const angle = Math.random() * Math.PI * 2;
            const radius = 60 + Math.random() * 30;
            p.reset(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, this.theme);
            const dx = x - p.x;
            const dy = y - p.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            p.vx = (dx / dist) * 2 - (dy / dist) * 1.5;
            p.vy = (dy / dist) * 2 + (dx / dist) * 1.5;
            p.life = 0;
            p.maxLife = 50;
            p.size = Math.random() * 1.5;
            p.alpha = 0;
            p.drag = 0.96;
        }
    }
  }

  // 4. Sweep
  emitSweep(rect: {top: number, bottom: number, left: number, right: number}) {
      if (this.reducedMotion) return;
      const count = 15;
      const centerY = (rect.top + rect.bottom) / 2;
      const width = rect.right - rect.left;
      for(let i=0; i<count; i++) {
          const p = this.getParticle();
          if(p) {
              const startX = rect.left + Math.random() * width;
              p.reset(startX, centerY + (Math.random() - 0.5) * 5, this.theme);
              p.vx = (Math.random() - 0.5) * 1; 
              p.vy = (Math.random() - 0.5) * 1;
              p.life = 0;
              p.maxLife = 25;
              p.size = Math.random() * 2 + 1;
              p.alpha = 0.8;
              p.drag = 0.9;
          }
      }
  }

  loop() {
    this.animationId = requestAnimationFrame(this.loop);
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    // Always attempt to emit ambient particles (controlled by spawnChance)
    this.emitAmbient();

    // Additive blending for "glow" effect
    this.ctx.globalCompositeOperation = 'lighter'; 

    for (const p of this.pool) {
      if (!p.active) continue;

      // Physics
      p.x += p.vx;
      p.y += p.vy;
      
      // Apply slight wandering for idle particles
      if (this.intensity === 'idle') {
          p.x += Math.sin(p.life * 0.05) * 0.2; 
      }

      p.vx *= p.drag;
      p.vy *= p.drag;
      p.life++;
      p.size += p.growth;

      // Smooth Fade in/out
      if (p.life < 15) {
          p.alpha = p.life / 15;
      } else if (p.life > p.maxLife - 30) {
          p.alpha = (p.maxLife - p.life) / 30;
      }

      // Kill
      if (p.life >= p.maxLife || p.size <= 0 || p.alpha <= 0) {
        p.active = false;
        continue;
      }

      // Draw
      this.ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
      this.ctx.fillStyle = p.color;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, Math.max(0, p.size), 0, Math.PI * 2);
      this.ctx.fill();
    }

    this.ctx.globalCompositeOperation = 'source-over';
    this.ctx.globalAlpha = 1;
  }

  destroy() {
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('resize', this.resize);
  }
}
