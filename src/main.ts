import './style.css';
import { FunTEGame } from './game/FunTEGame';

const root = document.getElementById('canvas-wrap');
if (!root) {
  throw new Error('canvas-wrap bulunamadı');
}

const game = new FunTEGame(root);

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    game.dispose();
  });
}
