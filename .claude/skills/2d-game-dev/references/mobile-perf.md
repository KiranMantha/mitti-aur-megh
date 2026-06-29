# Mobile Performance

Dynamic quality, texture compression, battery-aware rendering for on-screen joystick games.

## Table of Contents
1. Device Detection & Quality Tiers
2. Dynamic Quality Scaling
3. Texture Compression
4. Battery-Aware Rendering
5. Mobile-Specific CSS & HTML
6. Touch Performance

---

## 1. Device Detection & Quality Tiers

```typescript
interface QualityProfile {
  particleMax:      number;
  shadowFilters:    boolean;
  parallaxLayers:   number;   // how many parallax layers to use
  targetFPS:        number;
  resolutionCap:    number;
  chunkLoadRadius:  number;
}

const QUALITY_PROFILES: Record<string, QualityProfile> = {
  high: {
    particleMax:     5000,
    shadowFilters:   true,
    parallaxLayers:  8,
    targetFPS:       60,
    resolutionCap:   2,
    chunkLoadRadius: 2,
  },
  medium: {
    particleMax:     1500,
    shadowFilters:   true,
    parallaxLayers:  5,
    targetFPS:       60,
    resolutionCap:   1.5,
    chunkLoadRadius: 2,
  },
  low: {
    particleMax:     400,
    shadowFilters:   false,
    parallaxLayers:  3,
    targetFPS:       30,
    resolutionCap:   1,
    chunkLoadRadius: 1,
  },
};

function detectQuality(): keyof typeof QUALITY_PROFILES {
  const mem      = (navigator as any).deviceMemory ?? 4;
  const cores    = navigator.hardwareConcurrency ?? 4;
  const isMobile = /Mobi|Android/i.test(navigator.userAgent);

  if (!isMobile)               return 'high';
  if (mem >= 6 && cores >= 8)  return 'high';
  if (mem >= 3 && cores >= 4)  return 'medium';
  return 'low';
}
```

---

## 2. Dynamic Quality Scaling

Drop quality mid-game if frame rate falls below target:

```typescript
class PerformanceMonitor {
  private samples:  number[] = [];
  private quality:  string;
  private cooldown: number = 0;   // prevent rapid toggling

  constructor(private app: PIXI.Application, initialQuality: string) {
    this.quality = initialQuality;
  }

  update(deltaTime: number) {
    // Track actual FPS
    const fps = this.app.ticker.FPS;
    this.samples.push(fps);
    if (this.samples.length > 120) this.samples.shift();   // 2-second window

    if (--this.cooldown > 0) return;

    const avgFPS = this.samples.reduce((a, b) => a + b, 0) / this.samples.length;

    if (avgFPS < 25 && this.quality !== 'low') {
      console.log('[Perf] Dropping to low quality');
      this.quality = 'low';
      this.applyProfile(QUALITY_PROFILES.low);
      this.cooldown = 300;   // wait 5 seconds before checking again
    } else if (avgFPS > 55 && this.quality === 'low') {
      console.log('[Perf] Upgrading to medium quality');
      this.quality = 'medium';
      this.applyProfile(QUALITY_PROFILES.medium);
      this.cooldown = 600;
    }
  }

  private applyProfile(profile: QualityProfile) {
    // Reduce particles
    particleSystem.setMaxCount(profile.particleMax);
    // Disable shadow filters
    if (!profile.shadowFilters) {
      characterLayer.filters = [];
    }
    // Reduce parallax
    parallaxLayers
      .slice(profile.parallaxLayers)
      .forEach(l => l.visible = false);
  }
}
```

---

## 3. Texture Compression

Load compressed textures based on device capability:

```typescript
async function loadCompressedTextures() {
  const gl = document.createElement('canvas')
              .getContext('webgl2') as WebGL2RenderingContext;

  // Check supported compression formats
  const hasPVRTC = !!gl.getExtension('WEBGL_compressed_texture_pvrtc');  // iOS
  const hasETC2  = !!gl.getExtension('WEBGL_compressed_texture_etc');    // Android
  const hasS3TC  = !!gl.getExtension('WEBGL_compressed_texture_s3tc');   // Desktop

  let atlasPath: string;
  if (hasPVRTC)     atlasPath = '/assets/sprites.pvr.json';
  else if (hasETC2) atlasPath = '/assets/sprites.etc2.json';
  else if (hasS3TC) atlasPath = '/assets/sprites.dxt.json';
  else              atlasPath = '/assets/sprites.json';        // PNG fallback

  await Assets.load(atlasPath);
}
```

**Asset pipeline:** Use TexturePacker to export all four formats from the same source PNGs.

### Texture Size Guidelines

| Usage | Max Size | Format |
|---|---|---|
| Background layers | 2048×1024 | WebP (quality 80) |
| Character sprites | 512×512 atlas | PNG (transparency needed) |
| Terrain tiles | 1024×1024 atlas | WebP |
| UI elements | 512×512 atlas | PNG |
| Particles | 256×256 atlas | PNG |

---

## 4. Battery-Aware Rendering

Drop to 30fps when battery is low:

```typescript
async function setupBatteryAwareRendering(app: PIXI.Application) {
  try {
    const battery = await (navigator as any).getBattery();

    function applyBatteryPolicy() {
      if (battery.level < 0.2 && !battery.charging) {
        // Low battery: cap to 30fps, disable expensive effects
        app.ticker.maxFPS = 30;
        characterLayer.filters = [];
        console.log('[Battery] Low power mode');
      } else {
        app.ticker.maxFPS = 0;   // 0 = uncapped (uses screen refresh rate)
      }
    }

    battery.addEventListener('levelchange',  applyBatteryPolicy);
    battery.addEventListener('chargingchange', applyBatteryPolicy);
    applyBatteryPolicy();
  } catch {
    // Battery API not supported — skip
  }
}
```

---

## 5. Mobile-Specific CSS & HTML

Required setup to prevent scroll, zoom, and overscroll on mobile:

```html
<!-- index.html -->
<meta name="viewport"
      content="width=device-width, initial-scale=1.0,
               maximum-scale=1.0, user-scalable=no">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
```

```css
/* index.css */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  width: 100%;
  height: 100%;
  overflow: hidden;         /* prevent scroll */
  overscroll-behavior: none;  /* prevent pull-to-refresh */
  background: #000;
}

canvas {
  display: block;
  touch-action: none;       /* prevent browser handling touch */
  user-select: none;
  -webkit-user-select: none;
}
```

---

## 6. Touch Performance

### Passive Event Listeners

Always use `{ passive: true }` on touch events that don't call `preventDefault()`:

```typescript
canvas.addEventListener('touchstart', handler, { passive: true });
canvas.addEventListener('touchmove',  handler, { passive: true });
canvas.addEventListener('touchend',   handler, { passive: true });
```

### Multi-Touch Zone Separation

Separate left (joystick) and right (action buttons) touch zones to support simultaneous input:

```typescript
function routeTouch(touch: Touch, app: PIXI.Application): 'joystick' | 'action' | 'none' {
  const x = touch.clientX / window.innerWidth;
  if (x < 0.45) return 'joystick';
  if (x > 0.55) return 'action';
  return 'none';  // dead zone in centre
}
```

### Joystick Latency

For the lowest-latency joystick response, read touch events directly on the canvas (not through Pixi's event system). Pixi's event system adds ~1 frame of latency — imperceptible for most interactions but noticeable in fast joystick response.

```typescript
// Direct touch — lowest latency
canvas.addEventListener('touchmove', (e) => {
  // Handle joystick immediately, no Pixi event queue
  joystick.handleMove(e.touches[0]);
}, { passive: true });
```
