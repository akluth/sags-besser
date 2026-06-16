import type { Mode, ModeId } from '../types';

type ModeSelectorProps = {
  modes: Mode[];
  activeMode: ModeId;
  onChange: (mode: ModeId) => void;
};

export function ModeSelector({ modes, activeMode, onChange }: ModeSelectorProps) {
  return (
    <section className="mode-panel" aria-label="Modus-Auswahl">
      {modes.map((mode) => (
        <button
          className={`mode-chip ${activeMode === mode.id ? 'is-active' : ''}`}
          key={mode.id}
          onClick={() => onChange(mode.id)}
          type="button"
        >
          <span>{mode.label}</span>
          <small>{mode.hint}</small>
        </button>
      ))}
    </section>
  );
}
