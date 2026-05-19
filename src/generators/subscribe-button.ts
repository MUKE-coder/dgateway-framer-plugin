import type { Settings, SubscribeButtonConfig } from "../types";

function buildHostedUrl(s: Settings, c: SubscribeButtonConfig): string {
  const base = s.hostedBaseUrl.replace(/\/$/, "");
  const appSlug = c.appSlug || s.defaultAppSlug || "your-app";
  return `${base}/store/${encodeURIComponent(appSlug)}/subscribe/${encodeURIComponent(c.planId)}`;
}

export function generateSubscribeButtonTSX(s: Settings, c: SubscribeButtonConfig): string {
  const url = buildHostedUrl(s, c);
  return `// DGatewaySubscribeButton.tsx
// Paste into Framer Studio: Assets → Code → New File.

import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

interface Props {
    label: string
    subscribeUrl: string
    bg: string
    color: string
    radius: number
    width: number | string
    height: number | string
}

export default function DGatewaySubscribeButton(props: Props) {
    const { label, subscribeUrl, bg, color, radius, width, height } = props
    return (
        <a
            href={subscribeUrl}
            target="_blank"
            rel="noopener"
            style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: bg,
                color: color,
                textDecoration: "none",
                borderRadius: radius,
                padding: "0 16px",
                width,
                height,
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
            }}
        >
            {label}
        </a>
    )
}

DGatewaySubscribeButton.defaultProps = {
    label: ${JSON.stringify(c.label)},
    subscribeUrl: ${JSON.stringify(url)},
    bg: "#6c5ce7",
    color: "#ffffff",
    radius: 10,
    width: 220,
    height: 44,
}

addPropertyControls(DGatewaySubscribeButton, {
    label: { type: ControlType.String, title: "Label", defaultValue: ${JSON.stringify(c.label)} },
    subscribeUrl: { type: ControlType.String, title: "Subscribe URL", defaultValue: ${JSON.stringify(url)} },
    bg: { type: ControlType.Color, title: "Background", defaultValue: "#6c5ce7" },
    color: { type: ControlType.Color, title: "Text Color", defaultValue: "#ffffff" },
    radius: { type: ControlType.Number, title: "Radius", defaultValue: 10, min: 0, max: 32, step: 1 },
})
`;
}

export function generateSubscribeButtonHTML(s: Settings, c: SubscribeButtonConfig): string {
  const url = buildHostedUrl(s, c);
  return `<!-- DGateway Subscribe Button — paste into a Framer Embed component. -->
<a href="${url}" target="_blank" rel="noopener"
   style="display:inline-flex;align-items:center;justify-content:center;background:#6c5ce7;color:#fff;text-decoration:none;border-radius:10px;padding:0 16px;height:44px;font:600 14px system-ui,sans-serif;">
  ${escapeHtml(c.label)}
</a>`;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]!));
}
