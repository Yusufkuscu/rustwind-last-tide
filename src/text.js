// All UI text (English) and small storage helpers.
export const load = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
export const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } };
export const T = {
  word: 'RUSTWIND', tag: 'THE SEA IS COMING BACK', start: 'RIDE', again: 'RIDE AGAIN', garage: 'HARBOUR', resume: 'RESUME', paused: 'HOLD YOUR BREATH', fuel: 'AIR', kmh: 'KM/H', score: 'SCORE', kills: 'DROWNED', hp: 'GLASS', depth: 'DEPTH',
  lowfuel: 'AIR IS RUNNING OUT', noair: 'NO AIR', near: 'IT IS ON YOU', surging: 'THE MOON LETS GO', diff: 'DIFFICULTY', easy: 'EASY', normal: 'NORMAL', hard: 'HARD', scrap: 'PEARLS', best: 'BEST',
  pop: { air: 'AIR TIME', flip: 'BACKFLIP', near: 'NEAR MISS', takedown: 'SENT BACK DOWN', hit: 'KICK', drift: 'DRIFT', zone: 'DEEPER', valve: 'GILL HIT', hauler: 'LEVIATHAN DOWN', bounty: 'BOUNTY', slide: 'SLIDE BOOST', eye: 'EYE OF THE SPOUT', dodge: 'DODGED', surf: 'TIDE SURF', sling: 'SLINGSHOT', pinball: 'TWO AT ONCE' },
  win: 'LAST HARBOUR', winSub: 'You made it, and so did the light on your back.', time: 'TIME', air: 'LONGEST AIR', record: 'NEW RECORD', rank: 'RANK', dist: 'DISTANCE', earned: 'PEARLS EARNED',
};
