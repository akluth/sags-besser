import type { ModeId } from '../types';

const normalize = (text: string) =>
  text
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[.?!]+$/g, '');

const sentence = (text: string) => {
  const cleaned = normalize(text);
  return cleaned ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1) : '';
};

const removeHeat = (text: string) =>
  sentence(text)
    .replace(/\bey\b/gi, 'hey')
    .replace(/\bscheiße\b/gi, 'schwierig')
    .replace(/\bimmer\b/gi, 'gerade')
    .replace(/\bnie\b/gi, 'selten')
    .replace(/\bkein bock\b/gi, 'aktuell nicht die Kapazität');

export function transformText(input: string, mode: ModeId): string {
  const clean = sentence(input);
  const softened = removeHeat(input);

  const transformations: Record<ModeId, string> = {
    whatsapp: `Hey, ich merke, dass mich das gerade beschäftigt. Mir wäre wichtig, dass wir kurz Klarheit reinbringen: ${softened}.`,
    linkedin: `Ich habe zuletzt intensiv über folgendes Thema nachgedacht: ${clean}. Besonders spannend finde ich, wie viel Potenzial darin steckt, wenn man Klarheit, Haltung und Umsetzung zusammenbringt.`,
    application: `Gerne möchte ich meine Motivation professionell einordnen: ${clean}. Ich bringe eine strukturierte Arbeitsweise, Verantwortungsbewusstsein und echtes Interesse daran mit, mich in diesem Umfeld wirksam einzubringen.`,
    rejection: `Vielen Dank für die Möglichkeit und das entgegengebrachte Vertrauen. Nach sorgfältiger Abwägung muss ich diesmal leider absagen. ${clean}. Ich hoffe sehr auf Ihr Verständnis und wünsche weiterhin viel Erfolg.`,
    email: `Hallo zusammen,\n\nich möchte den Punkt kurz und klar zusammenfassen: ${clean}.\n\nMir ist wichtig, dass wir dazu eine nachvollziehbare Entscheidung treffen und die nächsten Schritte sauber festhalten.\n\nViele Grüße`,
    malle: `Strophe eins, die Lage knallt,\n${clean}, der Alltag wird kalt.\nDoch wir drehen auf, der Bass geht rein,\nheute darf das alles leichter sein.\n\nRefrain:\nSag's besser, heb das Glas,\nweniger Stress und mehr Kontrast!`,
    cheeky: `Ich sag's mal mit Charme und Sicherheitsabstand: ${softened}. Das kann man so machen, eleganter wäre aber wirklich eine kurze Klärung.`,
    emotional: `Ich spüre, dass hinter diesem Gedanken mehr steckt als nur ein Satz: ${clean}. Vielleicht ist es genau dieser kleine Wunsch nach Nähe, Klarheit und einem Moment, in dem man sich nicht erklären muss.`,
  };

  return transformations[mode];
}
