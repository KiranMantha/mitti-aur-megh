import { Application } from 'pixi.js';
import { SceneManager } from './core/SceneManager';
import { LoadingScene } from './scenes/LoadingScene';
import { GameScene } from './scenes/GameScene';
/// <reference types="vite/client" />

const isMobile = /Mobi|Android/i.test(navigator.userAgent);

async function main(): Promise<void> {
  const app = new Application();

  await app.init({
    width:       window.innerWidth,
    height:      window.innerHeight,
    background:  0x1A0F05,
    antialias:   false,
    resolution:  Math.min(window.devicePixelRatio, 2),
    autoDensity: true,
  });

  document.body.appendChild(app.canvas);

  if (isMobile) {
    app.ticker.maxFPS = 30;
  }

  if (import.meta.env.DEV) {
    setInterval(() => {
      console.log(`[FPS] ${app.ticker.FPS.toFixed(1)}`);
    }, 5000);
  }

  window.addEventListener('resize', () => {
    app.renderer.resize(window.innerWidth, window.innerHeight);
  });

  const scenes = new SceneManager(app);

  // Boot sequence: LoadingScene → GameScene
  // LoadingScene calls the onComplete callback when progress reaches 1.
  await scenes.goto(LoadingScene);

  const loading = scenes.current as LoadingScene;
  loading.onComplete(async () => {
    await scenes.goto(GameScene);
  });
}

main().catch(console.error);
