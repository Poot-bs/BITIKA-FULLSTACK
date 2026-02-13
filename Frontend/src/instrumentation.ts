export function register() {
  // In a normal Next.js Node runtime, `localStorage` should be undefined on the server.
  // Some environments/flags can accidentally inject a non-standard `localStorage` global,
  // which then breaks Next.js dev tooling that checks only `typeof localStorage !== 'undefined'`.
  const anyGlobal = globalThis as any;
  const localStorageValue = anyGlobal?.localStorage;

  if (!localStorageValue) return;

  const isValidWebStorage =
    typeof localStorageValue.getItem === "function" &&
    typeof localStorageValue.setItem === "function" &&
    typeof localStorageValue.removeItem === "function" &&
    typeof localStorageValue.clear === "function";

  if (isValidWebStorage) return;

  try {
    delete anyGlobal.localStorage;
  } catch {
    // ignore
  }

  try {
    anyGlobal.localStorage = undefined;
  } catch {
    // ignore
  }
}
