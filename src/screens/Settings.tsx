import * as React from "react";
import type { Settings } from "../types";
import { Button, Field, Input, PageHeader } from "../components/ui";

export function SettingsScreen({
  initial,
  onSave,
  onClose,
}: {
  initial: Settings;
  onSave: (s: Settings) => Promise<void>;
  onClose: () => void;
}) {
  const [hostedBaseUrl, setHostedBaseUrl] = React.useState(initial.hostedBaseUrl);
  const [defaultAppSlug, setDefaultAppSlug] = React.useState(initial.defaultAppSlug);
  const [saving, setSaving] = React.useState(false);

  const save = async () => {
    setSaving(true);
    await onSave({ hostedBaseUrl: hostedBaseUrl.trim(), defaultAppSlug: defaultAppSlug.trim() });
    setSaving(false);
    onClose();
  };

  return (
    <div className="flex h-full flex-col">
      <PageHeader title="Settings" onBack={onClose} />
      <div className="flex-1 overflow-auto px-3 py-3 flex flex-col gap-3">
        <Field
          label="DGateway App Slug"
          hint="Found in your DGateway dashboard under App → Store Settings → Slug."
        >
          <Input
            placeholder="your-app"
            value={defaultAppSlug}
            onChange={(e) => setDefaultAppSlug(e.target.value)}
          />
        </Field>
        <Field
          label="Hosted Checkout Base URL"
          hint="Where checkout pages live. Defaults to dgatewayadmin.desispay.com."
        >
          <Input
            placeholder="https://dgatewayadmin.desispay.com"
            value={hostedBaseUrl}
            onChange={(e) => setHostedBaseUrl(e.target.value)}
          />
        </Field>

        <div className="rounded-md border border-divider bg-bg-secondary p-2.5 text-[10.5px] text-text-secondary leading-snug">
          <p className="font-semibold text-text-primary mb-1">No API key needed.</p>
          This plugin only generates buttons and embeds that link to your DGateway
          hosted checkout pages — your secret API key never touches the browser.
        </div>
      </div>
      <div className="border-t border-divider px-3 py-2 flex items-center justify-end gap-2 shrink-0">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button onClick={save} disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
      </div>
    </div>
  );
}
