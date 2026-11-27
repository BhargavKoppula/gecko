import React, { useEffect } from 'react';
import { RotateCcw, Home, Flame, BookOpen } from 'lucide-react';

interface GameOverScreenProps {
  score: number;
  height: number;
  reason?: 'fall' | 'hazard';
  isNewBest: boolean;
  onPlayAgain: () => void;
  onHome: () => void;
  onOpenJournal?: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({
  score,
  height,
  reason = 'fall',
  isNewBest,
  onPlayAgain,
  onHome,
  onOpenJournal,
}) => {
  // Allow immediate restart by pressing Space or Enter
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        onPlayAgain();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onPlayAgain]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          reason === 'hazard'
            ? 'radial-gradient(circle at 50% 40%, rgba(55, 15, 25, 0.96), rgba(18, 24, 32, 0.98))'
            : 'radial-gradient(circle at 50% 40%, rgba(38, 20, 24, 0.94), rgba(18, 24, 32, 0.98))',
        backdropFilter: 'blur(10px)',
        zIndex: 20,
        padding: '24px 20px',
        textAlign: 'center',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      {/* Game Over Title */}
      <h2
        style={{
          fontSize: '1.8rem',
          fontWeight: 900,
          letterSpacing: '3px',
          color: '#f43f5e',
          margin: 0,
          textTransform: 'uppercase',
          textShadow: '0 4px 16px rgba(244, 63, 94, 0.4)',
        }}
      >
        Game Over
      </h2>

      {/* Cause of death flavor badge */}
      <div
        style={{
          fontSize: '0.78rem',
          fontWeight: 700,
          letterSpacing: '1px',
          color: '#fda4af',
          marginTop: 4,
          textTransform: 'uppercase',
        }}
      >
        {reason === 'hazard' ? '🕷️ Caught by a venomous spider!' : '💨 Fell from the wall!'}
      </div>

      {/* New Best Badge */}
      {isNewBest && (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            background: 'linear-gradient(90deg, #f59e0b, #ef4444)',
            color: '#fff',
            fontWeight: 800,
            fontSize: '0.8rem',
            letterSpacing: '1px',
            padding: '4px 12px',
            borderRadius: 20,
            marginTop: 10,
            boxShadow: '0 4px 14px rgba(245, 158, 11, 0.4)',
          }}
        >
          <Flame size={14} fill="#fff" />
          NEW BEST!
        </div>
      )}

      {/* Score Display */}
      <div style={{ margin: '14px 0 10px' }}>
        <div
          style={{
            fontSize: '3.2rem',
            fontWeight: 900,
            color: '#f8fafc',
            lineHeight: 1,
            letterSpacing: '1px',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {score.toLocaleString()}
        </div>
        <div
          style={{
            fontSize: '0.75rem',
            color: '#94a3b8',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            marginTop: 6,
            fontWeight: 700,
          }}
        >
          Final Score
        </div>
      </div>

      {/* Height reached */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 16,
          padding: '6px 16px',
          marginBottom: 18,
        }}
      >
        <span style={{ fontSize: '1rem' }}>🧗</span>
        <span style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>Height reached:</span>
        <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#2ecc71' }}>{height}m</span>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 220 }}>
        {/* Play Again */}
        <button
          onClick={onPlayAgain}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            width: '100%',
            padding: '12px 20px',
            fontSize: '1.05rem',
            fontWeight: 800,
            letterSpacing: '1.5px',
            color: '#0f172a',
            backgroundColor: '#2ecc71',
            border: 'none',
            borderRadius: 30,
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(46, 204, 113, 0.35)',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
            e.currentTarget.style.backgroundColor = '#38e381';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.backgroundColor = '#2ecc71';
          }}
        >
          <RotateCcw size={18} />
          PLAY AGAIN
        </button>

        {/* Home & Journal Buttons side by side */}
        <div style={{ display: 'flex', gap: 8, width: '100%' }}>
          <button
            onClick={onHome}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              padding: '10px 14px',
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.5px',
              color: '#94a3b8',
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 24,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#f8fafc';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#94a3b8';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
            }}
          >
            <Home size={15} />
            HOME
          </button>

          {onOpenJournal && (
            <button
              onClick={onOpenJournal}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                padding: '10px 14px',
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.5px',
                color: '#38bdf8',
                backgroundColor: 'rgba(56, 189, 248, 0.08)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                borderRadius: 24,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(56, 189, 248, 0.18)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(56, 189, 248, 0.08)';
              }}
            >
              <BookOpen size={15} />
              JOURNAL
            </button>
          )}
        </div>
      </div>

      {/* Quick restart hint */}
      <div
        style={{
          position: 'absolute',
          bottom: 16,
          fontSize: '0.72rem',
          color: '#64748b',
        }}
      >
        Press <span style={{ color: '#cbd5e1', fontWeight: 600 }}>SPACE</span> to play again
      </div>
    </div>
  );
};
