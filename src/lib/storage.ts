import { framer } from "framer-plugin";
import { DEFAULT_SETTINGS, type Settings } from "../types";

const SETTINGS_KEY = "dgateway:settings:v1";

// loadSettings / saveSettings are wrappers around Framer's per-plugin
// persistent storage. The Framer plugin runtime exposes `framer.getPluginData`
// / `framer.setPluginData` for project-scoped storage; we fall back to
// localStorage so dev mode (outside Framer) still works.
export async function loadSettings(): Promise<Settings> {
  try {
    if (typeof framer.getPluginData === "function") {
      const raw = await framer.getPluginData(SETTINGS_KEY);
      if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    }
  } catch {
    // ignore — fall through to localStorage
  }
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  return { ...DEFAULT_SETTINGS };
}

export async function saveSettings(s: Settings): Promise<void> {
  const json = JSON.stringify(s);
  try {
    if (typeof framer.setPluginData === "function") {
      await framer.setPluginData(SETTINGS_KEY, json);
      return;
    }
  } catch {
    // ignore — fall through to localStorage
  }
  try {
    window.localStorage.setItem(SETTINGS_KEY, json);
  } catch {
    // ignore
  }
}
