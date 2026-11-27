import React from 'react';
import { WORLDS_CONFIG, WorldDef } from '../game/config/worldConfig';
import { UNLOCK_CONFIG } from '../game/config/unlockConfig';
import { UnlockEngine } from '../game/systems/UnlockEngine';
import { PlayerSave } from '../extension/storage/playerSave';
import { THEME_TOKENS } from '../game/config/themeTokens';
import { Check, Lock, Compass, Sparkles } from 'lucide-react';

interface WorldCollectionModalProps {
  playerSave: PlayerSave;
  onSelectWorld: (worldId: string) => void;
  onClose: () => void;
}

// ─────────────────────────────────────────────────────────────────────────────
// WORLD ILLUSTRATION SVG
// Unique atmospheric landscape card preview for each of the 6 worlds
// ─────────────────────────────────────────────────────────────────────────────

interface WorldLandscapeArtworkProps {
  world: WorldDef;
  isUnlocked: boolean;
  isSelected: boolean;
}

const WorldLandscapeArtwork: React.FC<WorldLandscapeArtworkProps> = ({
  world,
  isUnlocked,
  isSelected,
}) => {
  const renderIllustration = () => {
    switch (world.id) {
      case 'jungle':
        return (
          <svg viewBox="0 0 90 70" width="100%" height="100%" style={{ display: 'block' }}>
            <defs>
              <linearGradient id="jungle-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0a1a12" />
                <stop offset="100%" stopColor="#183626" />
              </linearGradient>
            </defs>
            <rect width="90" height="70" fill="url(#jungle-sky)" />
            {/* Distant canopy */}
            <circle cx="20" cy="55" r="28" fill="#132c1e" opacity="0.8" />
            <circle cx="70" cy="50" r="32" fill="#1b3c2a" opacity="0.8" />
            {/* Massive tree trunk */}
            <path d="M 0,0 Q 15,35 6,70 L 0,70 Z" fill="#2d4a36" />
            <path d="M 90,0 Q 75,30 84,70 L 90,70 Z" fill="#2d4a36" />
            {/* Hanging vines */}
            <path d="M 12,0 Q 18,25 10,48 Q 16,60 12,70" stroke="#3d6849" strokeWidth="2" fill="none" />
            <path d="M 78,0 Q 70,30 76,55" stroke="#3d6849" strokeWidth="1.5" fill="none" />
            {/* Mossy platforms preview */}
            <rect x="24" y="38" width="42" height="7" rx="3.5" fill="#2e4d36" stroke="#48bb78" strokeWidth="1.5" />
            <circle cx="34" cy="38" r="2" fill="#8be8b1" />
            <circle cx="48" cy="38" r="2.5" fill="#8be8b1" />
            {/* Firefly glow */}
            <circle cx="45" cy="22" r="2.5" fill="#fef08a" opacity="0.9" />
            <circle cx="45" cy="22" r="5" fill="#fef08a" opacity="0.3" />
            <circle cx="62" cy="16" r="1.5" fill="#86efac" opacity="0.8" />
          </svg>
        );

      case 'desert':
        return (
          <svg viewBox="0 0 90 70" width="100%" height="100%" style={{ display: 'block' }}>
            <defs>
              <linearGradient id="desert-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2c1409" />
                <stop offset="100%" stopColor="#5c260f" />
              </linearGradient>
            </defs>
            <rect width="90" height="70" fill="url(#desert-sky)" />
            {/* Blazing desert sun */}
            <circle cx="68" cy="20" r="11" fill="#fed7aa" opacity="0.9" />
            <circle cx="68" cy="20" r="18" fill="#fb923c" opacity="0.25" />
            {/* Distant dunes */}
            <path d="M 0,52 Q 35,42 90,56 L 90,70 L 0,70 Z" fill="#7c3312" opacity="0.7" />
            {/* Dramatic canyon pillars */}
            <path d="M 0,18 L 18,22 L 22,70 L 0,70 Z" fill="#9a3412" />
            <path d="M 72,28 L 90,20 L 90,70 L 68,70 Z" fill="#9a3412" />
            {/* Sandstone ledge */}
            <rect x="22" y="44" width="46" height="7" rx="3.5" fill="#7c2d12" stroke="#fdba74" strokeWidth="1.5" />
          </svg>
        );

      case 'frozen_peaks':
        return (
          <svg viewBox="0 0 90 70" width="100%" height="100%" style={{ display: 'block' }}>
            <defs>
              <linearGradient id="frost-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#08182b" />
                <stop offset="100%" stopColor="#0e3150" />
              </linearGradient>
            </defs>
            <rect width="90" height="70" fill="url(#frost-sky)" />
            {/* Aurora ripple */}
            <path d="M 0,15 Q 45,5 90,20" stroke="#38bdf8" strokeWidth="4" fill="none" opacity="0.35" />
            <path d="M 0,22 Q 45,14 90,28" stroke="#a88bff" strokeWidth="3" fill="none" opacity="0.3" />
            {/* Distant sharp peaks */}
            <polygon points="12,70 30,28 48,70" fill="#163e5f" />
            <polygon points="40,70 65,22 88,70" fill="#1c4d74" />
            <polygon points="65,22 75,38 65,35 56,38" fill="#e0f2fe" opacity="0.8" />
            {/* Hanging icicles */}
            <polygon points="2,0 8,0 5,14" fill="#bae6fd" opacity="0.7" />
            <polygon points="12,0 18,0 15,20" fill="#bae6fd" opacity="0.7" />
            <polygon points="76,0 82,0 79,16" fill="#bae6fd" opacity="0.7" />
            {/* Crystalline ice platform */}
            <rect x="20" y="42" width="50" height="7" rx="3.5" fill="#1e3a5f" stroke="#7dd3fc" strokeWidth="1.5" />
            <rect x="22" y="43" width="46" height="2" rx="1" fill="#f0f9ff" opacity="0.8" />
          </svg>
        );

      case 'volcano':
        return (
          <svg viewBox="0 0 90 70" width="100%" height="100%" style={{ display: 'block' }}>
            <defs>
              <linearGradient id="volcano-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1a0707" />
                <stop offset="100%" stopColor="#450a0a" />
              </linearGradient>
            </defs>
            <rect width="90" height="70" fill="url(#volcano-sky)" />
            {/* Magma chamber glow */}
            <rect x="0" y="58" width="90" height="12" fill="#ef4444" opacity="0.6" />
            <rect x="0" y="62" width="90" height="8" fill="#fbbf24" opacity="0.8" />
            {/* Basalt jagged columns */}
            <path d="M 0,25 L 14,20 L 18,70 L 0,70 Z" fill="#291212" />
            <path d="M 74,18 L 90,26 L 90,70 L 70,70 Z" fill="#291212" />
            {/* Glowing lava vein */}
            <path d="M 12,28 L 15,48 L 8,62" stroke="#f97316" strokeWidth="1.5" fill="none" />
            {/* Obsidian platform with glowing top */}
            <rect x="22" y="40" width="46" height="7" rx="3.5" fill="#361515" stroke="#f87171" strokeWidth="1.5" />
            {/* Sparks / embers */}
            <circle cx="35" cy="26" r="1.2" fill="#f97316" />
            <circle cx="58" cy="20" r="1.5" fill="#fef08a" />
            <circle cx="48" cy="32" r="1.2" fill="#ef4444" />
          </svg>
        );

      case 'rooftops':
        return (
          <svg viewBox="0 0 90 70" width="100%" height="100%" style={{ display: 'block' }}>
            <defs>
              <linearGradient id="city-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#080c1a" />
                <stop offset="100%" stopColor="#1a1c36" />
              </linearGradient>
            </defs>
            <rect width="90" height="70" fill="url(#city-sky)" />
            {/* Skyline silhouettes */}
            <rect x="6" y="24" width="18" height="46" fill="#13162b" />
            <rect x="28" y="16" width="22" height="54" fill="#191c38" />
            <rect x="54" y="28" width="16" height="42" fill="#13162b" />
            <rect x="73" y="20" width="15" height="50" fill="#181b35" />
            {/* Radio tower antenna with blinking red beacon */}
            <line x1="39" y1="16" x2="39" y2="6" stroke="#475569" strokeWidth="1" />
            <circle cx="39" cy="6" r="1.5" fill="#ef4444" />
            {/* Neon window dots */}
            <rect x="32" y="22" width="3" height="4" fill="#38bdf8" opacity="0.8" />
            <rect x="42" y="22" width="3" height="4" fill="#fbcfe8" opacity="0.8" />
            <rect x="32" y="32" width="3" height="4" fill="#fde047" opacity="0.8" />
            {/* Steel girder platform */}
            <rect x="20" y="44" width="50" height="6" rx="3" fill="#222744" stroke="#818cf8" strokeWidth="1.5" />
          </svg>
        );

      case 'cosmos':
      default:
        return (
          <svg viewBox="0 0 90 70" width="100%" height="100%" style={{ display: 'block' }}>
            <defs>
              <radialGradient id="cosmos-nebula" cx="50%" cy="40%" r="50%">
                <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.45" />
                <stop offset="70%" stopColor="#312e81" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#05030f" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="90" height="70" fill="#060411" />
            <rect width="90" height="70" fill="url(#cosmos-nebula)" />
            {/* Ringed alien planet */}
            <circle cx="68" cy="24" r="10" fill="#c084fc" />
            <ellipse cx="68" cy="24" rx="19" ry="4" fill="none" stroke="#e9d5ff" strokeWidth="1.8" transform="rotate(-15 68 24)" />
            {/* Distant stars */}
            <circle cx="15" cy="12" r="1" fill="#ffffff" />
            <circle cx="28" cy="24" r="0.8" fill="#ffffff" />
            <circle cx="46" cy="10" r="1.2" fill="#c4b5fd" />
            <circle cx="82" cy="50" r="0.8" fill="#ffffff" />
            <circle cx="22" cy="55" r="1" fill="#c4b5fd" />
            {/* Cosmic stardust platform */}
            <rect x="20" y="42" width="50" height="7" rx="3.5" fill="#1e1035" stroke="#c084fc" strokeWidth="1.5" />
            <circle cx="35" cy="45" r="1.5" fill="#f0abfc" />
            <circle cx="55" cy="45" r="1.5" fill="#f0abfc" />
          </svg>
        );
    }
  };

  return (
    <div
      style={{
        width: 88,
        height: 68,
        borderRadius: 14,
        overflow: 'hidden',
        position: 'relative',
        flexShrink: 0,
        boxShadow: isSelected
          ? `0 0 16px ${world.themeColor}55, 0 4px 12px rgba(0,0,0,0.6)`
          : '0 4px 12px rgba(0,0,0,0.5)',
        border: isSelected
          ? `2px solid ${world.themeColor}`
          : '1px solid rgba(255, 255, 255, 0.1)',
        filter: isUnlocked ? 'none' : 'grayscale(0.85) brightness(0.6)',
        transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
    >
      {renderIllustration()}

      {/* Lock overlay if locked */}
      {!isUnlocked && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(5, 10, 15, 0.65)',
            backdropFilter: 'blur(1px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 0, 0, 0.75)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Lock size={14} color="#94a3b8" />
          </div>
        </div>
      )}

      {/* Active Checkmark Badge */}
      {isSelected && (
        <div
          style={{
            position: 'absolute',
            top: 4,
            right: 4,
            width: 18,
            height: 18,
            borderRadius: '50%',
            backgroundColor: world.themeColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 8px ${world.themeColor}`,
          }}
        >
          <Check size={11} color="#000" strokeWidth={3} />
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// WORLD COLLECTION MODAL
// ─────────────────────────────────────────────────────────────────────────────

export const WorldCollectionModal: React.FC<WorldCollectionModalProps> = ({
  playerSave,
  onSelectWorld,
  onClose,
}) => {
  const unlockedCount = WORLDS_CONFIG.filter((w) =>
    playerSave.unlocked.worldIds.includes(w.id)
  ).length;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: THEME_TOKENS.colors.surfaceBase,
        backdropFilter: 'blur(16px)',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        padding: '16px 14px 20px',
        animation: 'fadeIn 0.2s ease',
        fontFamily: THEME_TOKENS.typography.fontFamily,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
          paddingBottom: 10,
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.25), rgba(41, 216, 121, 0.15))',
              border: '1.5px solid rgba(56, 189, 248, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Compass size={20} color="#38bdf8" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <h2
                style={{
                  fontSize: '1.15rem',
                  fontWeight: 900,
                  letterSpacing: '1px',
                  color: '#f8fafc',
                  margin: 0,
                }}
              >
                WORLD ATLAS
              </h2>
              <span
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  color: '#38bdf8',
                  backgroundColor: 'rgba(56, 189, 248, 0.15)',
                  padding: '2px 7px',
                  borderRadius: 10,
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                }}
              >
                {unlockedCount} / {WORLDS_CONFIG.length} DISCOVERED
              </span>
            </div>
            <p style={{ fontSize: '0.68rem', color: '#94a3b8', margin: '2px 0 0' }}>
              Choose your vertical climbing environment
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            color: '#cbd5e1',
            borderRadius: 16,
            padding: '6px 14px',
            fontSize: '0.75rem',
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
            e.currentTarget.style.color = '#fff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
            e.currentTarget.style.color = '#cbd5e1';
          }}
        >
          Done
        </button>
      </div>

      {/* Worlds List */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          paddingRight: 4,
        }}
      >
        {WORLDS_CONFIG.map((world) => {
          const isUnlocked = playerSave.unlocked.worldIds.includes(world.id);
          const isSelected = playerSave.selected.worldId === world.id;

          const rule = UNLOCK_CONFIG.find((r) => r.id === world.id && r.category === 'world');
          const evalResult = rule ? UnlockEngine.evaluateRule(rule, playerSave) : null;
          const progress = evalResult?.progressList[0];

          return (
            <div
              key={world.id}
              style={{
                display: 'flex',
                gap: 12,
                padding: '12px 14px',
                borderRadius: 16,
                backgroundColor: isSelected
                  ? `${world.themeColor}12`
                  : 'rgba(255, 255, 255, 0.03)',
                border: isSelected
                  ? `1.5px solid ${world.themeColor}`
                  : '1px solid rgba(255, 255, 255, 0.06)',
                transition: 'all 0.2s ease',
                position: 'relative',
                boxShadow: isSelected ? `0 4px 18px ${world.themeColor}22` : 'none',
              }}
            >
              {/* Illustrated Landscape Thumbnail */}
              <WorldLandscapeArtwork
                world={world}
                isUnlocked={isUnlocked}
                isSelected={isSelected}
              />

              {/* World Details */}
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <h3
                      style={{
                        fontSize: '0.92rem',
                        fontWeight: 800,
                        color: isUnlocked ? '#f8fafc' : '#94a3b8',
                        margin: 0,
                      }}
                    >
                      {world.name}
                    </h3>
                    {!isUnlocked && <Lock size={12} color="#94a3b8" />}
                  </div>

                  {/* Selection Button / Status Indicator */}
                  <div>
                    {isUnlocked ? (
                      isSelected ? (
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 3,
                            color: world.themeColor,
                            fontSize: '0.7rem',
                            fontWeight: 900,
                            letterSpacing: '0.5px',
                            backgroundColor: `${world.themeColor}20`,
                            padding: '3px 9px',
                            borderRadius: 12,
                            border: `1px solid ${world.themeColor}55`,
                          }}
                        >
                          <Sparkles size={11} />
                          ACTIVE
                        </div>
                      ) : (
                        <button
                          onClick={() => onSelectWorld(world.id)}
                          style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.08)',
                            border: '1px solid rgba(255, 255, 255, 0.16)',
                            color: '#f8fafc',
                            borderRadius: 16,
                            padding: '4px 12px',
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            cursor: 'pointer',
                            transition: 'all 0.15s ease',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = world.themeColor;
                            e.currentTarget.style.color = '#000';
                            e.currentTarget.style.borderColor = world.themeColor;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                            e.currentTarget.style.color = '#f8fafc';
                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.16)';
                          }}
                        >
                          TRAVEL
                        </button>
                      )
                    ) : (
                      <div
                        style={{
                          padding: '3px 8px',
                          borderRadius: 12,
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          fontSize: '0.65rem',
                          color: '#64748b',
                          fontWeight: 700,
                          border: '1px solid rgba(255, 255, 255, 0.06)',
                        }}
                      >
                        LOCKED
                      </div>
                    )}
                  </div>
                </div>

                <p
                  style={{
                    fontSize: '0.7rem',
                    color: world.themeColor,
                    fontWeight: 700,
                    margin: '1px 0 3px',
                  }}
                >
                  {world.tagline}
                </p>

                <p
                  style={{
                    fontSize: '0.66rem',
                    color: '#94a3b8',
                    margin: 0,
                    lineHeight: 1.3,
                  }}
                >
                  {world.description}
                </p>

                {/* Progress / Status */}
                {!isUnlocked && progress && progress.target > 0 && (
                  <div style={{ marginTop: 7 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.62rem',
                        color: '#cbd5e1',
                        marginBottom: 3,
                      }}
                    >
                      <span>{progress.description}</span>
                      <span style={{ fontWeight: 800, color: world.themeColor }}>
                        {progress.current} / {progress.target}
                      </span>
                    </div>
                    <div
                      style={{
                        width: '100%',
                        height: 4,
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        borderRadius: 2,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.min(100, progress.percentage)}%`,
                          height: '100%',
                          backgroundColor: world.themeColor,
                          borderRadius: 2,
                          transition: 'width 0.3s ease',
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
