import type { ReactNode } from "react";

const INPUT =
  "w-full rounded-lg border border-border bg-white px-3 py-2 outline-none focus:border-primary";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-dark">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function TextInput({
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  value: string | number | null;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <input
      type={type}
      value={value ?? ""}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={INPUT}
    />
  );
}

export function TextArea({
  value,
  onChange,
  rows = 4,
}: {
  value: string | null;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <textarea
      rows={rows}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      className={INPUT}
    />
  );
}

export function Select({
  value,
  onChange,
  options,
}: {
  value: string | null;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <select value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={INPUT}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

/** Input untuk kolom array (fasilitas, fitur, ruangan) — satu item per baris. */
export function ListInput({
  value,
  onChange,
  rows = 4,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  rows?: number;
}) {
  return (
    <textarea
      rows={rows}
      value={value.join("\n")}
      onChange={(e) =>
        onChange(
          e.target.value
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean)
        )
      }
      className={INPUT}
      placeholder="Satu item per baris"
    />
  );
}

export function SaveBar({
  onSave,
  saving,
  dirty,
  status,
  children,
}: {
  onSave: () => void;
  saving: boolean;
  dirty: boolean;
  status: string | null;
  children?: ReactNode;
}) {
  return (
    <div className="sticky bottom-0 mt-8 flex flex-wrap items-center gap-3 border-t border-border bg-cream/95 py-4 backdrop-blur">
      <button
        type="button"
        onClick={onSave}
        disabled={saving || !dirty}
        className="rounded-lg bg-primary px-6 py-2.5 font-semibold text-white hover:bg-primary-hover disabled:opacity-50"
      >
        {saving ? "Menyimpan..." : dirty ? "Simpan Perubahan" : "Tersimpan"}
      </button>
      {status && <span className="text-sm text-muted">{status}</span>}
      <div className="ml-auto flex gap-3">{children}</div>
    </div>
  );
}
