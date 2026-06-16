import { RotateCcw } from 'lucide-react';
import type { HistoryItem } from '../types';

type HistoryListProps = {
  items: HistoryItem[];
  onRestore: (item: HistoryItem) => void;
  onClear: () => void;
};

export function HistoryList({ items, onRestore, onClear }: HistoryListProps) {
  return (
    <section className="history" aria-label="Verlauf">
      <div className="history-heading">
        <div>
          <p>Letzte 10 Texte</p>
          <h2>Dein Formulierungs-Fundus</h2>
        </div>
        {items.length > 0 && (
          <button className="ghost-button" onClick={onClear} type="button">
            Verlauf leeren
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="empty-history">
          Noch keine sprachlichen Rettungsaktionen. Der erste Text wartet schon.
        </div>
      ) : (
        <div className="history-grid">
          {items.map((item) => (
            <button
              className="history-card"
              key={item.id}
              onClick={() => onRestore(item)}
              type="button"
            >
              <span>{item.mode}</span>
              <strong>{item.output}</strong>
              <small>
                <RotateCcw size={14} aria-hidden="true" /> wieder laden
              </small>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
