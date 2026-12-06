import './style.css';
import { FunTEGame } from './game/FunTEGame';
import { AppHub } from './apps/AppHub';

const root = document.getElementById('canvas-wrap');
if (!root) {
  throw new Error('canvas-wrap bulunamadı');
}

const game = new FunTEGame(root);
const appHub = new AppHub({
  onPauseGame: (paused) => game.setExternalPaused(paused),
});

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    appHub.dispose();
    game.dispose();
  });
}
