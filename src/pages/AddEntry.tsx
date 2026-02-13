import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import type { Vitamin } from '../types';
import { getVitamins, addEntry, getDateStr, getTimeStr } from '../utils/storage';

export default function AddEntry() {
  const [vitamins, setVitamins] = useState<Vitamin[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(getDateStr());
  const [time, setTime] = useState(getTimeStr());
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const v = getVitamins();
    setVitamins(v);
    if (v.length > 0) setSelectedId(v[0].id);
  }, []);

  const selected = vitamins.find(v => v.id === selectedId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId || !amount) return;

    addEntry({
      id: crypto.randomUUID(),
      vitaminId: selectedId,
      amount: parseFloat(amount),
      date,
      time,
      note: note || undefined,
    });

    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setAmount('');
      setNote('');
    }, 1500);
  };

  const presets = selected
    ? [0.25, 0.5, 1].map(m => Math.round(selected.dailyGoal * m * 100) / 100)
    : [];

  return (
    <div className="page add-entry">
      <h1>Log Vitamin</h1>
      <p className="subtitle">Record what you've taken</p>

      <form onSubmit={handleSubmit} className="entry-form">
        <div className="vitamin-selector">
          {vitamins.map(v => (
            <button
              key={v.id}
              type="button"
              className={`vitamin-chip ${selectedId === v.id ? 'selected' : ''}`}
              style={selectedId === v.id ? { borderColor: v.color, background: v.color + '18' } : {}}
              onClick={() => setSelectedId(v.id)}
            >
              <span>{v.emoji}</span>
              <span>{v.name}</span>
            </button>
          ))}
        </div>

        <div className="form-group">
          <label>Amount {selected ? `(${selected.unit})` : ''}</label>
          <input
            type="number"
            step="any"
            min="0"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder={selected ? `Daily goal: ${selected.dailyGoal} ${selected.unit}` : ''}
            required
          />
          {presets.length > 0 && (
            <div className="presets">
              {presets.map(p => (
                <button
                  key={p}
                  type="button"
                  className="preset-btn"
                  onClick={() => setAmount(String(p))}
                >
                  {p} {selected?.unit}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Time</label>
            <input type="time" value={time} onChange={e => setTime(e.target.value)} />
          </div>
        </div>

        <div className="form-group">
          <label>Note (optional)</label>
          <input
            type="text"
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="e.g., with breakfast"
          />
        </div>

        <button type="submit" className={`submit-btn ${saved ? 'saved' : ''}`}>
          {saved ? <><Check size={18} /> Saved!</> : 'Log Vitamin'}
        </button>

        <button type="button" className="text-btn center" onClick={() => navigate('/')}>
          Back to Dashboard
        </button>
      </form>
    </div>
  );
}
