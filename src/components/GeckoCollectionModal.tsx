import React from 'react';
import { GECKO_CHARACTERS } from '../game/config/characterConfig';
import { UNLOCK_CONFIG } from '../game/config/unlockConfig';
import { UnlockEngine } from '../game/systems/UnlockEngine';
import { PlayerSave } from '../extension/storage/playerSave';
import { X } from 'lucide-react';

interface GeckoCollectionModalProps {
  playerSave: PlayerSave;
  onSelectGecko: (geckoId: string) => void;
  onClose: () => void;
}

/** Renders a simplified SVG gecko silhouette in the character's colour palette */
const GeckoArtwork: React.FC<{
  bodyColor: string;
  bellyColor: string;
  darkColor: string;
  toeColor: string;
  eyeOutlineColor: string;
  charId: string;
  size: number;
  greyed?: boolean;
}> = ({ bodyColor, bellyColor, darkColor, toeColor, eyeOutlineColor, charId, size, greyed }) => {
  const scale = size / 60;
  const filter = greyed ? 'grayscale(100%) opacity(0.35)' : undefined;

  return (
    <svg
      width={size}
      height={size}
      viewBox="-30 -30 60 60"
      fill="none"
      style={{ filter, flexShrink: 0 }}
    >
      {/* Tail */}
      <path
        d="M 0 10 Q 10 22 4 28"
        stroke={darkColor}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Paws */}
      {[[-17, -6], [17, -6], [-15, 14], [15, 14]].map(([px, py], i) => (
        <g key={i}>
          <circle cx={px} cy={py} r={6} fill={toeColor} />
          <circle cx={px} cy={py} r={3.5} fill={bellyColor} opacity={0.5} />
        </g>
      ))}
      {/* Body */}
      <ellipse cx="0" cy="4" rx="12" ry="16" fill={bodyColor} />
      {/* Belly */}
      <ellipse cx="0" cy="5" rx="7" ry="11" fill={bellyColor} />
      {/* Spine dots */}
      {[-6, 0, 6].map((sy) => (
        <circle key={sy} cx="0" cy={sy} r="1.2" fill={darkColor} />
      ))}
      {/* Head */}
      <ellipse cx="0" cy="-11" rx="14" ry="12" fill={bodyColor} />
      {/* Cheek puffs */}
      <ellipse cx="-10" cy="-8" rx="5" ry="4" fill={bodyColor} opacity="0.6" />
      <ellipse cx="10" cy="-8" rx="5" ry="4" fill={bodyColor} opacity="0.6" />
      {/* Eyes */}
      <circle cx="-8" cy="-13" r="7" fill="#ffffff" stroke={eyeOutlineColor} strokeWidth="1.2" />
      <circle cx="-7" cy="-13" r="4.5" fill={charId === 'shadow' ? '#1c0a0a' : '#0f172a'} />
      <circle cx="-9" cy="-15" r="2" fill="#ffffff" />
      <circle cx="-6" cy="-11.5" r="1" fill="#F4C879" />

      <circle cx="8" cy="-13" r="7" fill="#ffffff" stroke={eyeOutlineColor} strokeWidth="1.2" />
      <circle cx="9" cy="-13" r="4.5" fill={charId === 'shadow' ? '#ef4444' : '#0f172a'} />
      <circle cx="7" cy="-15" r="2" fill="#ffffff" />
      <circle cx="10" cy="-11.5" r="1" fill="#F4C879" />

      {/* Smile */}
      <path d="M -4 -5 Q 0 -1 4 -5" stroke={eyeOutlineColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
};

export const GeckoCollectionModal: React.FC<GeckoCollectionModalProps> = ({
  playerSave,
  onSelectGecko,
  onClose,
}) => {
  const unlockedCount = playerSave.unlocked.geckoIds.length;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(10, 15, 12, 0.97)',
        backdropFilter: 'blur(14px)',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        animation: 'fadeIn 0.18s ease',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 16px 10px',
          borderBottom: '1px solid rgba(41, 216, 121, 0.12)',
        }}
      >
        <div>
          <h2
            style={{
              fontSize: '1rem',
              fontWeight: 900,
              letterSpacing: '2px',
              color: '#29D879',
              margin: 0,
              textShadow: '0 0 20px rgba(41, 216, 121, 0.4)',
            }}
          >
            GECKO COLLECTION
          </h2>
          <div style={{ fontSize: '0.65rem', color: '#8BE8B1', opacity: 0.7, marginTop: 2, fontWeight: 600 }}>
            {unlockedCount} of {GECKO_CHARACTERS.length} companions unlocked
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '50%',
            width: 30,
            height: 30,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#94a3b8',
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>
      </div>

      {/* Scrollable list */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '10px 12px 20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {GECKO_CHARACTERS.map((gecko) => {
            const isUnlocked = playerSave.unlocked.geckoIds.includes(gecko.id);
            const isSelected = playerSave.selected.geckoId === gecko.id;
            const rule = UNLOCK_CONFIG.find((r) => r.id === gecko.id && r.category === 'gecko');
            const evalResult = rule ? UnlockEngine.evaluateRule(rule, playerSave) : null;
            const prog = evalResult?.progressList[0];

            return (
              <div
                key={gecko.id}
                style={{
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: isSelected
                    ? `1.5px solid ${gecko.palette.bodyColor}`
                    : isUnlocked
                    ? `1px solid ${gecko.palette.bodyColor}30`
                    : '1px solid rgba(255,255,255,0.06)',
                  background: isSelected
                    ? `linear-gradient(135deg, ${gecko.palette.bodyColor}22 0%, rgba(16,25,22,0.9) 100%)`
                    : isUnlocked
                    ? 'rgba(24, 41, 35, 0.6)'
                    : 'rgba(16, 25, 22, 0.5)',
                  boxShadow: isSelected ? `0 4px 20px ${gecko.palette.bodyColor}30` : '0 2px 8px rgba(0,0,0,0.3)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', padding: '12px 12px 10px', gap: 12 }}>
                  {/* Character artwork */}
                  <div
                    style={{
                      width: 70,
                      height: 70,
                      borderRadius: 12,
                      background: `radial-gradient(circle at 50% 60%, ${gecko.palette.bodyColor}25 0%, rgba(16,25,22,0.8) 70%)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      border: `1px solid ${gecko.palette.bodyColor}20`,
                    }}
                  >
                    <GeckoArtwork
                      bodyColor={gecko.palette.bodyColor}
                      bellyColor={gecko.palette.bellyColor}
                      darkColor={gecko.palette.darkColor}
                      toeColor={gecko.palette.toeColor}
                      eyeOutlineColor={gecko.palette.eyeOutlineColor}
                      charId={gecko.id}
                      size={58}
                      greyed={!isUnlocked}
                    />
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontSize: '0.9rem',
                          fontWeight: 900,
                          color: isUnlocked ? gecko.palette.bodyColor : '#64748b',
                          letterSpacing: '0.3px',
                        }}
                      >
                        {gecko.name}
                      </span>
                      {isSelected && (
                        <span
                          style={{
                            fontSize: '0.58rem',
                            fontWeight: 900,
                            background: gecko.palette.bodyColor,
                            color: '#0f172a',
                            padding: '2px 7px',
                            borderRadius: 8,
                            letterSpacing: '0.5px',
                          }}
                        >
                          EQUIPPED
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        fontSize: '0.68rem',
                        color: isUnlocked ? '#8BE8B1' : '#64748b',
                        fontStyle: 'italic',
                        marginTop: 2,
                      }}
                    >
                      "{gecko.tagline}"
                    </div>
                    <div
                      style={{
                        fontSize: '0.65rem',
                        color: '#94a3b8',
                        lineHeight: 1.4,
                        marginTop: 4,
                        display: '-webkit-box',
                        WebkitLineClamp: '2',
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {gecko.description}
                    </div>
                  </div>

                  {/* Action */}
                  <div style={{ flexShrink: 0 }}>
                    {isUnlocked ? (
                      isSelected ? (
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: '50%',
                            background: gecko.palette.bodyColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8 L7 12 L13 4" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      ) : (
                        <button
                          onClick={() => onSelectGecko(gecko.id)}
                          style={{
                            background: `${gecko.palette.bodyColor}20`,
                            border: `1.5px solid ${gecko.palette.bodyColor}70`,
                            borderRadius: 10,
                            padding: '6px 12px',
                            color: gecko.palette.bodyColor,
                            fontSize: '0.68rem',
                            fontWeight: 800,
                            cursor: 'pointer',
                            letterSpacing: '0.3px',
                            transition: 'all 0.15s ease',
                          }}
                        >
                          Equip
                        </button>
                      )
                    ) : (
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: '50%',
                          background: 'rgba(255,255,255,0.05)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.1rem',
                        }}
                      >
                        🔒
                      </div>
                    )}
                  </div>
                </div>

                {/* Unlock progress bar */}
                {!isUnlocked && prog && prog.target > 0 && (
                  <div style={{ padding: '0 12px 10px' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.6rem',
                        color: '#94a3b8',
                        marginBottom: 4,
                        fontWeight: 600,
                      }}
                    >
                      <span>🔓 {prog.description}</span>
                      <span style={{ color: '#F4C879', fontWeight: 800 }}>
                        {prog.current} / {prog.target}
                      </span>
                    </div>
                    <div
                      style={{
                        height: 5,
                        background: 'rgba(255,255,255,0.07)',
                        borderRadius: 3,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${prog.percentage}%`,
                          background: `linear-gradient(90deg, ${gecko.palette.bodyColor}80, ${gecko.palette.bodyColor})`,
                          borderRadius: 3,
                          transition: 'width 0.5s ease',
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
