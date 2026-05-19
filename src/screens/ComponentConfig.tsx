import * as React from "react";
import type {
  ComponentKey,
  DonationFormConfig,
  PayButtonConfig,
  PaymentLinkConfig,
  ProductCardConfig,
  Settings,
  SubscribeButtonConfig,
} from "../types";
import { Button, CodeBlock, Field, Input, PageHeader, Tabs } from "../components/ui";
import { copyToClipboard } from "../lib/clipboard";
import {
  generatePayButtonHTML,
  generatePayButtonTSX,
} from "../generators/pay-button";
import {
  generateDonationFormHTML,
  generateDonationFormTSX,
} from "../generators/donation-form";
import {
  generateProductCardHTML,
  generateProductCardTSX,
} from "../generators/product-card";
import {
  generateSubscribeButtonHTML,
  generateSubscribeButtonTSX,
} from "../generators/subscribe-button";
import {
  generatePaymentLinkHTML,
  generatePaymentLinkTSX,
} from "../generators/payment-link";

const TITLES: Record<ComponentKey, string> = {
  "pay-button": "Pay Button",
  "donation-form": "Donation Form",
  "product-card": "Product Card",
  "subscribe-button": "Subscribe Button",
  "payment-link": "Payment Link",
};

export function ComponentConfigScreen({
  kind,
  settings,
  onBack,
}: {
  kind: ComponentKey;
  settings: Settings;
  onBack: () => void;
}) {
  const [format, setFormat] = React.useState<"tsx" | "html">("tsx");
  const [copied, setCopied] = React.useState(false);

  return (
    <div className="flex h-full flex-col">
      <PageHeader title={TITLES[kind]} onBack={onBack} />
      <div className="flex-1 overflow-auto px-3 py-3 flex flex-col gap-3">
        {kind === "pay-button" && (
          <PayButtonForm settings={settings} format={format} setFormat={setFormat} copied={copied} setCopied={setCopied} />
        )}
        {kind === "donation-form" && (
          <DonationFormForm settings={settings} format={format} setFormat={setFormat} copied={copied} setCopied={setCopied} />
        )}
        {kind === "product-card" && (
          <ProductCardForm settings={settings} format={format} setFormat={setFormat} copied={copied} setCopied={setCopied} />
        )}
        {kind === "subscribe-button" && (
          <SubscribeButtonForm settings={settings} format={format} setFormat={setFormat} copied={copied} setCopied={setCopied} />
        )}
        {kind === "payment-link" && (
          <PaymentLinkForm settings={settings} format={format} setFormat={setFormat} copied={copied} setCopied={setCopied} />
        )}
      </div>
    </div>
  );
}

// ─── Shared output footer ────────────────────────────────────────────────────

function OutputPanel({
  tsx,
  html,
  format,
  setFormat,
  copied,
  setCopied,
}: {
  tsx: string;
  html: string;
  format: "tsx" | "html";
  setFormat: (f: "tsx" | "html") => void;
  copied: boolean;
  setCopied: (b: boolean) => void;
}) {
  const value = format === "tsx" ? tsx : html;

  const onCopy = async () => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <Tabs
        tabs={[
          { id: "tsx", label: "Framer Code Component" },
          { id: "html", label: "HTML Embed" },
        ]}
        active={format}
        onChange={(id) => setFormat(id as "tsx" | "html")}
      />
      <div className="rounded-md border border-divider bg-bg-secondary p-2.5 text-[10.5px] text-text-secondary leading-snug">
        {format === "tsx" ? (
          <p>
            <span className="font-semibold text-text-primary">Code component path:</span> in
            Framer Studio, open <strong>Assets → Code → New File</strong>, name it like the
            component on line 1, then paste the snippet. The component appears in the
            Assets panel — drag it onto your canvas.
          </p>
        ) : (
          <p>
            <span className="font-semibold text-text-primary">Embed path:</span> drag
            Framer&apos;s built-in <strong>Embed</strong> component onto your canvas, then
            paste this HTML into its <em>HTML</em> field.
          </p>
        )}
      </div>
      <CodeBlock value={value} />
      <Button onClick={onCopy} className="w-full">{copied ? "Copied ✓" : "Copy snippet"}</Button>
    </div>
  );
}

