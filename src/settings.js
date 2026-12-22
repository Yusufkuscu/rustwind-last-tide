// Player settings and key bindings. Everything is saved in localStorage and read live by the game.
import { load, save } from './text.js';

const DEF = { master: 85, music: 70, sfx: 90, voice: 90, quality: 'auto', fov: 0, shake: 100, blur: 100, grain: true, camh: 0, units: 'km', hud: true, fps: false, level: 'normal' };
const read = (k, d) => { try { return { ...d, ...JSON.parse(load(k) || '{}') }; } catch { return { ...d }; } };
export const S = read('rustwind:settings', { ...DEF, level: load('rustwind:level') || 'normal' });
const subs = [];
export const onSettings = (f) => subs.push(f);
export function setS(k, v) { S[k] = v; save('rustwind:settings', JSON.stringify(S)); for (const f of subs) f(k, v); }
export function resetS() { for (const [k, v] of Object.entries(DEF)) S[k] = v; save('rustwind:settings', JSON.stringify(S)); for (const f of subs) f('*'); }

/** What the settings screen shows: [key, label, kind, options, help] by section. */
export const SECTIONS = [
  ['SOUND', [['master', 'MASTER', 'range', [0, 100, 5]], ['music', 'MUSIC', 'range', [0, 100, 5]], ['sfx', 'EFFECTS', 'range', [0, 100, 5]], ['voice', 'NARRATOR', 'range', [0, 100, 5]]]],
  ['PICTURE', [['quality', 'QUALITY', 'pick', ['auto', 'low', 'medium', 'high']], ['fov', 'FIELD OF VIEW', 'range', [-10, 20, 2]], ['camh', 'CAMERA HEIGHT', 'range', [-50, 100, 10]], ['shake', 'CAMERA SHAKE', 'range', [0, 150, 10]], ['blur', 'SPEED BLUR', 'range', [0, 150, 10]], ['grain', 'FILM GRAIN', 'bool'], ['full', 'FULL SCREEN', 'full']]],
  ['GAME', [['level', 'DIFFICULTY', 'pick', ['easy', 'normal', 'hard']], ['units', 'SPEED UNIT', 'pick', ['km', 'mi']], ['hud', 'SHOW HUD', 'bool'], ['fps', 'SHOW FRAME RATE', 'bool']]],
];

// ───────── keys ─────────
// Order of the default keys: left hand, right hand, mouse. Steer with one hand and everything else is under the other.
export const ACTIONS = {
  throttle: ['THROTTLE', ['KeyW', 'ArrowUp']], brake: ['BRAKE', ['KeyS', 'ArrowDown']], left: ['STEER LEFT', ['KeyA', 'ArrowLeft']], right: ['STEER RIGHT', ['KeyD', 'ArrowRight']],
  boost: ['BOOST', ['ShiftLeft', 'ShiftRight']], drift: ['DRIFT / FLIP', ['Space']], fire: ['FIRE', ['KeyF', 'KeyJ', 'Mouse0']], kick: ['KICK', ['KeyQ', 'KeyK']], harpoon: ['HARPOON', ['KeyE', 'KeyL', 'Mouse2']], special: ['ROCKETS / HEAVY', ['KeyR', 'KeyI']], fury: ['LET IT SHINE', ['KeyG', 'KeyU']],
  swap: ['NEXT WEAPON', ['Tab', 'KeyH']], flame: ['INK JETS', ['KeyC', 'KeyO']], back: ['LOOK BACK', ['KeyX']], camera: ['CAMERA', ['KeyV']], mute: ['MUTE', ['KeyM']],
};
let own = {}; try { own = JSON.parse(load('rustwind:keys2') || '{}'); } catch { own = {}; }
export const keysOf = (a) => own[a] || ACTIONS[a][1];
/** Give `code` to an action; whoever had it loses it. */
export function bind(a, code) {
  for (const b of Object.keys(ACTIONS)) if (b !== a && keysOf(b).includes(code)) own[b] = keysOf(b).filter((c) => c !== code);
  own[a] = [code, ...keysOf(a).filter((c) => c !== code)].slice(0, 3); save('rustwind:keys2', JSON.stringify(own));
}
export function resetKeys() { own = {}; save('rustwind:keys2', '{}'); }
const NAMES = { ShiftLeft: 'SHIFT', ShiftRight: 'R SHIFT', ControlLeft: 'CTRL', ControlRight: 'R CTRL', AltLeft: 'ALT', AltRight: 'R ALT', Space: 'SPACE', Tab: 'TAB', Mouse0: 'L CLICK', Mouse1: 'M CLICK', Mouse2: 'R CLICK', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Enter: 'ENTER', Backspace: 'BKSP', CapsLock: 'CAPS' };
/** The key to show for an action: the one under the hand that is free (0 left, 1 right, 2 mouse). */
let hand = 1; export const hint = (a) => { const k = keysOf(a); return k[hand] || k[0]; };
export function setHand(h) { if (h === hand) return false; hand = h; return true; }
export const keyName = (c) => (c ? NAMES[c] || c.replace(/^(Key|Digit|Numpad)/, '').toUpperCase() : '—');
