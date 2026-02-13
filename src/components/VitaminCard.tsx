import type { Vitamin } from '../types';
import ProgressRing from './ProgressRing';

interface VitaminCardProps {
  vitamin: Vitamin;
  current: number;
  onQuickAdd?: () => void;
}

export default function VitaminCard({ vitamin, current, onQuickAdd }: VitaminCardProps) {
  const progress = current / vitamin.dailyGoal;
  const pct = Math.round(progress * 100);
  const isComplete = pct >= 100;

  return (
    <div className={`vitamin-card ${isComplete ? 'complete' : ''}`}>
      <div className="vitamin-card-left">
        <ProgressRing progress={progress} size={56} strokeWidth={5} color={vitamin.color}>
          <span className="vitamin-emoji">{vitamin.emoji}</span>
        </ProgressRing>
      </div>
      <div className="vitamin-card-center">
        <h3 className="vitamin-name">{vitamin.name}</h3>
        <p className="vitamin-progress-text">
          {current} / {vitamin.dailyGoal} {vitamin.unit}
        </p>
        <div className="vitamin-bar">
          <div
            className="vitamin-bar-fill"
            style={{ width: `${Math.min(pct, 100)}%`, backgroundColor: vitamin.color }}
          />
        </div>
      </div>
      <div className="vitamin-card-right">
        {onQuickAdd && (
          <button className="quick-add-btn" onClick={onQuickAdd} title="Quick add">
            +
          </button>
        )}
        <span className={`pct-badge ${isComplete ? 'done' : ''}`}>{pct}%</span>
      </div>
    </div>
  );
}
