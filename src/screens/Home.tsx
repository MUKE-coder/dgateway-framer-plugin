import * as React from "react";
import type { ComponentKey } from "../types";

interface ComponentMeta {
  key: ComponentKey;
  title: string;
  desc: string;
  icon: string; // emoji works fine inside Framer's plugin panel
}

const COMPONENTS: ComponentMeta[] = [
  { key: "pay-button", title: "Pay Button", desc: "Single fixed-amount payment button.", icon: "💳" },
  { key: "donation-form", title: "Donation Form", desc: "Preset amount chips + custom input.", icon: "🎁" },
  { key: "product-card", title: "Product Card", desc: "Image, name, price, buy button.", icon: "📦" },
  { key: "subscribe-button", title: "Subscribe Button", desc: "Recurring billing via plan ID.", icon: "🔁" },
  { key: "payment-link", title: "Payment Link", desc: "Styled embed for any existing payment link.", icon: "🔗" },
];

export function Home({
  appSlug,
  onPick,
  onOpenSettings,
}: {
  appSlug: string;
  onPick: (k: ComponentKey) => void;
  onOpenSettings: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-divider px-3 h-10 shrink-0">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-md bg-accent flex items-center justify-center text-white text-[10px] font-bold">D</div>
          <span className="text-[12px] font-semibold text-text-primary">DGateway</span>
        </div>
        <button
          onClick={onOpenSettings}
          className="text-text-secondary hover:text-text-primary text-[11px]"
          title="Settings"
        >
          ⚙
        </button>
      </div>

      <div className="px-3 pt-3 pb-2 shrink-0">
        <p className="text-[11px] text-text-secondary leading-snug">
          Drop-in payment components for Framer. Each one generates a Framer code
          component or HTML embed you can paste onto your canvas.
        </p>
        {!appSlug && (
          <button
            onClick={onOpenSettings}
            className="mt-3 w-full rounded-md border border-accent/40 bg-accent/[0.06] hover:bg-accent/[0.10] px-3 py-2 text-[11px] text-text-primary text-left transition-colors"
          >
            <span className="font-semibold text-accent">Set up first →</span>{" "}
            <span className="text-text-secondary">Add your DGateway app slug to fill defaults.</span>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-auto px-3 pb-3">
        <div className="flex flex-col gap-1.5">
          {COMPONENTS.map((c) => (
            <button
              key={c.key}
              onClick={() => onPick(c.key)}
              className="text-left rounded-lg border border-divider bg-bg hover:bg-bg-secondary px-3 py-2.5 transition-colors flex items-start gap-2.5"
            >
              <span className="text-[18px] leading-none mt-0.5">{c.icon}</span>
              <span className="flex-1 min-w-0">
                <span className="block text-[12px] font-semibold text-text-primary">{c.title}</span>
                <span className="block text-[10.5px] text-text-secondary leading-snug">{c.desc}</span>
              </span>
              <span className="text-text-tertiary text-[12px]">→</span>
            </button>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-divider">
          <p className="text-[10px] text-text-tertiary leading-relaxed">
            Need help? See the{" "}
            <a
              href="https://dgateway.desispay.com/docs/framer"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Framer plugin guide
            </a>{" "}
            or message JB on{" "}
            <a
              href="https://wa.me/256762063160"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              WhatsApp
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
