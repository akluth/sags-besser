export type ModeId =
  | 'whatsapp'
  | 'linkedin'
  | 'application'
  | 'rejection'
  | 'email'
  | 'malle'
  | 'cheeky'
  | 'emotional';

export type Mode = {
  id: ModeId;
  label: string;
  hint: string;
};

export type HistoryItem = {
  id: string;
  mode: string;
  input: string;
  output: string;
  createdAt: string;
};
