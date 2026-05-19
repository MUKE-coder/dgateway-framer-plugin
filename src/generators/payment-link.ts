import type { PaymentLinkConfig, Settings } from "../types";

export function generatePaymentLinkTSX(_s: Settings, c: PaymentLinkConfig): string {
  return `// DGatewayPaymentLink.tsx
// Paste into Framer Studio: Assets → Code → New File.

import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

interface Props {
    label: string
    description: string
    paymentUrl: string
    accent: string
}

export default function DGatewayPaymentLink(props: Props) {
    const { label, description, paymentUrl, accent } = props
    return (
        <a
            href={paymentUrl}
            target="_blank"
            rel="noopener"
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                padding: "16px 20px",
                border: \`1.5px solid \${accent}33\`,
                background: \`linear-gradient(135deg, \${accent}10, transparent)\`,
                borderRadius: 16,
                textDecoration: "none",
                fontFamily: "system-ui,sans-serif",
                color: "inherit",
                width: "100%",
                maxWidth: 420,
            }}
        >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontSize: 15, fontWeight: 600, color: "#111" }}>{label}</span>
                {description && <span style={{ fontSize: 13, color: "#666" }}>{description}</span>}
            </div>
            <span style={{ background: accent, color: "#fff", padding: "8px 16px", borderRadius: 10, fontSize: 13, fontWeight: 600 }}>Pay →</span>
        </a>
    )
}

DGatewayPaymentLink.defaultProps = {
    label: ${JSON.stringify(c.label)},
    description: ${JSON.stringify(c.description)},
    paymentUrl: ${JSON.stringify(c.fullUrl)},
    accent: "#6c5ce7",
}

addPropertyControls(DGatewayPaymentLink, {
    label: { type: ControlType.String, title: "Label", defaultValue: ${JSON.stringify(c.label)} },
    description: { type: ControlType.String, title: "Description", defaultValue: ${JSON.stringify(c.description)} },
    paymentUrl: { type: ControlType.String, title: "Payment URL", defaultValue: ${JSON.stringify(c.fullUrl)} },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "#6c5ce7" },
})
`;
}

export function generatePaymentLinkHTML(_s: Settings, c: PaymentLinkConfig): string {
  return `<!-- DGateway Payment Link — paste into a Framer Embed component. -->
<a href="${c.fullUrl}" target="_blank" rel="noopener"
   style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 20px;border:1.5px solid rgba(108,92,231,0.2);background:linear-gradient(135deg,rgba(108,92,231,0.06),transparent);border-radius:16px;text-decoration:none;font-family:system-ui,sans-serif;color:inherit;width:100%;max-width:420px;">
  <div style="display:flex;flex-direction:column;gap:4px;">
    <span style="font-size:15px;font-weight:600;color:#111;">${escapeHtml(c.label)}</span>
    ${c.description ? `<span style="font-size:13px;color:#666;">${escapeHtml(c.description)}</span>` : ""}
  </div>
  <span style="background:#6c5ce7;color:#fff;padding:8px 16px;border-radius:10px;font-size:13px;font-weight:600;">Pay →</span>
</a>`;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]!));
}