// ─── Per-component forms ─────────────────────────────────────────────────────

function PayButtonForm({
  settings, format, setFormat, copied, setCopied,
}: { settings: Settings; format: "tsx" | "html"; setFormat: (f: "tsx" | "html") => void; copied: boolean; setCopied: (b: boolean) => void }) {
  const [c, setC] = React.useState<PayButtonConfig>({
    paymentLinkSlug: "",
    appSlug: settings.defaultAppSlug,
    label: "Pay Now",
    successUrl: "",
  });
  const tsx = generatePayButtonTSX(settings, c);
  const html = generatePayButtonHTML(settings, c);
  return (
    <>
      <Field label="Payment Link Slug" hint="Create a payment link in DGateway → Payment Links and copy the slug.">
        <Input value={c.paymentLinkSlug} placeholder="my-product" onChange={(e) => setC({ ...c, paymentLinkSlug: e.target.value })} />
      </Field>
      <Field label="App Slug (optional)" hint="Defaults to the slug from Settings.">
        <Input value={c.appSlug} placeholder={settings.defaultAppSlug || "your-app"} onChange={(e) => setC({ ...c, appSlug: e.target.value })} />
      </Field>
      <Field label="Button Label">
        <Input value={c.label} onChange={(e) => setC({ ...c, label: e.target.value })} />
      </Field>
      <Field label="Success URL (optional)" hint="Redirect after payment completes.">
        <Input value={c.successUrl} placeholder="https://your.site/thanks" onChange={(e) => setC({ ...c, successUrl: e.target.value })} />
      </Field>
      <OutputPanel tsx={tsx} html={html} format={format} setFormat={setFormat} copied={copied} setCopied={setCopied} />
    </>
  );
}

function DonationFormForm({
  settings, format, setFormat, copied, setCopied,
}: { settings: Settings; format: "tsx" | "html"; setFormat: (f: "tsx" | "html") => void; copied: boolean; setCopied: (b: boolean) => void }) {
  const [c, setC] = React.useState<DonationFormConfig>({
    paymentLinkSlug: "",
    appSlug: settings.defaultAppSlug,
    title: "Make a Donation",
    presets: [5000, 10000, 25000, 50000],
    currency: "UGX",
    allowCustom: true,
    buttonLabel: "Donate",
  });
  const [presetsRaw, setPresetsRaw] = React.useState(c.presets.join(", "));
  const setPresets = (raw: string) => {
    setPresetsRaw(raw);
    const arr = raw.split(",").map((s) => Number(s.trim())).filter((n) => !isNaN(n) && n > 0);
    setC({ ...c, presets: arr });
  };
  const tsx = generateDonationFormTSX(settings, c);
  const html = generateDonationFormHTML(settings, c);
  return (
    <>
      <Field label="Payment Link Slug" hint="Use a flexible-amount payment link.">
        <Input value={c.paymentLinkSlug} placeholder="donate" onChange={(e) => setC({ ...c, paymentLinkSlug: e.target.value })} />
      </Field>
      <Field label="Title">
        <Input value={c.title} onChange={(e) => setC({ ...c, title: e.target.value })} />
      </Field>
      <Field label="Preset Amounts" hint="Comma-separated. Currency is set below.">
        <Input value={presetsRaw} onChange={(e) => setPresets(e.target.value)} />
      </Field>
      <Field label="Currency">
        <Input value={c.currency} onChange={(e) => setC({ ...c, currency: e.target.value.toUpperCase() })} />
      </Field>
      <label className="flex items-center gap-2 text-[11px] text-text-primary cursor-pointer">
        <input type="checkbox" checked={c.allowCustom} onChange={(e) => setC({ ...c, allowCustom: e.target.checked })} />
        Allow custom amount
      </label>
      <Field label="Button Label">
        <Input value={c.buttonLabel} onChange={(e) => setC({ ...c, buttonLabel: e.target.value })} />
      </Field>
      <OutputPanel tsx={tsx} html={html} format={format} setFormat={setFormat} copied={copied} setCopied={setCopied} />
    </>
  );
}

