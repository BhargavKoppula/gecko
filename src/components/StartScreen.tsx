import React from 'react';
import { Play, Trophy, Compass, Volume2, VolumeX, Sparkles, Globe, BookOpen, Calendar, CheckCircle } from 'lucide-react';
import { GECKO_CHARACTERS } from '../game/config/characterConfig';
import { WORLDS_CONFIG } from '../game/config/worldConfig';
import { DailyChallengeDef } from '../game/config/dailyChallengeConfig';
import { DailyChallengeState } from '../extension/storage/playerSave';

interface StartScreenProps {
  onPlay: () => void;
  highScore: number;
  maxHeight: number;
  isMuted: boolean;
  selectedGeckoId: string;
  selectedWorldId: string;
  dailyChallenge: DailyChallengeDef;
  dailyState: DailyChallengeState;
  onOpenGeckoSelect: () => void;
  onOpenWorldSelect: () => void;
  onOpenJournal: (tab?: 'achievements' | 'geckos' | 'worlds' | 'creatures' | 'stats') => void;
  onToggleSound: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  onPlay,
  highScore,
  maxHeight,
  isMuted,
  selectedGeckoId,
  selectedWorldId,
  dailyChallenge,
  dailyState,
  onOpenGeckoSelect,
  onOpenWorldSelect,
  onOpenJournal,
  onToggleSound,
}) => {
  const currentGecko = GECKO_CHARACTERS.find((g) => g.id === selectedGeckoId) || GECKO_CHARACTERS[0];
  const currentWorld = WORLDS_CONFIG.find((w) => w.id === selectedWorldId) || WORLDS_CONFIG[0];

  const dailyProgressPct = Math.min(
    100,
    Math.round((dailyState.progress / (dailyState.target || 1)) * 100)
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'radial-gradient(circle at 50% 35%, rgba(26, 41, 32, 0.95), rgba(18, 24, 32, 0.98))',
        backdropFilter: 'blur(10px)',
        zIndex: 20,
        padding: '16px 18px 12px',
        textAlign: 'center',
        boxSizing: 'border-box',
      }}
    >
      {/* Top Header Bar */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <button
          onClick={() => onOpenJournal('achievements')}
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 20,
            padding: '5px 12px',
            color: '#cbd5e1',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.74rem',
            fontWeight: 700,
            transition: 'all 0.15s ease',
          }}
          title="Open Gecko Journal"
        >
          <BookOpen size={14} color="#38bdf8" />
          <span>Journal</span>
        </button>

        <button
          onClick={onToggleSound}
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 20,
            padding: '5px 10px',
            color: isMuted ? '#94a3b8' : '#2ecc71',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.74rem',
            fontWeight: 700,
            transition: 'all 0.15s ease',
          }}
          title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
        >
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          <span>{isMuted ? 'OFF' : 'ON'}</span>
        </button>
      </div>

      {/* Main Center Area */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '100%',
          maxWidth: 320,
        }}
      >
        {/* Title & Brand */}
        <div style={{ marginBottom: 4 }}>
          <h1
            style={{
              fontSize: '2.5rem',
              fontWeight: 900,
              letterSpacing: '4px',
              color: '#2ecc71',
              margin: 0,
              textShadow: '0 4px 20px rgba(46, 204, 113, 0.4)',
            }}
          >
            GECKO
          </h1>
          <p
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '2px',
              color: '#94a3b8',
              marginTop: 2,
              textTransform: 'uppercase',
            }}
          >
            Climb • Collect • Discover
          </p>
        </div>

        {/* Hero Gecko Avatar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '2px 0 10px' }}>
          <div
            onClick={onOpenGeckoSelect}
            style={{
              width: 78,
              height: 78,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${currentGecko.palette.bodyColor}40 0%, rgba(18, 24, 32, 0) 70%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.8rem',
              cursor: 'pointer',
              filter: `drop-shadow(0 6px 14px ${currentGecko.palette.bodyColor}50)`,
              transition: 'transform 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
            title="Click to customize Gecko character"
          >
            🦎
          </div>

          {/* Character & World Selection Quick Pills */}
          <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
            <button
              onClick={onOpenGeckoSelect}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                background: 'rgba(255, 255, 255, 0.06)',
                border: `1px solid ${currentGecko.palette.bodyColor}60`,
                borderRadius: 14,
                padding: '3px 8px',
                color: currentGecko.palette.bodyColor,
                fontSize: '0.68rem',
                fontWeight: 800,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              <Sparkles size={10} />
              <span>{currentGecko.name}</span>
            </button>

            <button
              onClick={onOpenWorldSelect}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                background: 'rgba(255, 255, 255, 0.06)',
                border: `1px solid ${currentWorld.themeColor}60`,
                borderRadius: 14,
                padding: '3px 8px',
                color: currentWorld.themeColor,
                fontSize: '0.68rem',
                fontWeight: 800,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              <Globe size={10} />
              <span>{currentWorld.name}</span>
            </button>
          </div>
        </div>

        {/* Play Button */}
        <button
          onClick={onPlay}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            width: '100%',
            maxWidth: 200,
            padding: '11px 20px',
            fontSize: '1.1rem',
            fontWeight: 900,
            letterSpacing: '1.5px',
            color: '#0f172a',
            backgroundColor: '#2ecc71',
            border: 'none',
            borderRadius: 28,
            cursor: 'pointer',
            boxShadow: '0 8px 22px rgba(46, 204, 113, 0.4), inset 0 2px 2px rgba(255, 255, 255, 0.3)',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)';
            e.currentTarget.style.backgroundColor = '#38e381';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.backgroundColor = '#2ecc71';
          }}
          onMouseDown={(e) => {
            e.currentTarget.style.transform = 'translateY(1px) scale(0.98)';
          }}
        >
          <Play size={18} fill="#0f172a" />
          CLIMB
        </button>

        {/* High Score / Best stats */}
        <div
          style={{
            marginTop: 10,
            display: 'flex',
            gap: 12,
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: 12,
            padding: '6px 14px',
            width: '100%',
            maxWidth: 240,
            justifyContent: 'space-around',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Trophy size={14} color="#f59e0b" />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.58rem', color: '#94a3b8', textTransform: 'uppercase' }}>
                Best
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#f1f5f9' }}>
                {highScore.toLocaleString()}
              </div>
            </div>
          </div>

          <div style={{ width: 1, backgroundColor: 'rgba(255, 255, 255, 0.08)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Compass size={14} color="#38bdf8" />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.58rem', color: '#94a3b8', textTransform: 'uppercase' }}>
                Height
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#f1f5f9' }}>
                {maxHeight}m
              </div>
            </div>
          </div>
        </div>

        {/* Daily Challenge Card */}
        <div
          style={{
            marginTop: 8,
            width: '100%',
            maxWidth: 260,
            background: dailyState.completed
              ? 'rgba(16, 185, 129, 0.1)'
              : 'rgba(245, 158, 11, 0.08)',
            border: dailyState.completed
              ? '1px solid rgba(16, 185, 129, 0.3)'
              : '1px solid rgba(245, 158, 11, 0.25)',
            borderRadius: 10,
            padding: '6px 10px',
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Calendar size={12} color={dailyState.completed ? '#10b981' : '#f59e0b'} />
              <span
                style={{
                  fontSize: '0.62rem',
                  fontWeight: 800,
                  color: dailyState.completed ? '#10b981' : '#f59e0b',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                Daily Challenge
              </span>
            </div>
            {dailyState.completed && (
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,
                  fontSize: '0.58rem',
                  fontWeight: 800,
                  color: '#10b981',
                }}
              >
                <CheckCircle size={10} /> DONE
              </span>
            )}
          </div>

          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#f1f5f9', marginTop: 2 }}>
            {dailyChallenge.icon} {dailyChallenge.description}
          </div>

          {!dailyState.completed && (
            <div style={{ marginTop: 4 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.58rem',
                  color: '#94a3b8',
                  marginBottom: 2,
                }}
              >
                <span>Progress</span>
                <span>
                  {dailyState.progress} / {dailyState.target} ({dailyProgressPct}%)
                </span>
              </div>
              <div
                style={{
                  height: 3,
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: 2,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${dailyProgressPct}%`,
                    backgroundColor: '#f59e0b',
                    borderRadius: 2,
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Area: Primary 4-Tab Navigation & Controls Tip */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        {/* Navigation Bar (PLAY | GECKOS | WORLDS | JOURNAL) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 6,
            width: '100%',
            maxWidth: 320,
            background: 'rgba(0, 0, 0, 0.35)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: 14,
            padding: '4px',
          }}
        >
          {/* PLAY */}
          <button
            onClick={onPlay}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              background: 'rgba(46, 204, 113, 0.15)',
              border: '1px solid rgba(46, 204, 113, 0.4)',
              borderRadius: 10,
              padding: '5px 2px',
              color: '#2ecc71',
              fontSize: '0.66rem',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            <span style={{ fontSize: '0.85rem' }}>🧗</span>
            <span>PLAY</span>
          </button>

          {/* GECKOS */}
          <button
            onClick={onOpenGeckoSelect}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              background: 'transparent',
              border: '1px solid transparent',
              borderRadius: 10,
              padding: '5px 2px',
              color: '#94a3b8',
              fontSize: '0.66rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#f1f5f9';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#94a3b8';
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <span style={{ fontSize: '0.85rem' }}>🦎</span>
            <span>GECKOS</span>
          </button>

          {/* WORLDS */}
          <button
            onClick={onOpenWorldSelect}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              background: 'transparent',
              border: '1px solid transparent',
              borderRadius: 10,
              padding: '5px 2px',
              color: '#94a3b8',
              fontSize: '0.66rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#f1f5f9';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#94a3b8';
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <span style={{ fontSize: '0.85rem' }}>🌍</span>
            <span>WORLDS</span>
          </button>

          {/* JOURNAL */}
          <button
            onClick={() => onOpenJournal('achievements')}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              background: 'transparent',
              border: '1px solid transparent',
              borderRadius: 10,
              padding: '5px 2px',
              color: '#94a3b8',
              fontSize: '0.66rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#f1f5f9';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#94a3b8';
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <span style={{ fontSize: '0.85rem' }}>📖</span>
            <span>JOURNAL</span>
          </button>
        </div>

        {/* Controls Hint */}
        <div
          style={{
            fontSize: '0.68rem',
            color: '#64748b',
            letterSpacing: '0.3px',
          }}
        >
          <span style={{ color: '#cbd5e1', fontWeight: 600 }}>A / D</span> or{' '}
          <span style={{ color: '#cbd5e1', fontWeight: 600 }}>← / →</span> to Move •{' '}
          <span style={{ color: '#cbd5e1', fontWeight: 600 }}>SPACE</span> to Jump
        </div>
      </div>
    </div>
  );
};
