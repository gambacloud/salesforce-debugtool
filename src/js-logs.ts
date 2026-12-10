// Per-browser switch for the app's console output, off by default.
// console.warn and console.error are never muted.
const STORAGE_KEY = 'show-js-logs';

const original = {
  log: console.log,
  info: console.info,
  debug: console.debug
};

export function jsLogsEnabled(): boolean {
  return localStorage.getItem(STORAGE_KEY) === 'true';
}

export function applyJsLogs(enabled = jsLogsEnabled()): void {
  // Swapping the function itself (not wrapping it) keeps the caller's file:line in DevTools.
  const noop = () => {};
  console.log = enabled ? original.log : noop;
  console.info = enabled ? original.info : noop;
  console.debug = enabled ? original.debug : noop;
}

export function setJsLogs(enabled: boolean): void {
  localStorage.setItem(STORAGE_KEY, String(enabled));
  applyJsLogs(enabled);
}
