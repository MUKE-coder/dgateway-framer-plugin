// Shared types across screens + generators.

export type ComponentKey =
  | "pay-button"
  | "donation-form"
  | "product-card"
  | "subscribe-button"
  | "payment-link";

export interface Settings {
  // Base URL of the DGateway hosted dashboard / checkout pages.
  // Defaults to the production deployment.
  hostedBaseUrl: string;
  // Default app slug used when a component config doesn't specify one.
  defaultAppSlug: string;
}

export const DEFAULT_SETTINGS: Settings = {
  hostedBaseUrl: "https://dgatewayadmin.desispay.com",
  defaultAppSlug: "",
};

// Per-component configuration shapes used by the generators to emit
// either a Framer code-component snippet or an HTML embed snippet.
export interface PayButtonConfig {
  paymentLinkSlug: string;
  appSlug: string;
  label: string;
  successUrl: string;
}

export interface DonationFormConfig {
  paymentLinkSlug: string;
  appSlug: string;
  title: string;
  presets: number[]; // preset chip amounts in major units (e.g. UGX)
  currency: string;
  allowCustom: boolean;
  buttonLabel: string;
}

export interface ProductCardConfig {
  productSlug: string;
  appSlug: string;
  imageUrl: string;
  name: string;
  price: number;
  currency: string;
  buttonLabel: string;
}

export interface SubscribeButtonConfig {
  planId: string;
  appSlug: string;
  label: string;
}

export interface PaymentLinkConfig {
  fullUrl: string;
  label: string;
  description: string;
}

export type ComponentConfig =
  | { kind: "pay-button"; config: PayButtonConfig }
  | { kind: "donation-form"; config: DonationFormConfig }
  | { kind: "product-card"; config: ProductCardConfig }
  | { kind: "subscribe-button"; config: SubscribeButtonConfig }
  | { kind: "payment-link"; config: PaymentLinkConfig };
