import React, { useState } from 'react';
import {
  X,
  Trophy,
  Compass,
  Check,
  Lock,
  Sparkles,
  Globe,
  Clock,
  Flame,
  Shield,
  HelpCircle,
} from 'lucide-react';
import { PlayerSave } from '../extension/storage/playerSave';
import { GECKO_CHARACTERS, GeckoCharacterDef } from '../game/config/characterConfig';
import { WORLDS_CONFIG, WorldDef } from '../game/config/worldConfig';
import { WorldMasteryEngine } from '../game/systems/WorldMasteryEngine';
import { CREATURES, CreatureDef } from '../game/config/creatureConfig';
import { ACHIEVEMENTS, AchievementDef, getAchievementMetric } from '../game/config/achievementConfig';
import { UNLOCK_CONFIG } from '../game/config/unlockConfig';
import { UnlockEngine } from '../game/systems/UnlockEngine';

interface JournalModalProps {
  playerSave: PlayerSave;
  onSelectGecko: (geckoId: string) => void;
  onSelectWorld: (worldId: string) => void;
  onClose: () => void;
  initialTab?: 'geckos' | 'worlds' | 'creatures' | 'achievements' | 'stats';
}

type TabKey = 'geckos' | 'worlds' | 'creatures' | 'achievements' | 'stats';

