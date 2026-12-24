/** Runs `task` once the browser is free, or after `timeout` ms at the latest. Returns a cancel function. */
export function onIdle(task: () => void, timeout = 2000) {
  // Safari has no requestIdleCallback.
  if (!window.requestIdleCallback) {
    const timer = window.setTimeout(task, 300);
    return () => window.clearTimeout(timer);
  }
  const handle = window.requestIdleCallback(task, { timeout });
  return () => window.cancelIdleCallback(handle);
}
