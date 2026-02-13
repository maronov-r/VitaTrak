import { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';
import type { Vitamin, VitaminEntry } from '../types';
import { getVitamins, getEntries, deleteEntry, getDateStr } from '../utils/storage';

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

export default function History() {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(getDateStr());
  const [vitamins, setVitamins] = useState<Vitamin[]>([]);
  const [allEntries, setAllEntries] = useState<VitaminEntry[]>([]);

  const refresh = () => {
    setVitamins(getVitamins());
    setAllEntries(getEntries());
  };

  useEffect(() => { refresh(); }, []);

  const vitaminMap = useMemo(() => {
    const m = new Map<string, Vitamin>();
    for (const v of vitamins) m.set(v.id, v);
    return m;
  }, [vitamins]);

  const entriesByDate = useMemo(() => {
    const m = new Map<string, VitaminEntry[]>();
    for (const e of allEntries) {
      if (!m.has(e.date)) m.set(e.date, []);
      m.get(e.date)!.push(e);
    }
    return m;
  }, [allEntries]);

  const dayEntries = entriesByDate.get(selectedDate) || [];

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfWeek(viewYear, viewMonth);
  const monthName = new Date(viewYear, viewMonth).toLocaleString('default', { month: 'long' });

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const handleDelete = (id: string) => {
    deleteEntry(id);
    refresh();
  };

  const calDays: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) calDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calDays.push(d);

  return (
    <div className="page history">
      <h1>History</h1>
      <p className="subtitle">Review past intake</p>

      <div className="calendar">
        <div className="cal-header">
          <button className="icon-btn" onClick={prevMonth}><ChevronLeft size={20} /></button>
          <span className="cal-title">{monthName} {viewYear}</span>
          <button className="icon-btn" onClick={nextMonth}><ChevronRight size={20} /></button>
        </div>

        <div className="cal-weekdays">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
            <div key={d} className="cal-weekday">{d}</div>
          ))}
        </div>

        <div className="cal-grid">
          {calDays.map((day, i) => {
            if (day === null) return <div key={`e-${i}`} className="cal-day empty" />;
            const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const hasEntries = entriesByDate.has(dateStr);
            const isSelected = dateStr === selectedDate;
            const isToday = dateStr === getDateStr();
            return (
              <button
                key={dateStr}
                className={`cal-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''} ${hasEntries ? 'has-data' : ''}`}
                onClick={() => setSelectedDate(dateStr)}
              >
                {day}
                {hasEntries && <span className="cal-dot" />}
              </button>
            );
          })}
        </div>
      </div>

      <section className="day-detail">
        <h2>
          {new Date(selectedDate + 'T12:00:00').toLocaleDateString('default', {
            weekday: 'long', month: 'short', day: 'numeric',
          })}
        </h2>

        {dayEntries.length === 0 ? (
          <p className="empty-state">No entries for this day.</p>
        ) : (
          <div className="entry-list">
            {dayEntries
              .sort((a, b) => a.time.localeCompare(b.time))
              .map(entry => {
                const vit = vitaminMap.get(entry.vitaminId);
                return (
                  <div key={entry.id} className="entry-row">
                    <span className="entry-emoji">{vit?.emoji || '?'}</span>
                    <div className="entry-info">
                      <strong>{vit?.name || 'Unknown'}</strong>
                      <span>{entry.amount} {vit?.unit} at {entry.time}</span>
                      {entry.note && <span className="entry-note">{entry.note}</span>}
                    </div>
                    <button className="icon-btn danger" onClick={() => handleDelete(entry.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                );
              })}
          </div>
        )}
      </section>
    </div>
  );
}
