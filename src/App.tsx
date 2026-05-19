import * as React from "react";
import type { ComponentKey, Settings } from "./types";
import { DEFAULT_SETTINGS } from "./types";
import { loadSettings, saveSettings } from "./lib/storage";
import { Home } from "./screens/Home";
import { SettingsScreen } from "./screens/Settings";
import { ComponentConfigScreen } from "./screens/ComponentConfig";

type View =
  | { name: "home" }
  | { name: "settings" }
  | { name: "component"; kind: ComponentKey };

export default function App() {
  const [settings, setSettings] = React.useState<Settings>(DEFAULT_SETTINGS);
  const [view, setView] = React.useState<View>({ name: "home" });
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    loadSettings().then((s) => {
      if (cancelled) return;
      setSettings(s);
      setLoaded(true);
      // First-run: nudge users to settings so the app-slug default fills in.
      if (!s.defaultAppSlug) setView({ name: "settings" });
    });
    return () => { cancelled = true; };
  }, []);

  const onSaveSettings = async (s: Settings) => {
    setSettings(s);
    await saveSettings(s);
  };

  if (!loaded) {
    return <div className="flex h-full items-center justify-center text-[11px] text-text-tertiary">Loading…</div>;
  }

  if (view.name === "settings") {
    return (
      <SettingsScreen
        initial={settings}
        onSave={onSaveSettings}
        onClose={() => setView({ name: "home" })}
      />
    );
  }

  if (view.name === "component") {
    return (
      <ComponentConfigScreen
        kind={view.kind}
        settings={settings}
        onBack={() => setView({ name: "home" })}
      />
    );
  }

  return (
    <Home
      appSlug={settings.defaultAppSlug}
      onPick={(k) => setView({ name: "component", kind: k })}
      onOpenSettings={() => setView({ name: "settings" })}
    />
  );
}
