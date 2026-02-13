import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import type { Vitamin } from '../types';
import { getVitamins, getTotalsForDate, getDateStr, addEntry, getTimeStr } from '../utils/storage';
import VitaminCard from '../components/VitaminCard';
import ProgressRing from '../components/ProgressRing';

export default function Dashboard() {
  const [vitamins, setVitamins] = useState<Vitamin[]>([]);
  const [totals, setTotals] = useState<Record<string, number>>({});
  const today = getDateStr();
  const navigate = useNavigate();

  const refresh = useCallback(() => {
    setVitamins(getVitamins());
    setTotals(getTotalsForDate(today));
  }, [today]);

  useEffect(() => { refresh(); }, [refresh]);

  const overallProgress = vitamins.length > 0
    ? vitamins.reduce((sum, v) => sum + Math.min((totals[v.id] || 0) / v.dailyGoal, 1), 0) / vitamins.length
    : 0;

  const completedCount = vitamins.filter(v => (totals[v.id] || 0) >= v.dailyGoal).length;

  const handleQuickAdd = (vitamin: Vitamin) => {
    const quickAmount = vitamin.dailyGoal * 0.25;
    addEntry({
      id: crypto.randomUUID(),
      vitaminId: vitamin.id,
      amount: Math.round(quickAmount * 100) / 100,
      date: today,
      time: getTimeStr(),
    });
    refresh();
  };

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="page dashboard">
      <div className="dashboard-hero">
        <div className="hero-text">
          <h1>{greeting()}</h1>
          <p className="subtitle">
            {completedCount === vitamins.length && vitamins.length > 0
              ? 'All goals met today!'
              : `${completedCount} of ${vitamins.length} goals met`}
          </p>
        </div>
        <ProgressRing progress={overallProgress} size={90} strokeWidth={7} color="#7C5CFC">
          <span className="overall-pct">{Math.round(overallProgress * 100)}%</span>
        </ProgressRing>
      </div>

      {completedCount === vitamins.length && vitamins.length > 0 && (
        <div className="celebration-banner">
          <Sparkles size={18} />
          <span>Amazing! You've hit all your targets today.</span>
        </div>
      )}

      <section className="vitamin-list">
        <div className="section-header">
          <h2>Today's Vitamins</h2>
          <button className="text-btn" onClick={() => navigate('/add')}>+ Log</button>
        </div>
        {vitamins.map(v => (
          <VitaminCard
            key={v.id}
            vitamin={v}
            current={totals[v.id] || 0}
            onQuickAdd={() => handleQuickAdd(v)}
          />
        ))}
      </section>
    </div>
  );
}