export const JournalModal: React.FC<JournalModalProps> = ({
  playerSave,
  onSelectGecko,
  onSelectWorld,
  onClose,
  initialTab = 'achievements',
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);

  const formatTime = (ms: number) => {
    const totalSecs = Math.floor(ms / 1000);
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    if (mins >= 60) {
      const hrs = Math.floor(mins / 60);
      const remMins = mins % 60;
      return `${hrs}h ${remMins}m`;
    }
    return `${mins}m ${secs}s`;
  };

  const formatDate = (timestamp: number) => {
    const d = new Date(timestamp);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(10, 14, 20, 0.94)',
        backdropFilter: 'blur(12px)',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      {/* Journal Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px 8px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '1.25rem' }}>📖</span>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 900, color: '#f8fafc', letterSpacing: '0.5px' }}>
              GECKO JOURNAL
            </h2>
            <div style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 600, letterSpacing: '0.5px' }}>
              Field Records & Discoveries
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            border: 'none',
            borderRadius: '50%',
            width: 30,
            height: 30,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#cbd5e1',
            cursor: 'pointer',
            transition: 'background 0.15s ease',
          }}
          title="Close Journal"
        >
          <X size={18} />
        </button>
      </div>

      {/* 5 Tab Navigation Buttons */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: 4,
          padding: '8px 12px',
          background: 'rgba(0, 0, 0, 0.2)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        {[
          { key: 'achievements', label: 'Trophies', icon: '🏆' },
          { key: 'geckos', label: 'Geckos', icon: '🦎' },
          { key: 'worlds', label: 'Worlds', icon: '🌍' },
          { key: 'creatures', label: 'Fauna', icon: '🪲' },
          { key: 'stats', label: 'Records', icon: '📜' },
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as TabKey)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
                padding: '6px 2px',
                borderRadius: 8,
                background: isActive ? 'rgba(46, 204, 113, 0.15)' : 'transparent',
                border: isActive ? '1px solid rgba(46, 204, 113, 0.4)' : '1px solid transparent',
                color: isActive ? '#2ecc71' : '#94a3b8',
                fontWeight: isActive ? 800 : 600,
                fontSize: '0.66rem',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              <span style={{ fontSize: '0.9rem' }}>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Scrollable Journal Content */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '12px 14px 20px',
        }}
      >
        {/* ================= TAB 1: ACHIEVEMENTS ================= */}
        {activeTab === 'achievements' && (
          <div>
            {/* Header progress banner */}
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(16, 185, 129, 0.1))',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderRadius: 12,
                padding: '10px 14px',
                marginBottom: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#f59e0b' }}>
                  🏆 ACHIEVEMENTS COMPLETED
                </span>
                <span style={{ fontSize: '0.8rem', fontWeight: 900, color: '#f1f5f9' }}>
                  {playerSave.unlocked.achievementIds.length} / {ACHIEVEMENTS.length}
                </span>
              </div>
              <div
                style={{
                  height: 6,
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: 3,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${Math.round((playerSave.unlocked.achievementIds.length / ACHIEVEMENTS.length) * 100)}%`,
                    background: 'linear-gradient(90deg, #f59e0b, #10b981)',
                    borderRadius: 3,
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
            </div>

            {/* Achievement list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {ACHIEVEMENTS.map((ach) => {
                const isUnlocked = playerSave.unlocked.achievementIds.includes(ach.id);
                const current = getAchievementMetric(ach.requirement.type, playerSave);
                const target = ach.requirement.target;
                const pct = Math.min(100, Math.floor((current / target) * 100));

                if (ach.hidden && !isUnlocked) {
                  return (
                    <div
                      key={ach.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: '10px 12px',
                        borderRadius: 10,
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px dashed rgba(255, 255, 255, 0.1)',
                        opacity: 0.7,
                      }}
                    >
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: '50%',
                          background: 'rgba(255, 255, 255, 0.05)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.1rem',
                        }}
                      >
                        🔒
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#94a3b8' }}>
                          Secret Trophy
                        </div>
                        <div style={{ fontSize: '0.68rem', color: '#64748b' }}>
                          Keep exploring to reveal this mystery objective.
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={ach.id}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: isUnlocked ? 'rgba(16, 185, 129, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                      border: isUnlocked
                        ? '1px solid rgba(16, 185, 129, 0.3)'
                        : '1px solid rgba(255, 255, 255, 0.07)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: '1.3rem' }}>{ach.icon}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span
                            style={{
                              fontSize: '0.85rem',
                              fontWeight: 800,
                              color: isUnlocked ? '#10b981' : '#f1f5f9',
                            }}
                          >
                            {ach.name}
                          </span>
                          {isUnlocked && (
                            <span
                              style={{
                                fontSize: '0.62rem',
                                fontWeight: 800,
                                background: 'rgba(16, 185, 129, 0.2)',
                                color: '#10b981',
                                padding: '1px 6px',
                                borderRadius: 8,
                              }}
                            >
                              ✓ DONE
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                          {ach.description}
                        </div>
                      </div>
                    </div>

                    {!isUnlocked && (
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '0.65rem',
                            color: '#64748b',
                            marginBottom: 3,
                          }}
                        >
                          <span>Progress</span>
                          <span>
                            {current.toLocaleString()} / {target.toLocaleString()} ({pct}%)
                          </span>
                        </div>
                        <div
                          style={{
                            height: 4,
                            backgroundColor: 'rgba(255, 255, 255, 0.08)',
                            borderRadius: 2,
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              height: '100%',
                              width: `${pct}%`,
                              backgroundColor: '#38bdf8',
                              borderRadius: 2,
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
        )}

        {/* ================= TAB 2: GECKOS ================= */}
        {activeTab === 'geckos' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {GECKO_CHARACTERS.map((gecko) => {
              const isUnlocked = playerSave.unlocked.geckoIds.includes(gecko.id);
              const isSelected = playerSave.selected.geckoId === gecko.id;
              const rule = UNLOCK_CONFIG.find((r) => r.id === gecko.id && r.category === 'gecko');
              const evalResult = rule ? UnlockEngine.evaluateRule(rule, playerSave) : null;

              return (
                <div
                  key={gecko.id}
                  style={{
                    padding: '12px',
                    borderRadius: 12,
                    background: isSelected
                      ? `linear-gradient(135deg, ${gecko.palette.bodyColor}20, rgba(18, 24, 32, 0.6))`
                      : 'rgba(255, 255, 255, 0.03)',
                    border: isSelected
                      ? `1.5px solid ${gecko.palette.bodyColor}`
                      : '1px solid rgba(255, 255, 255, 0.07)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background: isUnlocked
                          ? `radial-gradient(circle, ${gecko.palette.bodyColor}40 0%, rgba(0,0,0,0) 70%)`
                          : 'rgba(255, 255, 255, 0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.6rem',
                        filter: isUnlocked ? 'none' : 'grayscale(100%) opacity(40%)',
                      }}
                    >
                      🦎
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span
                            style={{
                              fontSize: '0.88rem',
                              fontWeight: 800,
                              color: isUnlocked ? gecko.palette.bodyColor : '#94a3b8',
                            }}
                          >
                            {gecko.name}
                          </span>
                          {isSelected && (
                            <span
                              style={{
                                fontSize: '0.6rem',
                                fontWeight: 800,
                                background: gecko.palette.bodyColor,
                                color: '#0f172a',
                                padding: '1px 6px',
                                borderRadius: 8,
                              }}
                            >
                              EQUIPPED
                            </span>
                          )}
                        </div>

                        {isUnlocked && !isSelected && (
                          <button
                            onClick={() => onSelectGecko(gecko.id)}
                            style={{
                              background: 'rgba(255, 255, 255, 0.08)',
                              border: `1px solid ${gecko.palette.bodyColor}60`,
                              borderRadius: 14,
                              color: gecko.palette.bodyColor,
                              fontSize: '0.68rem',
                              fontWeight: 800,
                              padding: '3px 10px',
                              cursor: 'pointer',
                            }}
                          >
                            Equip
                          </button>
                        )}
                      </div>

                      <div style={{ fontSize: '0.72rem', color: '#cbd5e1', fontStyle: 'italic', marginTop: 2 }}>
                        "{gecko.tagline}"
                      </div>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.68rem', color: '#94a3b8', lineHeight: 1.4 }}>
                    {gecko.description}
                  </div>

                  {!isUnlocked && evalResult && (
                    <div
                      style={{
                        background: 'rgba(0, 0, 0, 0.25)',
                        borderRadius: 8,
                        padding: '6px 10px',
                      }}
                    >
                      {evalResult.progressList.map((prog, idx) => (
                        <div key={idx}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              fontSize: '0.65rem',
                              color: '#f59e0b',
                              fontWeight: 700,
                              marginBottom: 3,
                            }}
                          >
                            <span>🔒 {prog.description}</span>
                            <span>
                              {prog.current} / {prog.target}
                            </span>
                          </div>
                          <div
                            style={{
                              height: 4,
                              backgroundColor: 'rgba(255, 255, 255, 0.08)',
                              borderRadius: 2,
                              overflow: 'hidden',
                            }}
                          >
                            <div
                              style={{
                                height: '100%',
                                width: `${prog.percentage}%`,
                                backgroundColor: '#f59e0b',
                                borderRadius: 2,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ================= TAB 3: WORLDS ================= */}
        {activeTab === 'worlds' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {WORLDS_CONFIG.map((world) => {
              const isUnlocked = playerSave.unlocked.worldIds.includes(world.id);
              const isSelected = playerSave.selected.worldId === world.id;
              const hasPlayed = playerSave.discoveries.worldIdsPlayed.includes(world.id);
              const rule = UNLOCK_CONFIG.find((r) => r.id === world.id && r.category === 'world');
              const evalResult = rule ? UnlockEngine.evaluateRule(rule, playerSave) : null;
              const mastery = WorldMasteryEngine.getSummary(playerSave, world.id);

              return (
                <div
                  key={world.id}
                  style={{
                    padding: '12px',
                    borderRadius: 12,
                    background: isSelected
                      ? `linear-gradient(135deg, ${world.themeColor}20, rgba(18, 24, 32, 0.6))`
                      : 'rgba(255, 255, 255, 0.03)',
                    border: isSelected
                      ? `1.5px solid ${world.themeColor}`
                      : '1px solid rgba(255, 255, 255, 0.07)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: '1.2rem' }}>🌍</span>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span
                            style={{
                              fontSize: '0.88rem',
                              fontWeight: 800,
                              color: isUnlocked ? world.themeColor : '#94a3b8',
                            }}
                          >
                            {world.name}
                          </span>
                          {isSelected && (
                            <span
                              style={{
                                fontSize: '0.6rem',
                                fontWeight: 800,
                                background: world.themeColor,
                                color: '#0f172a',
                                padding: '1px 6px',
                                borderRadius: 8,
                              }}
                            >
                              ACTIVE
                            </span>
                          )}
                          {isUnlocked && (
                            <span
                              style={{
                                fontSize: '0.6rem',
                                fontWeight: 700,
                                color: '#cbd5e1',
                                background: 'rgba(255,255,255,0.08)',
                                padding: '1px 6px',
                                borderRadius: 8,
                              }}
                            >
                              {mastery.tier} ({mastery.percent}%) · {mastery.challengesCompleted}/{mastery.challengesTotal} Challenges
                            </span>
                          )}
                          {hasPlayed && !isSelected && (
                            <span
                              style={{
                                fontSize: '0.6rem',
                                fontWeight: 700,
                                background: 'rgba(255, 255, 255, 0.06)',
                                color: '#94a3b8',
                                padding: '1px 6px',
                                borderRadius: 8,
                              }}
                            >
                              Explored
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#cbd5e1', fontStyle: 'italic' }}>
                          {world.tagline}
                        </div>
                      </div>
                    </div>

                    {isUnlocked && !isSelected && (
                      <button
                        onClick={() => onSelectWorld(world.id)}
                        style={{
                          background: 'rgba(255, 255, 255, 0.08)',
                          border: `1px solid ${world.themeColor}60`,
                          borderRadius: 14,
                          color: world.themeColor,
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          padding: '3px 10px',
                          cursor: 'pointer',
                        }}
                      >
                        Travel
                      </button>
                    )}
                  </div>

                  <div style={{ fontSize: '0.68rem', color: '#94a3b8', lineHeight: 1.4 }}>
                    {world.description}
                  </div>

                  {!isUnlocked && evalResult && (
                    <div
                      style={{
                        background: 'rgba(0, 0, 0, 0.25)',
                        borderRadius: 8,
                        padding: '6px 10px',
                      }}
                    >
                      {evalResult.progressList.map((prog, idx) => (
                        <div key={idx}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              fontSize: '0.65rem',
                              color: '#38bdf8',
                              fontWeight: 700,
                              marginBottom: 3,
                            }}
                          >
                            <span>🔒 {prog.description}</span>
                            <span>
                              {prog.current} / {prog.target}
                            </span>
                          </div>
                          <div
                            style={{
                              height: 4,
                              backgroundColor: 'rgba(255, 255, 255, 0.08)',
                              borderRadius: 2,
                              overflow: 'hidden',
                            }}
                          >
                            <div
                              style={{
                                height: '100%',
                                width: `${prog.percentage}%`,
                                backgroundColor: '#38bdf8',
                                borderRadius: 2,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ================= TAB 4: CREATURES (FAUNA) ================= */}
        {activeTab === 'creatures' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                fontSize: '0.72rem',
                color: '#94a3b8',
                background: 'rgba(255, 255, 255, 0.04)',
                padding: '8px 12px',
                borderRadius: 8,
                lineHeight: 1.4,
              }}
            >
              Living species encountered during vertical climbs. Discovered creatures unlock journal lore and track total specimens caught.
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {CREATURES.map((creature) => {
                const isDiscovered = playerSave.discoveries.creatureIds.includes(creature.id);

                return (
                  <div
                    key={creature.id}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: isDiscovered ? 'rgba(255, 255, 255, 0.04)' : 'rgba(255, 255, 255, 0.015)',
                      border: isDiscovered
                        ? `1px solid ${creature.rarityColor}40`
                        : '1px dashed rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: '50%',
                          background: isDiscovered
                            ? `radial-gradient(circle, ${creature.rarityColor}30 0%, rgba(0,0,0,0) 70%)`
                            : 'rgba(255, 255, 255, 0.04)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.4rem',
                          filter: isDiscovered ? 'none' : 'grayscale(100%) opacity(30%)',
                        }}
                      >
                        {isDiscovered ? creature.emoji : '❓'}
                      </div>

                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span
                            style={{
                              fontSize: '0.85rem',
                              fontWeight: 800,
                              color: isDiscovered ? '#f1f5f9' : '#64748b',
                            }}
                          >
                            {isDiscovered ? creature.name : 'Unknown Specimen'}
                          </span>
                          <span
                            style={{
                              fontSize: '0.6rem',
                              fontWeight: 800,
                              color: creature.rarityColor,
                              border: `1px solid ${creature.rarityColor}60`,
                              padding: '1px 5px',
                              borderRadius: 6,
                            }}
                          >
                            {creature.rarity}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>
                          {isDiscovered
                            ? creature.id === 'fly'
                              ? `Total Collected: ${playerSave.stats.insectsCollected}`
                              : creature.id === 'golden_firefly'
                              ? `Golden Caught: ${playerSave.stats.goldenInsectsCollected}`
                              : 'Discovered in the wild'
                            : `Hint: ${creature.hint}`}
                        </div>
                      </div>
                    </div>

                    {isDiscovered && (
                      <div style={{ fontSize: '0.68rem', color: '#cbd5e1', lineHeight: 1.4 }}>
                        {creature.description}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= TAB 5: STATS & RUN HISTORY ================= */}
        {activeTab === 'stats' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Summary stat cards */}
            <div>
              <div
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: '#94a3b8',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: 8,
                }}
              >
                Career Statistics
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: 8,
                }}
              >
                {[
                  { label: 'Total Runs', val: playerSave.stats.totalRuns.toLocaleString(), icon: '🧗' },
                  { label: 'Max Height', val: `${playerSave.stats.bestHeight}m`, icon: '🏔️' },
                  { label: 'High Score', val: playerSave.stats.highScore.toLocaleString(), icon: '⭐' },
                  { label: 'Total Height', val: `${playerSave.stats.totalHeight.toLocaleString()}m`, icon: '📐' },
                  { label: 'Insects Eaten', val: playerSave.stats.insectsCollected.toLocaleString(), icon: '🪰' },
                  { label: 'Golden Fireflies', val: playerSave.stats.goldenInsectsCollected.toLocaleString(), icon: '✨' },
                  { label: 'Max Combo', val: `${playerSave.stats.highestCombo}×`, icon: '⚡' },
                  { label: 'Play Time', val: formatTime(playerSave.stats.totalPlayTimeMs), icon: '⏱️' },
                ].map((st, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                      borderRadius: 10,
                      padding: '8px 10px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.65rem', color: '#94a3b8' }}>
                      <span>{st.icon}</span>
                      <span>{st.label}</span>
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#f1f5f9', marginTop: 2 }}>
                      {st.val}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Run History List */}
            <div>
              <div
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: '#94a3b8',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: 8,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span>Recent Run Log</span>
                <span style={{ fontSize: '0.62rem', color: '#64748b' }}>
                  Last {playerSave.history.length} runs
                </span>
              </div>

              {playerSave.history.length === 0 ? (
                <div
                  style={{
                    padding: '24px 16px',
                    textAlign: 'center',
                    color: '#64748b',
                    fontSize: '0.75rem',
                    background: 'rgba(255, 255, 255, 0.02)',
                    borderRadius: 10,
                  }}
                >
                  No climbs recorded yet. Complete a run to start logging history!
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 6 }}>
                  {playerSave.history.map((run) => (
                    <div
                      key={run.id}
                      style={{
                        padding: '8px 10px',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#f1f5f9' }}>
                            {run.height}m
                          </span>
                          <span style={{ fontSize: '0.65rem', color: '#94a3b8' }}>
                            • {run.score.toLocaleString()} pts
                          </span>
                          <span style={{ fontSize: '0.65rem', color: '#64748b' }}>
                            • {run.deathReason === 'hazard' ? '🕷️ Hazard' : '🪂 Fall'}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.6rem', color: '#64748b', marginTop: 2 }}>
                          {formatDate(run.timestamp)} • ⏱️ {Math.round(run.durationMs / 1000)}s • 🪰 {run.insectsCollected}
                        </div>
                      </div>

                      <div style={{ textAlign: 'right', fontSize: '0.65rem', color: '#94a3b8', textTransform: 'capitalize' }}>
                        <div>🌍 {run.worldId}</div>
                        <div style={{ color: '#64748b' }}>🦎 {run.geckoId}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
