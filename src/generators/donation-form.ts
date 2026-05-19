import type { DonationFormConfig, Settings } from "../types";

function buildHostedUrl(s: Settings, c: DonationFormConfig, amount?: number): string {
  const base = s.hostedBaseUrl.replace(/\/$/, "");
  const appSlug = c.appSlug || s.defaultAppSlug || "your-app";
  const qs = amount ? `?amount=${amount}` : "";
  return `${base}/store/${encodeURIComponent(appSlug)}/p/${encodeURIComponent(c.paymentLinkSlug)}${qs}`;
}

export function generateDonationFormTSX(s: Settings, c: DonationFormConfig): string {
  const baseUrl = buildHostedUrl(s, c);
  return `// DGatewayDonationForm.tsx
// Paste into Framer Studio: Assets → Code → New File.

import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

interface Props {
    title: string
    presets: number[]
    currency: string
    allowCustom: boolean
    paymentUrl: string
    buttonLabel: string
    accent: string
}

export default function DGatewayDonationForm(props: Props) {
    const { title, presets, currency, allowCustom, paymentUrl, buttonLabel, accent } = props
    const [amount, setAmount] = React.useState<number>(presets[0] ?? 0)
    const [custom, setCustom] = React.useState<string>("")

    const pickedCustom = custom !== ""
    const value = pickedCustom ? Number(custom) || 0 : amount

    const onDonate = () => {
        if (value <= 0) return
        const url = paymentUrl + (paymentUrl.includes("?") ? "&" : "?") + "amount=" + value
        window.open(url, "dgateway", "width=520,height=720")
    }

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: 20, background: "#fff", border: "1px solid #e5e5e5", borderRadius: 16, fontFamily: "system-ui,sans-serif" }}>
            <div style={{ fontSize: 16, fontWeight: 600 }}>{title}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(80px,1fr))", gap: 8 }}>
                {presets.map((p) => (
                    <button
                        key={p}
                        type="button"
                        onClick={() => { setAmount(p); setCustom("") }}
                        style={{
                            padding: "10px 8px",
                            border: \`1.5px solid \${!pickedCustom && amount === p ? accent : "#e5e5e5"}\`,
                            background: !pickedCustom && amount === p ? accent + "15" : "#fff",
                            color: !pickedCustom && amount === p ? accent : "#111",
                            borderRadius: 8,
                            fontSize: 13,
                            fontWeight: 600,
                            cursor: "pointer",
                        }}
                    >
                        {currency} {p.toLocaleString()}
                    </button>
                ))}
            </div>
            {allowCustom && (
                <input
                    type="number"
                    placeholder={\`Custom \${currency} amount\`}
                    value={custom}
                    onChange={(e) => setCustom(e.target.value)}
                    style={{
                        padding: 10,
                        border: \`1.5px solid \${pickedCustom ? accent : "#e5e5e5"}\`,
                        borderRadius: 8,
                        fontSize: 13,
                        outline: "none",
                    }}
                />
            )}
            <button
                onClick={onDonate}
                disabled={value <= 0}
                style={{
                    background: accent,
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "12px 16px",
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: value > 0 ? "pointer" : "not-allowed",
                    opacity: value > 0 ? 1 : 0.5,
                }}
            >
                {buttonLabel} {currency} {value.toLocaleString()}
            </button>
        </div>
    )
}

DGatewayDonationForm.defaultProps = {
    title: ${JSON.stringify(c.title)},
    presets: ${JSON.stringify(c.presets)},
    currency: ${JSON.stringify(c.currency)},
    allowCustom: ${c.allowCustom},
    paymentUrl: ${JSON.stringify(baseUrl)},
    buttonLabel: ${JSON.stringify(c.buttonLabel)},
    accent: "#6c5ce7",
}

addPropertyControls(DGatewayDonationForm, {
    title: { type: ControlType.String, title: "Title", defaultValue: ${JSON.stringify(c.title)} },
    presets: { type: ControlType.Array, title: "Presets", control: { type: ControlType.Number }, defaultValue: ${JSON.stringify(c.presets)} },
    currency: { type: ControlType.String, title: "Currency", defaultValue: ${JSON.stringify(c.currency)} },
    allowCustom: { type: ControlType.Boolean, title: "Allow Custom", defaultValue: ${c.allowCustom} },
    paymentUrl: { type: ControlType.String, title: "Payment URL", defaultValue: ${JSON.stringify(baseUrl)} },
    buttonLabel: { type: ControlType.String, title: "Button Label", defaultValue: ${JSON.stringify(c.buttonLabel)} },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "#6c5ce7" },
})
`;
}

export function generateDonationFormHTML(s: Settings, c: DonationFormConfig): string {
  // HTML embed = simplified form posted to the hosted donation page.
  const url = buildHostedUrl(s, c);
  return `<!-- DGateway Donation Form — paste into a Framer Embed component. -->
<form action="${url}" method="GET" target="_blank"
      style="display:flex;flex-direction:column;gap:12px;padding:20px;background:#fff;border:1px solid #e5e5e5;border-radius:16px;font-family:system-ui,sans-serif;max-width:360px;">
  <div style="font-size:16px;font-weight:600;">${escapeHtml(c.title)}</div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(80px,1fr));gap:8px;">
    ${c.presets
      .map(
        (p, i) =>
          `<label style="cursor:pointer;"><input type="radio" name="amount" value="${p}"${i === 0 ? " checked" : ""} style="display:none;" />
        <span style="display:block;padding:10px 8px;border:1.5px solid #e5e5e5;border-radius:8px;font-size:13px;font-weight:600;text-align:center;">${escapeHtml(c.currency)} ${p.toLocaleString()}</span></label>`,
      )
      .join("\n    ")}
  </div>
  <button type="submit" style="background:#6c5ce7;color:#fff;border:none;border-radius:10px;padding:12px 16px;font-size:14px;font-weight:600;cursor:pointer;">${escapeHtml(c.buttonLabel)}</button>
</form>`;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]!));
}
