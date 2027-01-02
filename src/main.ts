import './style.css';
import { FunTEGame } from './game/FunTEGame';
import { AppHub } from './apps/AppHub';
import { startUpdateNotifier } from './utils/updateNotifier';

const root = document.getElementById('canvas-wrap');
if (!root) {
  throw new Error('canvas-wrap bulunamadı');
}

const game = new FunTEGame(root);
const appHub = new AppHub({
  onPauseGame: (paused) => game.setExternalPaused(paused),
});
const stopUpdateNotifier = startUpdateNotifier();

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    stopUpdateNotifier();
    appHub.dispose();
    game.dispose();
  });
}
