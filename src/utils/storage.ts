import type { Vitamin, VitaminEntry } from '../types';
import { DEFAULT_VITAMINS } from '../types';

const VITAMINS_KEY = 'vitatrak_vitamins';
const ENTRIES_KEY = 'vitatrak_entries';

export function getVitamins(): Vitamin[] {
  const stored = localStorage.getItem(VITAMINS_KEY);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(VITAMINS_KEY, JSON.stringify(DEFAULT_VITAMINS));
  return DEFAULT_VITAMINS;
}

export function saveVitamins(vitamins: Vitamin[]): void {
  localStorage.setItem(VITAMINS_KEY, JSON.stringify(vitamins));
}

export function addVitamin(vitamin: Vitamin): void {
  const vitamins = getVitamins();
  vitamins.push(vitamin);
  saveVitamins(vitamins);
}

export function getEntries(): VitaminEntry[] {
  const stored = localStorage.getItem(ENTRIES_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveEntries(entries: VitaminEntry[]): void {
  localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
}

export function addEntry(entry: VitaminEntry): void {
  const entries = getEntries();
  entries.push(entry);
  saveEntries(entries);
}

export function deleteEntry(id: string): void {
  const entries = getEntries().filter(e => e.id !== id);
  saveEntries(entries);
}

export function getEntriesForDate(date: string): VitaminEntry[] {
  return getEntries().filter(e => e.date === date);
}

export function getTotalsForDate(date: string): Record<string, number> {
  const entries = getEntriesForDate(date);
  const totals: Record<string, number> = {};
  for (const entry of entries) {
    totals[entry.vitaminId] = (totals[entry.vitaminId] || 0) + entry.amount;
  }
  return totals;
}

export function getDateStr(date: Date = new Date()): string {
  return date.toISOString().split('T')[0];
}

export function getTimeStr(): string {
  return new Date().toTimeString().slice(0, 5);
}
