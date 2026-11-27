import Phaser from 'phaser';
import { GECKO_CHARACTERS } from '../config/characterConfig';
import { WORLDS_CONFIG, WorldDef } from '../config/worldConfig';

export class AssetGenerator {
  public static generateAll(scene: Phaser.Scene): void {
    this.createGeckoAnimationFrames(scene);
    this.createWorldThemedTextures(scene);
    this.generateParallaxTextures(scene);
    this.createMovingPlatformTexture(scene);
    this.createDustParticleTexture(scene);
    this.createCrumbleDebrisTexture(scene);
    this.createInsectTextures(scene);
    this.createSparkleParticleTexture(scene);
    this.createSpiderTexture(scene);
  }

  // ─────────────────────────────────────────────────────────────────────────────
  //  PARALLAX TEXTURES (Far, Mid, Near for all worlds)
  // ─────────────────────────────────────────────────────────────────────────────

  public static generateParallaxTextures(scene: Phaser.Scene): void {
    WORLDS_CONFIG.forEach((world) => {
      const w = 190;
      const h = 320;

      // 1. Far Layer (Deep silhouette, atmospheric gradient)
      const farKey = `parallax-${world.id}-far`;
      if (!scene.textures.exists(farKey)) {
        const canvas = scene.textures.createCanvas(farKey, w, h);
        if (canvas) {
          const ctx = canvas.getContext();
          this.drawParallaxFar(ctx, world.id, world.palette, w, h);
          canvas.refresh();
        }
      }

      // 2. Mid Layer (Mid-distance mountains, giant trunks, ruins)
      const midKey = `parallax-${world.id}-mid`;
      if (!scene.textures.exists(midKey)) {
        const canvas = scene.textures.createCanvas(midKey, w, h);
        if (canvas) {
          const ctx = canvas.getContext();
          this.drawParallaxMid(ctx, world.id, world.palette, w, h);
          canvas.refresh();
        }
      }

      // 3. Near Layer (Closer canopy, hanging vines, foreground elements)
      const nearKey = `parallax-${world.id}-near`;
      if (!scene.textures.exists(nearKey)) {
        const canvas = scene.textures.createCanvas(nearKey, w, h);
        if (canvas) {
          const ctx = canvas.getContext();
          this.drawParallaxNear(ctx, world.id, world.palette, w, h);
          canvas.refresh();
        }
      }
    });
  }

  private static drawParallaxFar(
    ctx: CanvasRenderingContext2D,
    worldId: string,
    palette: WorldDef['palette'],
    w: number,
    h: number
  ): void {
    // Base gradient background
    const hexBg = palette.wallBg;
    const hexSec = palette.mortarLine;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, hexBg);
    grad.addColorStop(1, hexSec);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Far subtle silhouettes
    ctx.save();
    switch (worldId) {
      case 'jungle':
        // Distant mist and giant tree canopy silhouettes
        ctx.fillStyle = 'rgba(10, 25, 18, 0.6)';
        ctx.beginPath();
        ctx.arc(40, h + 40, 120, 0, Math.PI * 2);
        ctx.arc(150, h + 20, 140, 0, Math.PI * 2);
        ctx.fill();
        // Soft moon/canopy glow
        const jungleSun = ctx.createRadialGradient(95, 60, 5, 95, 60, 80);
        jungleSun.addColorStop(0, 'rgba(41, 216, 121, 0.15)');
        jungleSun.addColorStop(1, 'rgba(41, 216, 121, 0)');
        ctx.fillStyle = jungleSun;
        ctx.fillRect(0, 0, w, h);
        break;

      case 'desert':
        // Soft desert sun
        const sun = ctx.createRadialGradient(95, 80, 10, 95, 80, 70);
        sun.addColorStop(0, 'rgba(255, 180, 80, 0.4)');
        sun.addColorStop(1, 'rgba(255, 120, 40, 0)');
        ctx.fillStyle = sun;
        ctx.fillRect(0, 0, w, h);

        // Distant dunes
        ctx.fillStyle = 'rgba(180, 80, 20, 0.35)';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.7);
        ctx.bezierCurveTo(w * 0.3, h * 0.65, w * 0.6, h * 0.75, w, h * 0.68);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.fill();
        break;

      case 'frozen_peaks':
        // Aurora glow
        const aurora = ctx.createLinearGradient(0, 20, w, 140);
        aurora.addColorStop(0, 'rgba(80, 201, 245, 0.25)');
        aurora.addColorStop(0.5, 'rgba(168, 139, 255, 0.2)');
        aurora.addColorStop(1, 'rgba(80, 201, 245, 0)');
        ctx.fillStyle = aurora;
        ctx.fillRect(0, 0, w, h);

        // Distant sharp mountain peak silhouettes
        ctx.fillStyle = 'rgba(15, 30, 55, 0.7)';
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(30, h * 0.5);
        ctx.lineTo(70, h * 0.65);
        ctx.lineTo(120, h * 0.45);
        ctx.lineTo(170, h * 0.7);
        ctx.lineTo(w, h * 0.55);
        ctx.lineTo(w, h);
        ctx.fill();
        break;

      case 'volcano':
        // Magma chamber glow from below
        const magmaGlow = ctx.createLinearGradient(0, 0, 0, h);
        magmaGlow.addColorStop(0, 'rgba(20, 8, 8, 0.9)');
        magmaGlow.addColorStop(0.7, 'rgba(120, 20, 10, 0.4)');
        magmaGlow.addColorStop(1, 'rgba(255, 80, 20, 0.7)');
        ctx.fillStyle = magmaGlow;
        ctx.fillRect(0, 0, w, h);
        break;

      case 'rooftops':
        // Night sky with gradient
        ctx.fillStyle = 'rgba(8, 12, 28, 0.85)';
        ctx.fillRect(0, 0, w, h);
        // Distant skyscraper skyline silhouettes
        ctx.fillStyle = 'rgba(20, 25, 45, 0.6)';
        ctx.fillRect(10, h * 0.4, 25, h);
        ctx.fillRect(40, h * 0.3, 30, h);
        ctx.fillRect(75, h * 0.5, 20, h);
        ctx.fillRect(100, h * 0.35, 35, h);
        ctx.fillRect(140, h * 0.45, 25, h);
        ctx.fillRect(170, h * 0.38, 20, h);
        break;

