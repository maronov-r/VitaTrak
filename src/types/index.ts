export interface Vitamin {
  id: string;
  name: string;
  unit: string;
  dailyGoal: number;
  color: string;
  emoji: string;
}

export interface VitaminEntry {
  id: string;
  vitaminId: string;
  amount: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  note?: string;
}

export interface DaySummary {
  date: string;
  entries: VitaminEntry[];
  totals: Record<string, number>;
}

export const DEFAULT_VITAMINS: Vitamin[] = [
  { id: 'vit-d', name: 'Vitamin D', unit: 'IU', dailyGoal: 1000, color: '#F6B93B', emoji: '☀️' },
  { id: 'vit-c', name: 'Vitamin C', unit: 'mg', dailyGoal: 90, color: '#E55039', emoji: '🍊' },
  { id: 'vit-b12', name: 'Vitamin B12', unit: 'mcg', dailyGoal: 2.4, color: '#4A69BD', emoji: '💙' },
  { id: 'iron', name: 'Iron', unit: 'mg', dailyGoal: 18, color: '#6D214F', emoji: '🔴' },
  { id: 'calcium', name: 'Calcium', unit: 'mg', dailyGoal: 1000, color: '#FAFAFA', emoji: '🦴' },
  { id: 'zinc', name: 'Zinc', unit: 'mg', dailyGoal: 11, color: '#78E08F', emoji: '🌿' },
  { id: 'magnesium', name: 'Magnesium', unit: 'mg', dailyGoal: 400, color: '#82589F', emoji: '💜' },
  { id: 'omega3', name: 'Omega-3', unit: 'mg', dailyGoal: 1100, color: '#3DC1D3', emoji: '🐟' },
];
