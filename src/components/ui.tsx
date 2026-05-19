import * as React from "react";

// Shared primitives. Keep these tiny and Framer-native looking so the
// plugin panel feels like part of Framer rather than a third-party widget.

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ variant = "primary", className = "", children, ...rest }: ButtonProps) {
  const base =
    "h-8 rounded-md px-3 text-[12px] font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1.5";
  const v =
    variant === "primary"
      ? "bg-accent text-white hover:bg-accent-hover"
      : variant === "secondary"
      ? "bg-bg-secondary text-text-primary hover:bg-bg-tertiary border border-divider"
      : "text-text-secondary hover:text-text-primary hover:bg-bg-secondary";
  return (
    <button className={`${base} ${v} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function Input({ className = "", ...rest }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`h-8 w-full rounded-md border border-divider bg-bg px-2.5 text-[12px] text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-1 focus:ring-accent ${className}`}
      {...rest}
    />
  );
}

export function Textarea({ className = "", ...rest }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={`min-h-[80px] w-full rounded-md border border-divider bg-bg px-2.5 py-2 text-[12px] font-mono text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-1 focus:ring-accent ${className}`}
      {...rest}
    />
  );
}

export function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-[11px] font-medium text-text-secondary mb-1">{children}</label>;
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <Label>{label}</Label>
      {children}
      {hint && <p className="mt-1 text-[10px] text-text-tertiary leading-tight">{hint}</p>}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-lg border border-divider bg-bg p-3 ${className}`}>{children}</div>;
}

export function Tabs({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex rounded-md bg-bg-secondary p-0.5">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`flex-1 h-7 rounded text-[11px] font-medium transition-colors ${
            active === t.id
              ? "bg-bg text-text-primary shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
              : "text-text-secondary hover:text-text-primary"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function CodeBlock({ value }: { value: string }) {
  return (
    <pre className="max-h-[280px] overflow-auto rounded-md border border-divider bg-bg-secondary p-2.5 text-[10.5px] font-mono leading-snug text-text-primary whitespace-pre">
      {value}
    </pre>
  );
}

export function PageHeader({
  title,
  onBack,
  right,
}: {
  title: string;
  onBack?: () => void;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between border-b border-divider px-3 h-10 shrink-0">
      <div className="flex items-center gap-2">
        {onBack && (
          <button
            onClick={onBack}
            className="text-text-secondary hover:text-text-primary text-[14px] -ml-1 px-1"
            aria-label="Back"
          >
            ←
          </button>
        )}
        <span className="text-[12px] font-semibold text-text-primary">{title}</span>
      </div>
      <div>{right}</div>
    </div>
  );
}
