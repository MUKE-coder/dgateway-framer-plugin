import type { ProductCardConfig, Settings } from "../types";

function buildHostedUrl(s: Settings, c: ProductCardConfig): string {
  const base = s.hostedBaseUrl.replace(/\/$/, "");
  const appSlug = c.appSlug || s.defaultAppSlug || "your-app";
  return `${base}/store/${encodeURIComponent(appSlug)}/pay/${encodeURIComponent(c.productSlug)}`;
}

export function generateProductCardTSX(s: Settings, c: ProductCardConfig): string {
  const url = buildHostedUrl(s, c);
  return `// DGatewayProductCard.tsx
// Paste into Framer Studio: Assets → Code → New File.

import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

interface Props {
    image: string
    name: string
    price: number
    currency: string
    productUrl: string
    buttonLabel: string
    accent: string
}

export default function DGatewayProductCard(props: Props) {
    const { image, name, price, currency, productUrl, buttonLabel, accent } = props
    return (
        <div style={{ width: "100%", maxWidth: 320, background: "#fff", border: "1px solid #e5e5e5", borderRadius: 16, overflow: "hidden", fontFamily: "system-ui,sans-serif" }}>
            {image && (
                <div style={{ aspectRatio: "16/9", background: "#f5f5f5" }}>
                    <img src={image} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
            )}
            <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{name}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: accent }}>{currency} {price.toLocaleString()}</div>
                <a
                    href={productUrl}
                    target="_blank"
                    rel="noopener"
                    style={{
                        marginTop: 4,
                        background: accent,
                        color: "#fff",
                        textAlign: "center",
                        textDecoration: "none",
                        padding: "10px 16px",
                        borderRadius: 10,
                        fontSize: 14,
                        fontWeight: 600,
                    }}
                >
                    {buttonLabel}
                </a>
            </div>
        </div>
    )
}

DGatewayProductCard.defaultProps = {
    image: ${JSON.stringify(c.imageUrl)},
    name: ${JSON.stringify(c.name)},
    price: ${c.price},
    currency: ${JSON.stringify(c.currency)},
    productUrl: ${JSON.stringify(url)},
    buttonLabel: ${JSON.stringify(c.buttonLabel)},
    accent: "#6c5ce7",
}

addPropertyControls(DGatewayProductCard, {
    image: { type: ControlType.Image, title: "Image" },
    name: { type: ControlType.String, title: "Name", defaultValue: ${JSON.stringify(c.name)} },
    price: { type: ControlType.Number, title: "Price", defaultValue: ${c.price}, min: 0 },
    currency: { type: ControlType.String, title: "Currency", defaultValue: ${JSON.stringify(c.currency)} },
    productUrl: { type: ControlType.String, title: "Product URL", defaultValue: ${JSON.stringify(url)} },
    buttonLabel: { type: ControlType.String, title: "Button Label", defaultValue: ${JSON.stringify(c.buttonLabel)} },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "#6c5ce7" },
})
`;
}

export function generateProductCardHTML(s: Settings, c: ProductCardConfig): string {
  const url = buildHostedUrl(s, c);
  return `<!-- DGateway Product Card — paste into a Framer Embed component. -->
<div style="width:100%;max-width:320px;background:#fff;border:1px solid #e5e5e5;border-radius:16px;overflow:hidden;font-family:system-ui,sans-serif;">
  ${c.imageUrl ? `<div style="aspect-ratio:16/9;background:#f5f5f5;"><img src="${escapeAttr(c.imageUrl)}" alt="${escapeAttr(c.name)}" style="width:100%;height:100%;object-fit:cover;"/></div>` : ""}
  <div style="padding:16px;display:flex;flex-direction:column;gap:8px;">
    <div style="font-size:15px;font-weight:600;">${escapeHtml(c.name)}</div>
    <div style="font-size:18px;font-weight:700;color:#6c5ce7;">${escapeHtml(c.currency)} ${c.price.toLocaleString()}</div>
    <a href="${url}" target="_blank" rel="noopener" style="margin-top:4px;background:#6c5ce7;color:#fff;text-align:center;text-decoration:none;padding:10px 16px;border-radius:10px;font-size:14px;font-weight:600;">${escapeHtml(c.buttonLabel)}</a>
  </div>
</div>`;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]!));
}
function escapeAttr(s: string): string { return escapeHtml(s); }
