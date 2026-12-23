import {createSession} from './cycle.mjs';
import {movementLevel} from './posture.mjs';

export const dayKey = 'anal-guard.today.v1';
const configKey = 'anal-guard.config.v2';
const movementKey = 'anal-guard.movement.v1';

export function storage(onFailure, desktop=false) {
  let available = true;
  function failure() {
    if (available) onFailure('unavailable');
    available = false;
  }
  function read(key) {
    if (!available) return null;
    let value;
    try { value = localStorage.getItem(key); } catch { failure(); return null; }
    try { return JSON.parse(value); } catch { onFailure('invalid'); return null; }
  }
  function write(key,value) {
    if (!available) return;
    try { localStorage.setItem(key,JSON.stringify(value)); } catch { failure(); }
  }
  function config() {
    const saved = read(configKey);
    const minutes = saved?.minutes, duration = saved?.duration;
    return {
      minutes:Number.isInteger(minutes) && minutes >= 1 && minutes <= 180 ? minutes : 50,
      duration:Number.isInteger(duration) && duration >= 1 && duration <= 60 ? duration : 5,
      movement:movementLevel(read(movementKey)),
      pc:saved?.pc === true || (desktop && saved?.pc == null),
      sound:saved?.sound !== false
    };
  }
  function saveConfig({minutes,duration,movement,pc,sound}) {
    write(configKey,{minutes,duration,pc,sound});
    write(movementKey,movement);
  }
  function load(wall, fallback) {
    const data = read(dayKey);
    if (!available && fallback) return fallback;
    try { return createSession(wall,data); }
    catch {
      onFailure('invalid');
      return createSession(wall);
    }
  }
  return {load, config, saveConfig, saveDay:data=>write(dayKey,data)};
}