      case 'cosmos':
      default:
        // Deep space nebula
        const nebula = ctx.createRadialGradient(w * 0.5, h * 0.4, 10, w * 0.5, h * 0.4, 100);
        nebula.addColorStop(0, 'rgba(168, 139, 255, 0.3)');
        nebula.addColorStop(0.6, 'rgba(80, 40, 160, 0.15)');
        nebula.addColorStop(1, 'rgba(10, 5, 25, 0)');
        ctx.fillStyle = nebula;
        ctx.fillRect(0, 0, w, h);
        // Starfield dots
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        const starCoords = [[20, 30], [80, 45], [140, 20], [45, 110], [170, 95], [105, 160], [30, 220], [150, 260], [90, 290]];
        starCoords.forEach(([sx, sy]) => {
          ctx.beginPath();
          ctx.arc(sx, sy, 1, 0, Math.PI * 2);
          ctx.fill();
        });
        break;
    }
    ctx.restore();
  }

  private static drawParallaxMid(
    ctx: CanvasRenderingContext2D,
    worldId: string,
    palette: WorldDef['palette'],
    w: number,
    h: number
  ): void {
    ctx.clearRect(0, 0, w, h);
    ctx.save();

    switch (worldId) {
      case 'jungle':
        // Massive ancient tree trunks climbing upward
        ctx.fillStyle = 'rgba(16, 38, 26, 0.75)';
        // Left trunk
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(25, h * 0.3, 10, h * 0.7, 30, h);
        ctx.lineTo(0, h);
        ctx.fill();
        // Right trunk
        ctx.beginPath();
        ctx.moveTo(w, 0);
        ctx.bezierCurveTo(w - 20, h * 0.25, w - 10, h * 0.75, w - 25, h);
        ctx.lineTo(w, h);
        ctx.fill();
        break;

      case 'desert':
        // Closer sandstone cliff silhouettes
        ctx.fillStyle = 'rgba(140, 60, 20, 0.55)';
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, h * 0.4);
        ctx.bezierCurveTo(30, h * 0.42, 45, h * 0.55, 70, h * 0.6);
        ctx.bezierCurveTo(110, h * 0.68, 140, h * 0.5, w, h * 0.52);
        ctx.lineTo(w, h);
        ctx.fill();
        break;

      case 'frozen_peaks':
        // Glacial ice pillars
        ctx.fillStyle = 'rgba(25, 65, 95, 0.55)';
        ctx.beginPath();
        ctx.moveTo(15, h);
        ctx.lineTo(35, h * 0.2);
        ctx.lineTo(55, h);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(130, h);
        ctx.lineTo(155, h * 0.15);
        ctx.lineTo(180, h);
        ctx.fill();
        break;

      case 'volcano':
        // Basalt pillar columns
        ctx.fillStyle = 'rgba(35, 12, 10, 0.75)';
        ctx.fillRect(15, h * 0.1, 28, h);
        ctx.fillRect(145, h * 0.2, 32, h);
        // Orange lava vein accents
        ctx.strokeStyle = 'rgba(255, 90, 30, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(25, h * 0.2);
        ctx.lineTo(32, h * 0.5);
        ctx.lineTo(20, h * 0.8);
        ctx.stroke();
        break;

      case 'rooftops':
        // Closer illuminated buildings with lit windows
        ctx.fillStyle = 'rgba(24, 32, 60, 0.7)';
        ctx.fillRect(20, h * 0.35, 45, h);
        ctx.fillRect(115, h * 0.25, 50, h);
        // Tiny yellow window grid
        ctx.fillStyle = 'rgba(255, 215, 0, 0.35)';
        for (let wy = h * 0.4; wy < h; wy += 22) {
          ctx.fillRect(26, wy, 4, 6);
          ctx.fillRect(36, wy, 4, 6);
          ctx.fillRect(50, wy, 4, 6);
          ctx.fillRect(125, wy - 20, 5, 7);
          ctx.fillRect(145, wy - 20, 5, 7);
        }
        break;

      case 'cosmos':
      default:
        // Distant ringed planet & constellation
        ctx.fillStyle = 'rgba(120, 90, 200, 0.45)';
        ctx.beginPath();
        ctx.arc(140, 80, 24, 0, Math.PI * 2);
        ctx.fill();
        // Planet rings
        ctx.strokeStyle = 'rgba(168, 139, 255, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(140, 80, 42, 9, -0.3, 0, Math.PI * 2);
        ctx.stroke();
        break;
    }
    ctx.restore();
  }

  private static drawParallaxNear(
    ctx: CanvasRenderingContext2D,
    worldId: string,
    palette: WorldDef['palette'],
    w: number,
    h: number
  ): void {
    ctx.clearRect(0, 0, w, h);
    ctx.save();

    switch (worldId) {
      case 'jungle':
        // Hanging jungle vines and foreground leaf arches
        ctx.strokeStyle = 'rgba(30, 85, 50, 0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(15, 0);
        ctx.bezierCurveTo(25, 40, 8, 80, 18, 130);
        ctx.moveTo(170, 0);
        ctx.bezierCurveTo(155, 60, 180, 110, 165, 170);
        ctx.stroke();
        // Little leaves on the vine
        ctx.fillStyle = 'rgba(41, 216, 121, 0.5)';
        ctx.beginPath();
        ctx.ellipse(22, 60, 5, 3, 0.4, 0, Math.PI * 2);
        ctx.ellipse(14, 100, 5, 3, -0.4, 0, Math.PI * 2);
        ctx.ellipse(168, 80, 6, 3, 0.5, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'desert':
        // Foreground sandstone arches and wind-blown dust wisps
        ctx.strokeStyle = 'rgba(255, 160, 60, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, 40);
        ctx.quadraticCurveTo(w * 0.5, 60, w, 35);
        ctx.moveTo(0, 180);
        ctx.quadraticCurveTo(w * 0.4, 210, w, 190);
        ctx.stroke();
        break;

      case 'frozen_peaks':
        // Foreground icicles hanging from top
        ctx.fillStyle = 'rgba(180, 230, 255, 0.4)';
        for (let ix = 10; ix < w; ix += 35) {
          ctx.beginPath();
          ctx.moveTo(ix, 0);
          ctx.lineTo(ix + 6, 0);
          ctx.lineTo(ix + 3, 24 + ((ix * 7) % 20));
          ctx.closePath();
          ctx.fill();
        }
        break;

      case 'volcano':
        // Floating ash embers
        ctx.fillStyle = 'rgba(255, 120, 40, 0.6)';
        const embers = [[30, 40], [85, 120], [150, 65], [60, 200], [120, 240], [165, 180]];
        embers.forEach(([ex, ey]) => {
          ctx.beginPath();
          ctx.arc(ex, ey, 1.8, 0, Math.PI * 2);
          ctx.fill();
        });
        break;

      case 'rooftops':
        // Foreground power lines spanning across the canvas
        ctx.strokeStyle = 'rgba(40, 50, 75, 0.55)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, 50);
        ctx.quadraticCurveTo(w * 0.5, 75, w, 55);
        ctx.moveTo(0, 90);
        ctx.quadraticCurveTo(w * 0.5, 118, w, 100);
        ctx.stroke();
        break;

      case 'cosmos':
      default:
        // Stardust sparkle cluster
        ctx.fillStyle = 'rgba(200, 220, 255, 0.6)';
        const dust = [[40, 50], [90, 80], [160, 40], [70, 190], [130, 230]];
        dust.forEach(([dx, dy]) => {
          ctx.beginPath();
          ctx.arc(dx, dy, 1.5, 0, Math.PI * 2);
          ctx.fill();
        });
        break;
    }
    ctx.restore();
  }

  // ─────────────────────────────────────────────────────────────────────────────
  //  WORLD BACKGROUNDS + PLATFORM SKINS
  // ─────────────────────────────────────────────────────────────────────────────

  private static createWorldThemedTextures(scene: Phaser.Scene): void {
    WORLDS_CONFIG.forEach((world) => {
      // 1. Wall Background (64×64)
      const bgKey = `wall-bg-${world.id}`;
      if (!scene.textures.exists(bgKey)) {
        const size = 64;
        const canvas = scene.textures.createCanvas(bgKey, size, size);
        if (canvas) {
          const ctx = canvas.getContext();
          this.drawWorldBackground(ctx, world.id, size);
          canvas.refresh();
        }
      }

      // 2. Basic Platform (84×18)
      const basicKey = `platform-${world.id}-basic`;
      if (!scene.textures.exists(basicKey)) {
        const canvas = scene.textures.createCanvas(basicKey, 84, 18);
        if (canvas) {
          const ctx = canvas.getContext();
          this.drawBasicPlatform(ctx, world.id, world.palette, 84, 18);
          canvas.refresh();
        }
      }

      // 3. Small Platform (52×18)
      const smallKey = `platform-${world.id}-small`;
      if (!scene.textures.exists(smallKey)) {
        const canvas = scene.textures.createCanvas(smallKey, 52, 18);
        if (canvas) {
          const ctx = canvas.getContext();
          this.drawSmallPlatform(ctx, world.id, world.palette, 52, 18);
          canvas.refresh();
        }
      }

      // 4. Crumble Platform (84×18)
      const crumbleKey = `platform-${world.id}-crumble`;
      if (!scene.textures.exists(crumbleKey)) {
        const canvas = scene.textures.createCanvas(crumbleKey, 84, 18);
        if (canvas) {
          const ctx = canvas.getContext();
          this.drawCrumblePlatform(ctx, world.id, world.palette, 84, 18);
          canvas.refresh();
        }
      }
    });

    // Backwards compat aliases (default → jungle)
    if (!scene.textures.exists('wall-bg')) {
      const img = scene.textures.get('wall-bg-jungle').getSourceImage() as HTMLImageElement;
      scene.textures.addImage('wall-bg', img);
    }
    if (!scene.textures.exists('platform-basic')) {
      const img = scene.textures.get('platform-jungle-basic').getSourceImage() as HTMLImageElement;
      scene.textures.addImage('platform-basic', img);
    }
    if (!scene.textures.exists('platform-small')) {
      const img = scene.textures.get('platform-jungle-small').getSourceImage() as HTMLImageElement;
      scene.textures.addImage('platform-small', img);
    }
    if (!scene.textures.exists('platform-crumble')) {
      const img = scene.textures.get('platform-jungle-crumble').getSourceImage() as HTMLImageElement;
      scene.textures.addImage('platform-crumble', img);
    }
  }

  // ─── World Background Artwork ───────────────────────────────────────────────

  private static drawWorldBackground(ctx: CanvasRenderingContext2D, worldId: string, size: number): void {
    switch (worldId) {
      case 'jungle':     this.drawBgJungle(ctx, size);     break;
      case 'desert':     this.drawBgDesert(ctx, size);     break;
      case 'frozen_peaks': this.drawBgFrozen(ctx, size);   break;
      case 'volcano':    this.drawBgVolcano(ctx, size);    break;
      case 'rooftops':   this.drawBgRooftops(ctx, size);   break;
      case 'cosmos':     this.drawBgCosmos(ctx, size);     break;
      default:           this.drawBgJungle(ctx, size);     break;
    }
  }

  private static drawBgJungle(ctx: CanvasRenderingContext2D, s: number): void {
    ctx.fillStyle = '#101916';
    ctx.fillRect(0, 0, s, s);

    // Irregular bark lines
    ctx.strokeStyle = '#1b2c22';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const x = 8 + i * 16;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x + 4, s * 0.3, x - 4, s * 0.6, x + 2, s);
      ctx.stroke();
    }

    // Moss dots
    ctx.fillStyle = '#497B43';
    const mossDots = [[10, 8], [24, 20], [40, 5], [52, 32], [18, 48], [60, 55], [33, 42], [6, 30]];
    mossDots.forEach(([mx, my]) => {
      ctx.beginPath();
      ctx.arc(mx, my, 1 + Math.random() * 1, 0, Math.PI * 2);
      ctx.fill();
    });

    // Vine bezier strands
    ctx.strokeStyle = '#284232';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    [[5, 0, 2, 32, 7, 64], [42, 0, 46, 28, 38, 64], [58, 0, 61, 40, 55, 64]].forEach(([x1, y1, cx, cy, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(cx, cy, x2, y2);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Tiny leaf silhouettes
    ctx.fillStyle = '#284232';
    [[20, 15], [48, 38]].forEach(([lx, ly]) => {
      ctx.beginPath();
      ctx.ellipse(lx, ly, 3, 2, Math.PI / 4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  private static drawBgDesert(ctx: CanvasRenderingContext2D, s: number): void {
    ctx.fillStyle = '#23150d';
    ctx.fillRect(0, 0, s, s);

    // Diagonal grain lines
    ctx.strokeStyle = 'rgba(58,32,18,0.4)';
    ctx.lineWidth = 1;
    for (let i = -s; i < s * 2; i += 10) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + s, s);
      ctx.stroke();
    }

    // Horizontal layering
    ctx.strokeStyle = 'rgba(90,50,20,0.2)';
    ctx.lineWidth = 0.8;
    for (let y = 8; y < s; y += 10) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(s, y);
      ctx.stroke();
    }

    // Crack details
    ctx.strokeStyle = 'rgba(90,50,20,0.35)';
    ctx.lineWidth = 0.5;
    [[10, 20, 15, 28, 11, 34], [40, 10, 36, 18, 44, 24], [52, 42, 56, 50, 51, 58]].forEach(([ax, ay, bx, by, cx2, cy2]) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.lineTo(cx2, cy2);
      ctx.stroke();
    });

    // Dust speckles
    ctx.fillStyle = 'rgba(245,158,11,0.25)';
    [[8, 12], [22, 35], [44, 18], [58, 48], [33, 55], [15, 52]].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(dx, dy, 0.8, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  private static drawBgFrozen(ctx: CanvasRenderingContext2D, s: number): void {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, s, s);

    // Crystalline facet lines
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineWidth = 0.8;
    const facets = [[0, 20, 30, 10, 64, 25], [0, 40, 20, 35, 64, 45], [15, 0, 25, 30, 20, 64], [45, 0, 50, 28, 48, 64]];
    facets.forEach(([ax, ay, bx, by, cx2, cy2]) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.lineTo(cx2, cy2);
      ctx.stroke();
    });

    // Ice shard triangles
    ctx.fillStyle = '#1e293b';
    [[10, 5, 18, 5, 14, 18], [45, 30, 56, 30, 50, 48], [2, 48, 12, 48, 7, 60]].forEach(([ax, ay, bx, by, cx2, cy2]) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.lineTo(cx2, cy2);
      ctx.closePath();
      ctx.fill();
    });

    // Frost bloom corners
    [[0, 0], [s, 0], [0, s], [s, s]].forEach(([fx, fy]) => {
      const g = ctx.createRadialGradient(fx, fy, 0, fx, fy, 20);
      g.addColorStop(0, 'rgba(125,211,252,0.08)');
      g.addColorStop(1, 'rgba(125,211,252,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, s, s);
    });

    // Snowflake dots
    ctx.fillStyle = 'rgba(186,230,253,0.5)';
    [[20, 20], [44, 8], [8, 44], [52, 52], [30, 50]].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 0.9, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  private static drawBgVolcano(ctx: CanvasRenderingContext2D, s: number): void {
    ctx.fillStyle = '#1f1013';
    ctx.fillRect(0, 0, s, s);

    // Jagged angular facets
    ctx.strokeStyle = '#331319';
    ctx.lineWidth = 1;
    [[0, 15, 20, 8, 40, 20, 64, 12], [0, 38, 25, 30, 48, 42, 64, 35], [10, 0, 15, 20, 20, 0]].forEach((pts) => {
      ctx.beginPath();
      ctx.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
      ctx.stroke();
    });

    // Lava crack lines
    [[8, 10, 14, 24, 10, 38, 16, 52], [42, 5, 46, 20, 40, 36, 44, 56]].forEach((pts) => {
      const grad = ctx.createLinearGradient(pts[0], pts[1], pts[pts.length - 2], pts[pts.length - 1]);
      grad.addColorStop(0, 'rgba(251,146,60,0)');
      grad.addColorStop(0.4, 'rgba(251,146,60,0.65)');
      grad.addColorStop(0.6, 'rgba(239,68,68,0.65)');
      grad.addColorStop(1, 'rgba(239,68,68,0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
      ctx.stroke();
    });

    // Ember glow dots
    ctx.fillStyle = '#f43f5e';
    [[5, 5], [58, 10], [12, 58], [54, 50], [30, 30]].forEach(([ex, ey]) => {
      ctx.beginPath();
      ctx.arc(ex, ey, 1, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  private static drawBgRooftops(ctx: CanvasRenderingContext2D, s: number): void {
    ctx.fillStyle = '#111022';
    ctx.fillRect(0, 0, s, s);

    // Grid lines for building structure
    ctx.strokeStyle = '#1c1b38';
    ctx.lineWidth = 0.8;
    for (let x = 0; x < s; x += 16) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, s);
      ctx.stroke();
    }
    for (let y = 0; y < s; y += 16) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(s, y);
      ctx.stroke();
    }

    // Neon accent glow
    [[16, 16], [48, 48], [16, 48], [48, 16]].forEach(([nx, ny]) => {
      const g = ctx.createRadialGradient(nx, ny, 0, nx, ny, 6);
      g.addColorStop(0, 'rgba(192,132,252,0.25)');
      g.addColorStop(1, 'rgba(192,132,252,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, s, s);
    });

    // Rain streaks
    ctx.strokeStyle = 'rgba(147,197,253,0.14)';
    ctx.lineWidth = 0.7;
    for (let i = 0; i < 8; i++) {
      const rx = i * 9 + 2;
      ctx.beginPath();
      ctx.moveTo(rx, 0);
      ctx.lineTo(rx - 4, 20);
      ctx.stroke();
    }
  }

  private static drawBgCosmos(ctx: CanvasRenderingContext2D, s: number): void {
    ctx.fillStyle = '#09081a';
    ctx.fillRect(0, 0, s, s);

    // Nebula smear
    const neb = ctx.createRadialGradient(32, 28, 0, 32, 28, 28);
    neb.addColorStop(0, 'rgba(44,36,99,0.45)');
    neb.addColorStop(1, 'rgba(44,36,99,0)');
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, s, s);

    // Star dots
    const stars = [[8, 10], [22, 5], [40, 18], [55, 8], [15, 35], [50, 40], [30, 55], [60, 30]];
    stars.forEach(([sx, sy], i) => {
      ctx.fillStyle = `rgba(255,255,255,${0.5 + (i % 3) * 0.2})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 0.8 + (i % 3) * 0.4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Cosmic dust lines
    ctx.strokeStyle = 'rgba(129,140,248,0.15)';
    ctx.lineWidth = 1;
    [[0, 42, 64, 36], [10, 0, 54, 64]].forEach(([ax, ay, bx, by]) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    });
  }

  // ─── Platform Drawers ───────────────────────────────────────────────────────

  private static drawBasicPlatform(
    ctx: CanvasRenderingContext2D,
    worldId: string,
    palette: { basicPlatformGradient: [string, string]; basicPlatformTop: string },
    w: number,
    h: number
  ): void {
    const [c0, c1] = palette.basicPlatformGradient;
    const topColor = palette.basicPlatformTop;

    switch (worldId) {
      case 'jungle':
        this.drawPlatformJungleBasic(ctx, c0, c1, topColor, w, h);
        break;
      case 'desert':
        this.drawPlatformDesertBasic(ctx, c0, c1, topColor, w, h);
        break;
      case 'frozen_peaks':
        this.drawPlatformFrozenBasic(ctx, c0, c1, topColor, w, h);
        break;
      case 'volcano':
        this.drawPlatformVolcanoBasic(ctx, c0, c1, topColor, w, h);
        break;
      case 'rooftops':
        this.drawPlatformRooftopsBasic(ctx, c0, c1, topColor, w, h);
        break;
      case 'cosmos':
        this.drawPlatformCosmosBasic(ctx, c0, c1, topColor, w, h);
        break;
      default:
        this.drawPlatformJungleBasic(ctx, c0, c1, topColor, w, h);
        break;
    }
  }

  private static drawSmallPlatform(
    ctx: CanvasRenderingContext2D,
    worldId: string,
    palette: { smallPlatformGradient: [string, string]; smallPlatformTop: string },
    w: number,
    h: number
  ): void {
    const [c0, c1] = palette.smallPlatformGradient;
    const topColor = palette.smallPlatformTop;

    switch (worldId) {
      case 'jungle':     this.drawPlatformJungleSmall(ctx, c0, c1, topColor, w, h);     break;
      case 'desert':     this.drawPlatformDesertSmall(ctx, c0, c1, topColor, w, h);     break;
      case 'frozen_peaks': this.drawPlatformFrozenSmall(ctx, c0, c1, topColor, w, h);  break;
      case 'volcano':    this.drawPlatformVolcanoSmall(ctx, c0, c1, topColor, w, h);    break;
      case 'rooftops':   this.drawPlatformRooftopsSmall(ctx, c0, c1, topColor, w, h);  break;
      case 'cosmos':     this.drawPlatformCosmosSmall(ctx, c0, c1, topColor, w, h);     break;
      default:           this.drawPlatformJungleSmall(ctx, c0, c1, topColor, w, h);     break;
    }
  }

  private static drawCrumblePlatform(
    ctx: CanvasRenderingContext2D,
    worldId: string,
    palette: { crumblyPlatformGradient: [string, string]; crumblyPlatformTop: string },
    w: number,
    h: number
  ): void {
    const [c0, c1] = palette.crumblyPlatformGradient;
    const topColor = palette.crumblyPlatformTop;

    switch (worldId) {
      case 'jungle':     this.drawPlatformJungleCrumble(ctx, c0, c1, topColor, w, h);     break;
      case 'desert':     this.drawPlatformDesertCrumble(ctx, c0, c1, topColor, w, h);     break;
      case 'frozen_peaks': this.drawPlatformFrozenCrumble(ctx, c0, c1, topColor, w, h);  break;
      case 'volcano':    this.drawPlatformVolcanoCrumble(ctx, c0, c1, topColor, w, h);    break;
      case 'rooftops':   this.drawPlatformRooftopsCrumble(ctx, c0, c1, topColor, w, h);  break;
      case 'cosmos':     this.drawPlatformCosmosCrumble(ctx, c0, c1, topColor, w, h);     break;
      default:           this.drawPlatformJungleCrumble(ctx, c0, c1, topColor, w, h);     break;
    }
  }

  // ─── Jungle Platforms ───────────────────────────────────────────────────────

  private static drawPlatformJungleBasic(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 7);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    // Moss cap (wavy organic top)
    ctx.beginPath();
    ctx.moveTo(7, 5);
    ctx.bezierCurveTo(20, 2, 30, 7, 42, 3);
    ctx.bezierCurveTo(55, 0, 68, 5, w - 7, 5);
    ctx.lineTo(w - 7, 1);
    ctx.bezierCurveTo(68, 0, 55, -2, 42, 1);
    ctx.bezierCurveTo(30, 4, 20, -1, 7, 1);
    ctx.closePath();
    ctx.fillStyle = '#497B43';
    ctx.fill();

    // Shimmer highlight
    ctx.beginPath();
    ctx.moveTo(8, 1.5);
    ctx.bezierCurveTo(25, -0.5, 50, 2, w - 8, 1.5);
    ctx.strokeStyle = '#9EBD69';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Hanging root tendrils
    ctx.strokeStyle = '#284232';
    ctx.lineWidth = 0.9;
    [[20, h - 2, 18, h + 4, 22, h + 6], [60, h - 2, 62, h + 4, 58, h + 7]].forEach(([ax, ay, bx, by, ex, ey]) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(bx, by, ex, ey);
      ctx.stroke();
    });

    // Moss blobs on face
    ctx.fillStyle = 'rgba(73,123,67,0.45)';
    [[18, 10], [60, 11]].forEach(([mx, my]) => {
      ctx.beginPath();
      ctx.arc(mx, my, 3, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  private static drawPlatformJungleSmall(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 8);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    // Top cap
    ctx.beginPath();
    ctx.moveTo(5, 4); ctx.lineTo(w - 5, 4);
    ctx.strokeStyle = '#9EBD69'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.stroke();

    // Wood knot
    ctx.beginPath();
    ctx.ellipse(w / 2, 11, 4, 3, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#152016'; ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(w / 2, 11, 2, 1.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  private static drawPlatformJungleCrumble(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 6);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    // Top stripe
    ctx.beginPath();
    ctx.moveTo(6, 2); ctx.lineTo(w - 6, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.stroke();

    // Amber fissure cracks
    ctx.strokeStyle = 'rgba(245,158,11,0.8)';
    ctx.lineWidth = 1.2;
    [[20, 1, 24, 7, 21, 12, 25, 17], [55, 1, 51, 6, 54, 11, 50, 17]].forEach((pts) => {
      ctx.beginPath();
      ctx.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
      ctx.stroke();
    });

    // Edge chip triangles
    ctx.fillStyle = '#0f1a12';
    [[0, 0, 6, 0, 0, 5], [w, 0, w - 6, 0, w, 5]].forEach(([ax, ay, bx, by, cx2, cy2]) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cx2, cy2);
      ctx.closePath(); ctx.fill();
    });
  }

  // ─── Desert Platforms ───────────────────────────────────────────────────────

  private static drawPlatformDesertBasic(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 6);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    // Top ledge stripe
    ctx.beginPath();
    ctx.moveTo(6, 2); ctx.lineTo(w - 6, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.stroke();

    // Sand-grain dots
    ctx.fillStyle = 'rgba(245,158,11,0.4)';
    [[12, 8], [24, 12], [36, 7], [50, 11], [64, 8], [72, 13], [18, 14], [44, 15]].forEach(([dx, dy]) => {
      ctx.beginPath(); ctx.arc(dx, dy, 0.9, 0, Math.PI * 2); ctx.fill();
    });

    // Horizontal layering
    ctx.strokeStyle = 'rgba(255,200,100,0.15)';
    ctx.lineWidth = 0.6;
    [6, 11, 15].forEach((y) => {
      ctx.beginPath(); ctx.moveTo(6, y); ctx.lineTo(w - 6, y); ctx.stroke();
    });
  }

  private static drawPlatformDesertSmall(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 7);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    ctx.beginPath();
    ctx.moveTo(5, 2); ctx.lineTo(w - 5, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.stroke();
  }

  private static drawPlatformDesertCrumble(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 6);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    ctx.beginPath();
    ctx.moveTo(6, 2); ctx.lineTo(w - 6, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.stroke();

    // Orange crack lines
    ctx.strokeStyle = 'rgba(249,115,22,0.8)';
    ctx.lineWidth = 1;
    [[22, 2, 26, 8, 23, 14, 27, 17], [56, 2, 52, 8, 55, 13, 51, 17]].forEach((pts) => {
      ctx.beginPath();
      ctx.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
      ctx.stroke();
    });

    // Edge chips
    ctx.fillStyle = '#2a1005';
    [[0, 0, 5, 0, 0, 4], [w, 0, w - 5, 0, w, 4]].forEach(([ax, ay, bx, by, cx2, cy2]) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cx2, cy2);
      ctx.closePath(); ctx.fill();
    });
  }

  // ─── Frozen Peaks Platforms ─────────────────────────────────────────────────

  private static drawPlatformFrozenBasic(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 8);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    // Frosted top cap
    ctx.beginPath();
    ctx.moveTo(8, 4); ctx.lineTo(w - 8, 4);
    ctx.strokeStyle = top; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.globalAlpha = 0.9;
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Inner ice facet lines
    ctx.strokeStyle = 'rgba(186,230,253,0.3)';
    ctx.lineWidth = 0.7;
    [[15, 2, 10, 17], [35, 1, 28, 17], [55, 2, 50, 17], [70, 2, 65, 17]].forEach(([ax, ay, bx, by]) => {
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    });

    // Snowflake dot at center
    ctx.fillStyle = 'rgba(186,230,253,0.6)';
    ctx.beginPath(); ctx.arc(w / 2, h / 2 + 2, 1.5, 0, Math.PI * 2); ctx.fill();
  }

  private static drawPlatformFrozenSmall(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 6);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    ctx.beginPath();
    ctx.moveTo(5, 2); ctx.lineTo(w - 5, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.stroke();

    // Angular facet line
    ctx.strokeStyle = 'rgba(165,243,252,0.3)';
    ctx.lineWidth = 0.7;
    ctx.beginPath(); ctx.moveTo(15, 2); ctx.lineTo(10, 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(35, 2); ctx.lineTo(30, 16); ctx.stroke();
  }

  private static drawPlatformFrozenCrumble(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 6);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    ctx.beginPath();
    ctx.moveTo(6, 2); ctx.lineTo(w - 6, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.stroke();

    // Blue-white crack lines
    ctx.strokeStyle = 'rgba(186,230,253,0.75)';
    ctx.lineWidth = 1;
    [[20, 1, 24, 8, 20, 14, 24, 17], [56, 1, 52, 7, 55, 13, 51, 17]].forEach((pts) => {
      ctx.beginPath();
      ctx.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
      ctx.stroke();
    });

    // Edge shards
    ctx.fillStyle = '#0c1e33';
    [[0, 0, 7, 0, 0, 6], [w, 0, w - 7, 0, w, 6]].forEach(([ax, ay, bx, by, cx2, cy2]) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cx2, cy2);
      ctx.closePath(); ctx.fill();
    });
  }

  // ─── Volcano Platforms ──────────────────────────────────────────────────────

  private static drawPlatformVolcanoBasic(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 6);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    // Top rim
    ctx.beginPath();
    ctx.moveTo(6, 2); ctx.lineTo(w - 6, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.stroke();

    // Lava glow cracks
    [[25, 4, 28, 10, 24, 16], [58, 4, 55, 10, 59, 16]].forEach(([ax, ay, bx, by, cx2, cy2]) => {
      const lgrad = ctx.createLinearGradient(ax, ay, cx2, cy2);
      lgrad.addColorStop(0, 'rgba(251,146,60,0.0)');
      lgrad.addColorStop(0.5, 'rgba(251,146,60,0.9)');
      lgrad.addColorStop(1, 'rgba(239,68,68,0.0)');
      ctx.strokeStyle = lgrad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cx2, cy2);
      ctx.stroke();
    });

    // Ember glow dot on edge
    const eGlow = ctx.createRadialGradient(w - 10, h - 5, 0, w - 10, h - 5, 4);
    eGlow.addColorStop(0, 'rgba(244,63,94,0.5)');
    eGlow.addColorStop(1, 'rgba(244,63,94,0)');
    ctx.fillStyle = eGlow;
    ctx.fillRect(w - 15, h - 10, 12, 10);
  }

  private static drawPlatformVolcanoSmall(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 6);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    ctx.beginPath();
    ctx.moveTo(5, 2); ctx.lineTo(w - 5, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.stroke();
  }

  private static drawPlatformVolcanoCrumble(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 6);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    ctx.beginPath();
    ctx.moveTo(6, 2); ctx.lineTo(w - 6, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.stroke();

    // Bright orange fissures
    ctx.strokeStyle = 'rgba(249,115,22,0.9)';
    ctx.lineWidth = 1.2;
    [[20, 2, 23, 7, 20, 13, 24, 17], [56, 2, 53, 7, 57, 13, 52, 17]].forEach((pts) => {
      ctx.beginPath();
      ctx.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
      ctx.stroke();
    });

    ctx.fillStyle = '#1c0409';
    [[0, 0, 6, 0, 0, 5], [w, 0, w - 6, 0, w, 5]].forEach(([ax, ay, bx, by, cx2, cy2]) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cx2, cy2);
      ctx.closePath(); ctx.fill();
    });
  }

  // ─── Rooftops Platforms ─────────────────────────────────────────────────────

  private static drawPlatformRooftopsBasic(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 5);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    // Neon top edge
    ctx.beginPath();
    ctx.moveTo(5, 2); ctx.lineTo(w - 5, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.stroke();

    // Grid line pattern on face
    ctx.strokeStyle = 'rgba(28,27,56,0.6)';
    ctx.lineWidth = 0.6;
    for (let x = 14; x < w - 5; x += 14) {
      ctx.beginPath(); ctx.moveTo(x, 4); ctx.lineTo(x, h - 2); ctx.stroke();
    }

    // Rivet dots
    ctx.fillStyle = 'rgba(192,132,252,0.5)';
    [14, 28, 42, 56, 70].forEach((rx) => {
      if (rx < w - 4) {
        ctx.beginPath(); ctx.arc(rx, h / 2 + 1, 1.2, 0, Math.PI * 2); ctx.fill();
      }
    });
  }

  private static drawPlatformRooftopsSmall(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 5);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    ctx.beginPath();
    ctx.moveTo(5, 2); ctx.lineTo(w - 5, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.stroke();

    // Pipe rivet dots
    ctx.fillStyle = 'rgba(56,189,248,0.5)';
    [12, 28, 40].forEach((rx) => {
      if (rx < w - 4) {
        ctx.beginPath(); ctx.arc(rx, h / 2 + 1, 1.2, 0, Math.PI * 2); ctx.fill();
      }
    });
  }

  private static drawPlatformRooftopsCrumble(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 5);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    ctx.beginPath();
    ctx.moveTo(6, 2); ctx.lineTo(w - 6, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.stroke();

    // Pink crack lines
    ctx.strokeStyle = 'rgba(244,63,94,0.85)';
    ctx.lineWidth = 1;
    [[22, 2, 26, 8, 22, 14, 26, 17], [56, 2, 52, 8, 56, 13, 52, 17]].forEach((pts) => {
      ctx.beginPath();
      ctx.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
      ctx.stroke();
    });

    ctx.fillStyle = '#28112e';
    [[0, 0, 6, 0, 0, 5], [w, 0, w - 6, 0, w, 5]].forEach(([ax, ay, bx, by, cx2, cy2]) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cx2, cy2);
      ctx.closePath(); ctx.fill();
    });
  }

  // ─── Cosmos Platforms ───────────────────────────────────────────────────────

  private static drawPlatformCosmosBasic(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 8);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    // Glowing top edge
    ctx.beginPath();
    ctx.moveTo(8, 2); ctx.lineTo(w - 8, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.stroke();

    // Inner glow aura
    const aura = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    aura.addColorStop(0, 'rgba(165,180,252,0.1)');
    aura.addColorStop(1, 'rgba(165,180,252,0)');
    ctx.fillStyle = aura;
    this.drawRoundedRect(ctx, 0, 0, w, h, 8);
    ctx.fill();

    // Star-scatter dots on face
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    [[10, 9], [30, 6], [50, 11], [68, 8], [22, 13], [44, 14]].forEach(([sx, sy]) => {
      if (sx < w - 4 && sy < h - 2) {
        ctx.beginPath(); ctx.arc(sx, sy, 0.8, 0, Math.PI * 2); ctx.fill();
      }
    });
  }

  private static drawPlatformCosmosSmall(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 6);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    ctx.beginPath();
    ctx.moveTo(5, 2); ctx.lineTo(w - 5, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.stroke();

    // Star dots
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    [[12, 9], [28, 7], [40, 12]].forEach(([sx, sy]) => {
      if (sx < w - 4) {
        ctx.beginPath(); ctx.arc(sx, sy, 0.7, 0, Math.PI * 2); ctx.fill();
      }
    });
  }

  private static drawPlatformCosmosCrumble(ctx: CanvasRenderingContext2D, c0: string, c1: string, top: string, w: number, h: number): void {
    this.drawRoundedRect(ctx, 0, 0, w, h, 6);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c0); grad.addColorStop(1, c1);
    ctx.fillStyle = grad; ctx.fill();

    ctx.beginPath();
    ctx.moveTo(6, 2); ctx.lineTo(w - 6, 2);
    ctx.strokeStyle = top; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.stroke();

    // Pink crack lines
    ctx.strokeStyle = 'rgba(244,114,182,0.85)';
    ctx.lineWidth = 1;
    [[22, 2, 25, 8, 22, 13, 26, 17], [55, 2, 51, 8, 54, 13, 50, 17]].forEach((pts) => {
      ctx.beginPath();
      ctx.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
      ctx.stroke();
    });

    ctx.fillStyle = '#1d0c2e';
    [[0, 0, 6, 0, 0, 5], [w, 0, w - 6, 0, w, 5]].forEach(([ax, ay, bx, by, cx2, cy2]) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cx2, cy2);
      ctx.closePath(); ctx.fill();
    });
  }

  // ─────────────────────────────────────────────────────────────────────────────
  //  MOVING PLATFORM
  // ─────────────────────────────────────────────────────────────────────────────

  private static createMovingPlatformTexture(scene: Phaser.Scene): void {
    if (scene.textures.exists('platform-moving')) return;

    const w = 84;
    const h = 18;
    const canvas = scene.textures.createCanvas('platform-moving', w, h);
    if (!canvas) return;

    const ctx = canvas.getContext();

    // Glow border stroke outside
    this.drawRoundedRect(ctx, 1, 1, w - 2, h - 2, 9);
    ctx.strokeStyle = 'rgba(56,189,248,0.3)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Body fill
    this.drawRoundedRect(ctx, 0, 0, w, h, 9);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#1c3547');
    grad.addColorStop(1, '#0a1f30');
    ctx.fillStyle = grad;
    ctx.fill();

    // Glowing top edge
    ctx.beginPath();
    ctx.moveTo(9, 2); ctx.lineTo(w - 9, 2);
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.stroke();

    // Three evenly spaced glowing orb dots
    [21, 42, 63].forEach((ox) => {
      // Aura glow
      const og = ctx.createRadialGradient(ox, h / 2 + 1, 0, ox, h / 2 + 1, 7);
      og.addColorStop(0, 'rgba(56,189,248,0.3)');
      og.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = og;
      ctx.fillRect(ox - 7, 2, 14, h - 2);

      // Orb dot
      ctx.beginPath();
      ctx.arc(ox, h / 2 + 1, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#38bdf8';
      ctx.fill();
    });

    canvas.refresh();
  }

  // ─────────────────────────────────────────────────────────────────────────────
  //  GECKO CHARACTERS
  // ─────────────────────────────────────────────────────────────────────────────

  private static createGeckoAnimationFrames(scene: Phaser.Scene): void {
    const states = ['idle', 'blink', 'climb', 'jump', 'fall'] as const;

    GECKO_CHARACTERS.forEach((charDef) => {
      states.forEach((state) => {
        const key = `gecko-${charDef.id}-${state}`;
        if (scene.textures.exists(key)) return;

        const canvas = scene.textures.createCanvas(key, 46, 54);
        if (!canvas) return;

        const ctx = canvas.getContext();
        const { bodyColor, darkColor, bellyColor, toeColor, eyeOutlineColor } = charDef.palette;

        ctx.save();
        ctx.translate(23, 27);

        // ── Tail (thick base → thin tip) ─────────────────────────────────────
        ctx.save();
        ctx.lineCap = 'round';

        let tailPath: [number, number, number, number, number, number];
        if (state === 'jump') {
          tailPath = [0, 10, 0, 22, 0, 27];
        } else if (state === 'climb') {
          tailPath = [0, 10, -7, 20, -3, 26];
        } else {
          tailPath = [0, 8, 8, 20, 2, 25];
        }

        // Thick base pass
        ctx.beginPath();
        ctx.moveTo(tailPath[0], tailPath[1]);
        ctx.quadraticCurveTo(tailPath[2], tailPath[3], tailPath[4], tailPath[5]);
        ctx.lineWidth = 6;
        ctx.strokeStyle = darkColor;
        ctx.stroke();

        // Thin lighter stripe
        ctx.beginPath();
        ctx.moveTo(tailPath[0] + 1, tailPath[1]);
        ctx.quadraticCurveTo(tailPath[2] + 1, tailPath[3], tailPath[4] + 1, tailPath[5]);
        ctx.lineWidth = 2;
        ctx.strokeStyle = bodyColor;
        ctx.globalAlpha = 0.4;
        ctx.stroke();
        ctx.globalAlpha = 1;

        ctx.restore();

        // ── Sticky pads ───────────────────────────────────────────────────────
        const drawPaw = (px: number, py: number) => {
          // Pad disc
          ctx.beginPath();
          ctx.arc(px, py, 5.5, 0, Math.PI * 2);
          ctx.fillStyle = toeColor;
          ctx.fill();
          ctx.strokeStyle = darkColor;
          ctx.lineWidth = 1;
          ctx.stroke();

          // Sucker dots
          ctx.fillStyle = bellyColor;
          [[-2, -2], [2, -2], [0, 2], [-2.5, 1]].forEach(([dx, dy]) => {
            ctx.beginPath();
            ctx.arc(px + dx, py + dy, 0.8, 0, Math.PI * 2);
            ctx.fill();
          });
        };

        if (state === 'jump') {
          drawPaw(-16, -14); drawPaw(16, -14);
          drawPaw(-15, 15);  drawPaw(15, 15);
        } else if (state === 'fall') {
          drawPaw(-18, -6); drawPaw(18, -6);
          drawPaw(-18, 14); drawPaw(18, 14);
        } else if (state === 'climb') {
          drawPaw(-16, -12); drawPaw(14, -4);
          drawPaw(-13, 14);  drawPaw(17, 8);
        } else {
          drawPaw(-15, -6); drawPaw(15, -6);
          drawPaw(-14, 12); drawPaw(14, 12);
        }

        // ── Main Torso ────────────────────────────────────────────────────────
        const torsoH = state === 'jump' ? 16 : 14;
        ctx.beginPath();
        ctx.ellipse(0, 4, 12, torsoH, 0, 0, Math.PI * 2);
        ctx.fillStyle = bodyColor;
        ctx.fill();

        // Belly patch
        ctx.beginPath();
        ctx.ellipse(0, 4, 6.5, torsoH - 5, 0, 0, Math.PI * 2);
        ctx.fillStyle = bellyColor;
        ctx.fill();

        // Belly shimmer
        ctx.beginPath();
        ctx.moveTo(-2, 4 - (torsoH - 5) + 3);
        ctx.lineTo(2, 4 - (torsoH - 5) + 3);
        ctx.strokeStyle = 'rgba(255,255,255,0.3)';
        ctx.lineWidth = 1;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Spine ridge dots
        ctx.fillStyle = darkColor;
        [-8, -1, 6].forEach((sy) => {
          ctx.beginPath();
          ctx.arc(0, sy, 1, 0, Math.PI * 2);
          ctx.fill();
        });

        // ── Organic spots on torso ────────────────────────────────────────────
        ctx.fillStyle = darkColor;
        ctx.globalAlpha = 0.65;
        // Blob spot 1
        ctx.beginPath();
        ctx.ellipse(-3, -1, 2.2, 1.6, 0.4, 0, Math.PI * 2);
        ctx.fill();
        // Blob spot 2
        ctx.beginPath();
        ctx.ellipse(4, 3, 2.5, 1.8, -0.3, 0, Math.PI * 2);
        ctx.fill();
        // Blob spot 3
        ctx.beginPath();
        ctx.ellipse(-1, 8, 2, 1.5, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        // ── Head ──────────────────────────────────────────────────────────────
        ctx.beginPath();
        ctx.ellipse(0, -10, 14, 12, 0, 0, Math.PI * 2);
        ctx.fillStyle = bodyColor;
        ctx.fill();

        // Cheek puffs
        ctx.globalAlpha = 0.5;
        ctx.fillStyle = bodyColor;
        [[-12, -10], [12, -10]].forEach(([cx, cy]) => {
          ctx.beginPath();
          ctx.ellipse(cx, cy, 4, 3, 0, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;

        // ── Eyes ──────────────────────────────────────────────────────────────
        const eyeY = -13;

        if (state === 'blink') {
          ctx.strokeStyle = eyeOutlineColor;
          ctx.lineWidth = 2.5;
          ctx.lineCap = 'round';
          ctx.beginPath(); ctx.arc(-8, eyeY, 5, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
          ctx.beginPath(); ctx.arc(8, eyeY, 5, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
        } else {
          const pupilOffsetY = state === 'fall' ? 1.5 : -0.5;
          const eyeWide = state === 'jump';

          // Sclera
          [-8, 8].forEach((ex) => {
            ctx.beginPath();
            ctx.arc(ex, eyeY, eyeWide ? 7.5 : 7, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            ctx.strokeStyle = eyeOutlineColor;
            ctx.lineWidth = 1.5;
            ctx.stroke();
          });

          // Iris
          ctx.fillStyle = charDef.id === 'shadow' ? '#6b1a1a' : '#1a2f4e';
          [-8, 8].forEach((ex) => {
            ctx.beginPath();
            ctx.arc(ex, eyeY, 5.5, 0, Math.PI * 2);
            ctx.fill();
          });

          // Pupil
          ctx.fillStyle = charDef.id === 'shadow' ? '#ef4444' : '#0f172a';
          [-7, 9].forEach((ex) => {
            ctx.beginPath();
            ctx.arc(ex, eyeY + pupilOffsetY, 3, 0, Math.PI * 2);
            ctx.fill();
          });

          // Large specular highlight
          ctx.fillStyle = '#ffffff';
          [-9, 7].forEach((ex) => {
            ctx.beginPath();
            ctx.arc(ex, eyeY - 2, 2, 0, Math.PI * 2);
            ctx.fill();
          });

          // Tiny gold highlight
          ctx.fillStyle = '#F4C879';
          [-6, 10].forEach((ex) => {
            ctx.beginPath();
            ctx.arc(ex, eyeY + 2, 1, 0, Math.PI * 2);
            ctx.fill();
          });
        }

        // ── Mouth / Expression ────────────────────────────────────────────────
        ctx.strokeStyle = eyeOutlineColor;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';

        if (state === 'jump') {
          // Open excited mouth
          ctx.beginPath();
          ctx.arc(0, -5, 3.5, 0.15, Math.PI - 0.15);
          ctx.stroke();
          ctx.fillStyle = darkColor;
          ctx.beginPath();
          ctx.arc(0, -4.5, 2, 0.15, Math.PI - 0.15);
          ctx.fill();
        } else if (state === 'fall') {
          // Small worried oval
          ctx.beginPath();
          ctx.ellipse(0, -5, 2.5, 1.8, 0, 0, Math.PI * 2);
          ctx.strokeStyle = eyeOutlineColor;
          ctx.stroke();
        } else {
          // Gentle smile
          ctx.beginPath();
          ctx.arc(0, -6, 3.2, 0.2, Math.PI - 0.2);
          ctx.stroke();
        }

        ctx.restore();
        canvas.refresh();

        // Backwards compat aliases for 'classic' gecko
        if (charDef.id === 'classic') {
          const aliasKey = `gecko-${state}`;
          if (!scene.textures.exists(aliasKey)) {
            const img = canvas.getSourceImage() as HTMLImageElement;
            scene.textures.addImage(aliasKey, img);
          }
        }
      });
    });

    if (!scene.textures.exists('gecko')) {
      const idleImg = scene.textures.get('gecko-classic-idle').getSourceImage() as HTMLImageElement;
      scene.textures.addImage('gecko', idleImg);
    }
  }

  // ─────────────────────────────────────────────────────────────────────────────
  //  INSECT TEXTURES
  // ─────────────────────────────────────────────────────────────────────────────

  private static createInsectTextures(scene: Phaser.Scene): void {
    // insect-fly: cartoon bluebottle fly
    if (!scene.textures.exists('insect-fly')) {
      const canvas = scene.textures.createCanvas('insect-fly', 28, 28);
      if (canvas) {
        const ctx = canvas.getContext();
        ctx.save();
        ctx.translate(14, 14);

        // Wings (two pairs)
        ctx.fillStyle = 'rgba(186,230,253,0.7)';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 0.8;
        [[-7, -7, Math.PI / 5], [7, -7, -Math.PI / 5], [-8, -4, Math.PI / 8], [8, -4, -Math.PI / 8]].forEach(([wx, wy, angle]) => {
          ctx.save();
          ctx.translate(wx as number, wy as number);
          ctx.rotate(angle as number);
          ctx.beginPath();
          ctx.ellipse(0, 0, 7, 3.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        });

        // Iridescent body (abdomen)
        const bodyGrad = ctx.createLinearGradient(0, 0, 0, 10);
        bodyGrad.addColorStop(0, '#0284c7');
        bodyGrad.addColorStop(1, '#075985');
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.ellipse(0, 3, 4, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Metallic sheen on abdomen
        ctx.fillStyle = 'rgba(125,211,252,0.3)';
        ctx.beginPath();
        ctx.ellipse(-1, 1, 1.5, 3, -0.3, 0, Math.PI * 2);
        ctx.fill();

        // Head
        ctx.beginPath();
        ctx.arc(0, -5, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#0c4a6e';
        ctx.fill();

        // Compound eyes
        [[-2.5, -6], [2.5, -6]].forEach(([ex, ey]) => {
          ctx.beginPath();
          ctx.arc(ex as number, ey as number, 2, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(ex as number, ey as number, 1.1, 0, Math.PI * 2);
          ctx.fillStyle = '#0f172a';
          ctx.fill();
          // Highlight
          ctx.beginPath();
          ctx.arc((ex as number) - 0.5, (ey as number) - 0.5, 0.5, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        });

        // Antennae
        ctx.strokeStyle = '#0c4a6e';
        ctx.lineWidth = 0.8;
        ctx.lineCap = 'round';
        [[-2, -9, -5, -13], [2, -9, 5, -13]].forEach(([ax, ay, bx, by]) => {
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(bx as number, by as number, 1, 0, Math.PI * 2);
          ctx.fillStyle = '#0c4a6e';
          ctx.fill();
        });

        // Tiny dot mouth
        ctx.beginPath();
        ctx.arc(0, -3.5, 0.6, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fill();

        ctx.restore();
        canvas.refresh();
      }
    }

    // insect-golden: radiant golden firefly
    if (!scene.textures.exists('insect-golden')) {
      const canvas = scene.textures.createCanvas('insect-golden', 28, 28);
      if (canvas) {
        const ctx = canvas.getContext();
        ctx.save();
        ctx.translate(14, 14);

        // Warm glow aura
        const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, 13);
        aura.addColorStop(0, 'rgba(253,224,71,0.5)');
        aura.addColorStop(1, 'rgba(253,224,71,0)');
        ctx.fillStyle = aura;
        ctx.fillRect(-14, -14, 28, 28);

        // Wings
        ctx.fillStyle = 'rgba(254,240,138,0.6)';
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 0.8;
        [[-7, -6, Math.PI / 5], [7, -6, -Math.PI / 5]].forEach(([wx, wy, angle]) => {
          ctx.save();
          ctx.translate(wx as number, wy as number);
          ctx.rotate(angle as number);
          ctx.beginPath();
          ctx.ellipse(0, 0, 7, 3.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        });

        // Abdomen with bioluminescent patch
        const abdGrad = ctx.createLinearGradient(0, -2, 0, 10);
        abdGrad.addColorStop(0, '#d97706');
        abdGrad.addColorStop(1, '#92400e');
        ctx.fillStyle = abdGrad;
        ctx.beginPath();
        ctx.ellipse(0, 3, 4, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Bioluminescent glow patch at lower abdomen
        const lumPatch = ctx.createRadialGradient(0, 7, 0, 0, 7, 4);
        lumPatch.addColorStop(0, 'rgba(253,224,71,0.9)');
        lumPatch.addColorStop(1, 'rgba(253,224,71,0)');
        ctx.fillStyle = lumPatch;
        ctx.fillRect(-5, 3, 10, 8);

        // Head
        ctx.beginPath();
        ctx.arc(0, -5, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#78350f';
        ctx.fill();

        // Tiny bright eyes
        [[-2, -6], [2, -6]].forEach(([ex, ey]) => {
          ctx.beginPath();
          ctx.arc(ex as number, ey as number, 1.3, 0, Math.PI * 2);
          ctx.fillStyle = '#fde047';
          ctx.fill();
        });

        // Sparkle dots radiating
        ctx.fillStyle = '#fde047';
        [[-8, -8], [8, -8], [-9, 2], [9, 2], [0, -12]].slice(0, 4).forEach(([sx, sy]) => {
          ctx.beginPath();
          ctx.arc(sx as number, sy as number, 1, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.restore();
        canvas.refresh();
      }
    }
  }

  // ─────────────────────────────────────────────────────────────────────────────
  //  SPIDER HAZARD
  // ─────────────────────────────────────────────────────────────────────────────

  private static createSpiderTexture(scene: Phaser.Scene): void {
    if (scene.textures.exists('hazard-spider')) return;

    const canvas = scene.textures.createCanvas('hazard-spider', 28, 22);
    if (!canvas) return;

    const ctx = canvas.getContext();
    ctx.save();
    ctx.translate(14, 11);

    // Silk thread from top
    ctx.strokeStyle = 'rgba(200,180,255,0.4)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.lineTo(0, -7);
    ctx.stroke();

    // Soft purple aura glow
    const aura = ctx.createRadialGradient(0, 2, 0, 0, 2, 11);
    aura.addColorStop(0, 'rgba(88,28,135,0.2)');
    aura.addColorStop(1, 'rgba(88,28,135,0)');
    ctx.fillStyle = aura;
    ctx.fillRect(-13, -9, 26, 22);

    // Jointed legs (4 pairs, 2-segment each)
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const legDefs = [
      // Left legs [from, joint, tip]
      [[-3, -2], [-8, -7], [-12, -4]],
      [[-4, 0], [-9, -2], [-13, 2]],
      [[-4, 2], [-9, 4], [-13, 7]],
      [[-3, 4], [-7, 8], [-11, 10]],
      // Right legs
      [[3, -2], [8, -7], [12, -4]],
      [[4, 0], [9, -2], [13, 2]],
      [[4, 2], [9, 4], [13, 7]],
      [[3, 4], [7, 8], [11, 10]],
    ];
    legDefs.forEach(([from, joint, tip]) => {
      ctx.beginPath();
      ctx.moveTo(from[0], from[1]);
      ctx.lineTo(joint[0], joint[1]);
      ctx.lineTo(tip[0], tip[1]);
      ctx.stroke();
    });

    // Abdomen (round, slightly pear-shaped)
    ctx.beginPath();
    ctx.ellipse(0, 4, 5, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#3b0764';
    ctx.fill();

    // Thorax
    ctx.beginPath();
    ctx.arc(0, -2.5, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#2e1065';
    ctx.fill();

    // Glowing red compound eyes
    [[-1.8, -3.5], [1.8, -3.5], [-3.2, -2.5], [3.2, -2.5]].slice(0, 2).forEach(([ex, ey]) => {
      // Eye glow
      const eg = ctx.createRadialGradient(ex as number, ey as number, 0, ex as number, ey as number, 3);
      eg.addColorStop(0, 'rgba(244,63,94,0.5)');
      eg.addColorStop(1, 'rgba(244,63,94,0)');
      ctx.fillStyle = eg;
      ctx.fillRect((ex as number) - 3, (ey as number) - 3, 6, 6);

      ctx.beginPath();
      ctx.arc(ex as number, ey as number, 1.4, 0, Math.PI * 2);
      ctx.fillStyle = '#f43f5e';
      ctx.fill();

      // Inner pupil
      ctx.beginPath();
      ctx.arc(ex as number, ey as number, 0.7, 0, Math.PI * 2);
      ctx.fillStyle = '#101916';
      ctx.fill();

      // Catchlight
      ctx.beginPath();
      ctx.arc((ex as number) - 0.4, (ey as number) - 0.4, 0.4, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    });

    // Small chelicerae
    ctx.strokeStyle = '#4c1d95';
    ctx.lineWidth = 0.9;
    [[-1.5, -6, -2.5, -8], [1.5, -6, 2.5, -8]].forEach(([ax, ay, bx, by]) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(bx as number, (ay + by) / 2, bx as number, by as number);
      ctx.stroke();
    });

    ctx.restore();
    canvas.refresh();
  }

  // ─────────────────────────────────────────────────────────────────────────────
  //  PARTICLES
  // ─────────────────────────────────────────────────────────────────────────────

  private static createDustParticleTexture(scene: Phaser.Scene): void {
    if (scene.textures.exists('dust')) return;

    const canvas = scene.textures.createCanvas('dust', 10, 10);
    if (!canvas) return;

    const ctx = canvas.getContext();
    const grad = ctx.createRadialGradient(5, 5, 0, 5, 5, 5);
    grad.addColorStop(0, 'rgba(139,232,177,0.6)');
    grad.addColorStop(1, 'rgba(139,232,177,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 10, 10);

    canvas.refresh();
  }

  private static createCrumbleDebrisTexture(scene: Phaser.Scene): void {
    if (scene.textures.exists('crumb-debris')) return;

    const canvas = scene.textures.createCanvas('crumb-debris', 6, 6);
    if (!canvas) return;

    const ctx = canvas.getContext();
    // Irregular polygon shape
    ctx.beginPath();
    ctx.moveTo(1, 2);
    ctx.lineTo(3, 0);
    ctx.lineTo(5, 1);
    ctx.lineTo(5, 4);
    ctx.lineTo(3, 5);
    ctx.lineTo(0, 4);
    ctx.closePath();
    ctx.fillStyle = '#8B5E3C';
    ctx.fill();

    // Slight texture
    ctx.fillStyle = 'rgba(60,30,10,0.4)';
    ctx.beginPath();
    ctx.arc(2, 2, 1, 0, Math.PI * 2);
    ctx.fill();

    canvas.refresh();
  }

  private static createSparkleParticleTexture(scene: Phaser.Scene): void {
    if (scene.textures.exists('sparkle')) return;

    const canvas = scene.textures.createCanvas('sparkle', 10, 10);
    if (!canvas) return;

    const ctx = canvas.getContext();
    ctx.translate(5, 5);

    // Outer glow
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 5);
    glow.addColorStop(0, 'rgba(244,199,121,0.4)');
    glow.addColorStop(1, 'rgba(244,199,121,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-5, -5, 10, 10);

    // 4-pointed star
    ctx.fillStyle = '#F4C879';
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.quadraticCurveTo(0.8, -0.8, 5, 0);
    ctx.quadraticCurveTo(0.8, 0.8, 0, 5);
    ctx.quadraticCurveTo(-0.8, 0.8, -5, 0);
    ctx.quadraticCurveTo(-0.8, -0.8, 0, -5);
    ctx.fill();

    // Bright centre dot
    ctx.beginPath();
    ctx.arc(0, 0, 1.2, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    canvas.refresh();
  }

  // ─────────────────────────────────────────────────────────────────────────────
  //  UTILITY
  // ─────────────────────────────────────────────────────────────────────────────

  private static drawRoundedRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
  ): void {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
}
