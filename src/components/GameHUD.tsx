import React, { useEffect, useState } from 'react';

interface GameHUDProps {
  score: number;
  height: number;
  combo?: number;
  comboCount?: number;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  score,
  height,
  combo = 1,
  comboCount = 0,
}) => {
  // Animate score delta flashes
  const [prevScore, setPrevScore] = useState(score);
  const [scoreDelta, setScoreDelta] = useState<number | null>(null);

  useEffect(() => {
    if (score !== prevScore) {
      const delta = score - prevScore;
      if (delta > 0) {
        setScoreDelta(delta);
        const timer = setTimeout(() => setScoreDelta(null), 900);
        setPrevScore(score);
        return () => clearTimeout(timer);
      }
      setPrevScore(score);
    }
  }, [score, prevScore]);

  const comboColors: Record<number, string> = {
    2: '#10b981',
    3: '#38bdf8',
    4: '#f59e0b',
    5: '#f43f5e',
  };
  const comboColor = comboColors[combo] ?? comboColors[5];

  return (
    <div
      style={{
        position: 'absolute',
        top: 10,
        left: 10,
        right: 10,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        pointerEvents: 'none',
        zIndex: 10,
        gap: 6,
      }}
    >
      {/* Height Chip */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          background: 'rgba(16, 25, 22, 0.82)',
          backdropFilter: 'blur(10px)',
          padding: '5px 10px',
          borderRadius: 20,
          border: '1px solid rgba(41, 216, 121, 0.25)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
        }}
      >
        {/* Altitude icon */}
        <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
          <path d="M7 2 L10 8 L7 7 L4 8 Z" fill="#29D879" />
          <path d="M7 7 L7 13" stroke="#8BE8B1" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span
          style={{
            fontWeight: 900,
            fontSize: '0.84rem',
            letterSpacing: '0.5px',
            color: '#29D879',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {height}m
        </span>
      </div>

      {/* Combo Burst — appears only when combo > 1 */}
      {combo > 1 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            background: `rgba(16, 25, 22, 0.88)`,
            backdropFilter: 'blur(8px)',
            padding: '4px 10px 3px',
            borderRadius: 14,
            border: `1px solid ${comboColor}60`,
            boxShadow: `0 4px 14px ${comboColor}40`,
          }}
        >
          <div
            style={{
              fontWeight: 900,
              fontSize: '1.1rem',
              color: comboColor,
              letterSpacing: '0.5px',
              lineHeight: 1,
              animation: 'combo-pulse 0.4s ease',
            }}
          >
            {combo}✕
          </div>
          <div
            style={{
              fontSize: '0.52rem',
              fontWeight: 800,
              color: comboColor,
              opacity: 0.8,
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            Combo
          </div>
          {/* Mini pip indicators */}
          <div style={{ display: 'flex', gap: 3 }}>
            {[2, 3, 4, 5].map((n) => (
              <div
                key={n}
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: '50%',
                  backgroundColor: combo >= n ? comboColor : 'rgba(255,255,255,0.1)',
                  transition: 'background-color 0.15s ease',
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Score Chip */}
      <div
        style={{
          position: 'relative',
          background: 'rgba(16, 25, 22, 0.82)',
          backdropFilter: 'blur(10px)',
          padding: '5px 11px',
          borderRadius: 20,
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
        }}
      >
        {/* Score delta flash */}
        {scoreDelta !== null && (
          <div
            style={{
              position: 'absolute',
              top: -18,
              right: 4,
              fontSize: '0.68rem',
              fontWeight: 900,
              color: '#29D879',
              opacity: 0.95,
              pointerEvents: 'none',
              animation: 'score-rise 0.9s ease forwards',
            }}
          >
            +{scoreDelta.toLocaleString()}
          </div>
        )}
        <span
          style={{
            fontWeight: 900,
            fontSize: '0.95rem',
            color: '#F1F5F9',
            fontVariantNumeric: 'tabular-nums',
            letterSpacing: '0.5px',
            lineHeight: 1,
          }}
        >
          {score.toLocaleString()}
        </span>
        <span
          style={{
            fontSize: '0.5rem',
            fontWeight: 700,
            color: '#94a3b8',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            lineHeight: 1,
            marginTop: 2,
          }}
        >
          Score
        </span>
      </div>

      {/* Keyframe animation injected once */}
      <style>{`
        @keyframes combo-pulse {
          0% { transform: scale(1.3); }
          100% { transform: scale(1); }
        }
        @keyframes score-rise {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(-16px); opacity: 0; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
