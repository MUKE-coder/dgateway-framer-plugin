import type { PayButtonConfig, Settings } from "../types";

// buildHostedUrl resolves the DGateway hosted payment-link URL the
// button should open. We pin to a single host so the published Framer
// site doesn't need any DGateway secret on the client — clicking the
// button just opens the hosted checkout in a new tab.
function buildHostedUrl(s: Settings, c: PayButtonConfig): string {
  const base = s.hostedBaseUrl.replace(/\/$/, "");
  const appSlug = c.appSlug || s.defaultAppSlug || "your-app";
  // Public payment-link pages live at /store/[appSlug]/p/[linkSlug]
  // (matches the existing DGateway hosted route — same route used by
  // the WordPress plugin's Pay Now button under the hood).
  return `${base}/store/${encodeURIComponent(appSlug)}/p/${encodeURIComponent(c.paymentLinkSlug)}`;
}

export function generatePayButtonTSX(s: Settings, c: PayButtonConfig): string {
  const url = buildHostedUrl(s, c);
  const successUrl = c.successUrl || "";
  return `// DGatewayPayButton.tsx
// Paste into a new code file in Framer Studio: Assets → Code → New File.
// Once saved it appears in the Assets panel — drag it onto your canvas.

import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

interface Props {
    label: string
    paymentUrl: string
    successUrl?: string
    bg: string
    color: string
    radius: number
    width: number | string
    height: number | string
}

export default function DGatewayPayButton(props: Props) {
    const { label, paymentUrl, successUrl, bg, color, radius, width, height } = props

    const onClick = () => {
        const popup = window.open(paymentUrl, "dgateway", "width=520,height=720")
        if (!popup) {
            window.location.href = paymentUrl
            return
        }
        if (!successUrl) return
        // Poll the popup for a redirect to our success URL so we can
        // fire the success_url navigation on the parent site.
        const tick = window.setInterval(() => {
            try {
                if (popup.closed) { window.clearInterval(tick); return }
                if (popup.location.href.startsWith(successUrl)) {
                    window.clearInterval(tick)
                    popup.close()
                    window.location.href = successUrl
                }
            } catch {
                // cross-origin while still on dgateway.desispay.com — ignore
            }
        }, 800)
    }

    return (
        <button
            onClick={onClick}
            style={{
                background: bg,
                color: color,
                border: "none",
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
        </button>
    )
}

DGatewayPayButton.defaultProps = {
    label: ${JSON.stringify(c.label)},
    paymentUrl: ${JSON.stringify(url)},
    successUrl: ${JSON.stringify(successUrl)},
    bg: "#6c5ce7",
    color: "#ffffff",
    radius: 10,
    width: 200,
    height: 44,
}

addPropertyControls(DGatewayPayButton, {
    label: { type: ControlType.String, title: "Label", defaultValue: ${JSON.stringify(c.label)} },
    paymentUrl: { type: ControlType.String, title: "Payment URL", defaultValue: ${JSON.stringify(url)} },
    successUrl: { type: ControlType.String, title: "Success URL", defaultValue: ${JSON.stringify(successUrl)} },
    bg: { type: ControlType.Color, title: "Background", defaultValue: "#6c5ce7" },
    color: { type: ControlType.Color, title: "Text Color", defaultValue: "#ffffff" },
    radius: { type: ControlType.Number, title: "Radius", defaultValue: 10, min: 0, max: 32, step: 1 },
})
`;
}

export function generatePayButtonHTML(s: Settings, c: PayButtonConfig): string {
  const url = buildHostedUrl(s, c);
  return `<!-- DGateway Pay Button — paste into a Framer Embed component. -->
<a
  href="${url}"
  target="_blank"
  rel="noopener"
  style="display:inline-flex;align-items:center;justify-content:center;background:#6c5ce7;color:#fff;padding:0 16px;height:44px;border-radius:10px;font:600 14px system-ui,sans-serif;text-decoration:none;cursor:pointer;"
>
  ${escapeHtml(c.label)}
</a>`;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]!));
}
