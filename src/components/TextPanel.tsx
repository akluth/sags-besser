import type { ReactNode } from 'react';

type TextPanelProps = {
  label: string;
  kicker: string;
  value: string;
  placeholder?: string;
  readOnly?: boolean;
  children?: ReactNode;
  onChange?: (value: string) => void;
};

export function TextPanel({
  label,
  kicker,
  value,
  placeholder,
  readOnly,
  children,
  onChange,
}: TextPanelProps) {
  return (
    <section className="text-panel">
      <div className="panel-heading">
        <div>
          <p>{kicker}</p>
          <h2>{label}</h2>
        </div>
        {children}
      </div>
      <textarea
        aria-label={label}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
        value={value}
      />
    </section>
  );
}