function ProductCardForm({
  settings, format, setFormat, copied, setCopied,
}: { settings: Settings; format: "tsx" | "html"; setFormat: (f: "tsx" | "html") => void; copied: boolean; setCopied: (b: boolean) => void }) {
  const [c, setC] = React.useState<ProductCardConfig>({
    productSlug: "",
    appSlug: settings.defaultAppSlug,
    imageUrl: "",
    name: "Product name",
    price: 25000,
    currency: "UGX",
    buttonLabel: "Buy Now",
  });
  const tsx = generateProductCardTSX(settings, c);
  const html = generateProductCardHTML(settings, c);
  return (
    <>
      <Field label="Product Slug" hint="From DGateway → Products → your product's slug.">
        <Input value={c.productSlug} placeholder="my-product" onChange={(e) => setC({ ...c, productSlug: e.target.value })} />
      </Field>
      <Field label="Product Name">
        <Input value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} />
      </Field>
      <Field label="Image URL">
        <Input value={c.imageUrl} placeholder="https://…/cover.jpg" onChange={(e) => setC({ ...c, imageUrl: e.target.value })} />
      </Field>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Price">
          <Input type="number" value={c.price} onChange={(e) => setC({ ...c, price: Number(e.target.value) || 0 })} />
        </Field>
        <Field label="Currency">
          <Input value={c.currency} onChange={(e) => setC({ ...c, currency: e.target.value.toUpperCase() })} />
        </Field>
      </div>
      <Field label="Button Label">
        <Input value={c.buttonLabel} onChange={(e) => setC({ ...c, buttonLabel: e.target.value })} />
      </Field>
      <OutputPanel tsx={tsx} html={html} format={format} setFormat={setFormat} copied={copied} setCopied={setCopied} />
    </>
  );
}

function SubscribeButtonForm({
  settings, format, setFormat, copied, setCopied,
}: { settings: Settings; format: "tsx" | "html"; setFormat: (f: "tsx" | "html") => void; copied: boolean; setCopied: (b: boolean) => void }) {
  const [c, setC] = React.useState<SubscribeButtonConfig>({
    planId: "",
    appSlug: settings.defaultAppSlug,
    label: "Subscribe",
  });
  const tsx = generateSubscribeButtonTSX(settings, c);
  const html = generateSubscribeButtonHTML(settings, c);
  return (
    <>
      <Field label="Plan ID" hint="From DGateway → Subscriptions → Plans.">
        <Input value={c.planId} placeholder="pln_..." onChange={(e) => setC({ ...c, planId: e.target.value })} />
      </Field>
      <Field label="Button Label">
        <Input value={c.label} onChange={(e) => setC({ ...c, label: e.target.value })} />
      </Field>
      <OutputPanel tsx={tsx} html={html} format={format} setFormat={setFormat} copied={copied} setCopied={setCopied} />
    </>
  );
}

function PaymentLinkForm({
  settings, format, setFormat, copied, setCopied,
}: { settings: Settings; format: "tsx" | "html"; setFormat: (f: "tsx" | "html") => void; copied: boolean; setCopied: (b: boolean) => void }) {
  const [c, setC] = React.useState<PaymentLinkConfig>({
    fullUrl: "",
    label: "Pay now",
    description: "",
  });
  const tsx = generatePaymentLinkTSX(settings, c);
  const html = generatePaymentLinkHTML(settings, c);
  return (
    <>
      <Field label="Full Payment Link URL" hint="The complete link from DGateway → Payment Links.">
        <Input value={c.fullUrl} placeholder="https://dgatewayadmin.desispay.com/store/…" onChange={(e) => setC({ ...c, fullUrl: e.target.value })} />
      </Field>
      <Field label="Label">
        <Input value={c.label} onChange={(e) => setC({ ...c, label: e.target.value })} />
      </Field>
      <Field label="Description (optional)">
        <Input value={c.description} onChange={(e) => setC({ ...c, description: e.target.value })} />
      </Field>
      <OutputPanel tsx={tsx} html={html} format={format} setFormat={setFormat} copied={copied} setCopied={setCopied} />
    </>
  );
}
