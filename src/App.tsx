import { Clipboard, Eraser, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { HistoryList } from './components/HistoryList';
import { Logo } from './components/Logo';
import { ModeSelector } from './components/ModeSelector';
import { TextPanel } from './components/TextPanel';
import { modes } from './data/modes';
import { useLocalHistory } from './hooks/useLocalHistory';
import type { HistoryItem, ModeId } from './types';
import { transformText } from './utils/transformText';

export function App() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<ModeId>('whatsapp');
  const [message, setMessage] = useState('');
  const { history, addHistoryItem, clearHistory } = useLocalHistory();

  const activeMode = useMemo(
    () => modes.find((item) => item.id === mode) ?? modes[0],
    [mode],
  );

  const showMessage = (nextMessage: string) => {
    setMessage(nextMessage);
    window.setTimeout(() => setMessage(''), 2600);
  };

  const improveText = () => {
    if (!input.trim()) {
      showMessage('Gib mir erst ein bisschen Chaos, dann mache ich Sprache draus.');
      return;
    }

    const transformed = transformText(input, mode);
    setOutput(transformed);
    addHistoryItem({
      id: crypto.randomUUID(),
      mode: activeMode.label,
      input,
      output: transformed,
      createdAt: new Date().toISOString(),
    });
    showMessage('Entschärft, poliert und frisch serviert.');
  };

  const copyOutput = async () => {
    if (!output.trim()) {
      showMessage('Noch ist da nichts zum Kopieren. Erst verbessern, dann angeben.');
      return;
    }

    await navigator.clipboard.writeText(output);
    showMessage('Kopiert. Jetzt nur noch mutig einfügen.');
  };

  const reset = () => {
    setInput('');
    setOutput('');
    showMessage('Alles sauber. Neue Runde, neues Glück.');
  };

  const restoreHistory = (item: HistoryItem) => {
    setInput(item.input);
    setOutput(item.output);
    const restoredMode = modes.find((candidate) => candidate.label === item.mode);
    if (restoredMode) {
      setMode(restoredMode.id);
    }
    showMessage('Aus dem Verlauf zurück auf die Werkbank gelegt.');
  };

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <Logo />
          <p className="eyebrow">Browser-MVP ohne Server, ohne Zauberei</p>
          <h1>Sag's besser</h1>
          <p className="claim">Deine Gedanken. Nur weniger Katastrophe.</p>
        </div>
        <div className="hero-badge" aria-label="Aktueller Modus">
          <Sparkles size={18} aria-hidden="true" />
          <span>{activeMode.label}</span>
        </div>
      </section>

      <ModeSelector modes={modes} activeMode={mode} onChange={setMode} />

      <section className="workspace">
        <TextPanel
          kicker="Rohmaterial"
          label="Was eigentlich raus wollte"
          onChange={setInput}
          placeholder="Zum Beispiel: Ey, ich find das scheiße, dass du dich nicht meldest"
          value={input}
        />

        <TextPanel
          kicker="Bessere Version"
          label="So klingt es brauchbar"
          readOnly
          value={output}
          placeholder="Hier landet gleich die Version, die weniger nach innerem Feueralarm klingt."
        >
          <button
            className="icon-button"
            onClick={copyOutput}
            title="Ausgabe kopieren"
            type="button"
          >
            <Clipboard size={18} aria-hidden="true" />
          </button>
        </TextPanel>
      </section>

      <section className="action-row" aria-label="Aktionen">
        <button className="primary-button" onClick={improveText} type="button">
          <Sparkles size={18} aria-hidden="true" />
          Verbessern
        </button>
        <button className="secondary-button" onClick={copyOutput} type="button">
          <Clipboard size={18} aria-hidden="true" />
          Kopieren
        </button>
        <button className="secondary-button" onClick={reset} type="button">
          <Eraser size={18} aria-hidden="true" />
          Zurücksetzen
        </button>
        {message && <p className="status-message">{message}</p>}
      </section>

      <HistoryList items={history} onRestore={restoreHistory} onClear={clearHistory} />
    </main>
  );
}
