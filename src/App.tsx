import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameView } from './components/GameView';
import { StartScreen } from './components/StartScreen';
import { GameHUD } from './components/GameHUD';
import { GameOverScreen } from './components/GameOverScreen';
import { EventBus } from './game/systems/EventBus';
import { loadPlayerSave, savePlayerSave } from './extension/storage/storageService';
import { PlayerSave, DEFAULT_PLAYER_SAVE } from './extension/storage/playerSave';
import { UnlockEngine } from './game/systems/UnlockEngine';
import { AchievementEngine } from './game/systems/AchievementEngine';
import { ACHIEVEMENTS } from './game/config/achievementConfig';
import { DailyChallengeEngine } from './game/systems/DailyChallengeEngine';
import { WorldChallengeEngine } from './game/systems/WorldChallengeEngine';
import { WorldMasteryEngine } from './game/systems/WorldMasteryEngine';
import { DAILY_CHALLENGES, DailyChallengeDef } from './game/config/dailyChallengeConfig';
import { sounds } from './game/utils/soundManager';
import { GeckoCollectionModal } from './components/GeckoCollectionModal';
import { WorldCollectionModal } from './components/WorldCollectionModal';
import { JournalModal } from './components/JournalModal';

type GameState = 'START' | 'PLAYING' | 'GAME_OVER';

export const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('START');
  const [currentScore, setCurrentScore] = useState<number>(0);
  const [currentHeight, setCurrentHeight] = useState<number>(0);
  const [currentCombo, setCurrentCombo] = useState<number>(1);
  const [currentComboCount, setCurrentComboCount] = useState<number>(0);
  const [deathReason, setDeathReason] = useState<'fall' | 'hazard'>('fall');
  const [isMuted, setIsMuted] = useState<boolean>(() => sounds.getMuted());
  const [playerSave, setPlayerSave] = useState<PlayerSave>(DEFAULT_PLAYER_SAVE);
  const [isNewBest, setIsNewBest] = useState<boolean>(false);
  const [unlockBanner, setUnlockBanner] = useState<string | null>(null);
  const [showGeckoModal, setShowGeckoModal] = useState<boolean>(false);
  const [showWorldModal, setShowWorldModal] = useState<boolean>(false);
  const [showJournalModal, setShowJournalModal] = useState<boolean>(false);
  const [journalInitialTab, setJournalInitialTab] = useState<
    'achievements' | 'geckos' | 'worlds' | 'creatures' | 'stats'
  >('achievements');
  const [dailyChallenge, setDailyChallenge] = useState<DailyChallengeDef>(DAILY_CHALLENGES[0]);

  // Keep a ref to playerSave for synchronous access inside event callbacks
  const saveRef = useRef<PlayerSave>(DEFAULT_PLAYER_SAVE);
  saveRef.current = playerSave;

  // Load persistent save on mount and sync daily challenge & initial unlocks
  useEffect(() => {
    loadPlayerSave().then((save) => {
      const challenge = DailyChallengeEngine.syncDailyChallenge(save);
      setDailyChallenge(challenge);
      AchievementEngine.checkAndApplyAchievements(save);
      UnlockEngine.checkAndApplyUnlocks(save);
      savePlayerSave(save);
      setPlayerSave(save);
    });
  }, []);

  const handleToggleSound = useCallback(() => {
    const muted = sounds.toggleMute();
    setIsMuted(muted);
    setPlayerSave((prev) => {
      const updated = { ...prev, settings: { ...prev.settings, soundMuted: muted } };
      savePlayerSave(updated);
      return updated;
    });
  }, []);

  // Listen to Phaser Game events
  useEffect(() => {
    const handleScoreChanged = ({
      score,
      height,
      combo = 1,
      comboCount = 0,
    }: {
      score: number;
      height: number;
      combo?: number;
      comboCount?: number;
    }) => {
      setCurrentScore(score);
      setCurrentHeight(height);
      setCurrentCombo(combo);
      setCurrentComboCount(comboCount);
    };

    const handleGameOver = ({
      score,
      height,
      reason = 'fall',
      durationMs = 1000,
      insectsCollected = 0,
      goldenInsectsCollected = 0,
      highestCombo = 1,
      geckoId = 'classic',
      worldId = 'jungle',
    }: {
      score: number;
      height: number;
      reason?: 'fall' | 'hazard';
      durationMs?: number;
      insectsCollected?: number;
      goldenInsectsCollected?: number;
      highestCombo?: number;
      geckoId?: string;
      worldId?: string;
    }) => {
      setCurrentScore(score);
      setCurrentHeight(height);
      setDeathReason(reason);
      setCurrentCombo(1);
      setCurrentComboCount(0);

      // Record completed run through centralized UnlockEngine
      const currentSaveCopy: PlayerSave = JSON.parse(JSON.stringify(saveRef.current));
      const {
        updatedSave,
        newlyUnlockedGeckos,
        newlyUnlockedWorlds,
        newlyUnlockedAchievements,
        isNewHighScore,
      } = UnlockEngine.recordCompletedRun(currentSaveCopy, {
        height,
        score,
        durationMs,
        insectsCollected,
        goldenInsectsCollected,
        highestCombo,
        geckoId,
        worldId,
        deathReason: reason,
      });

      // Update daily challenge progress
      const dailyCompleted = DailyChallengeEngine.updateProgress(updatedSave, {
        height,
        durationMs,
        insectsCollected,
        highestCombo,
      });

      // Update world-specific challenges & mastery
      WorldChallengeEngine.updateProgress(updatedSave, {
        worldId,
        height,
        durationMs,
        insectsCollected,
        highestCombo,
      });
      WorldMasteryEngine.recordRun(updatedSave, {
        worldId,
        height,
        durationMs,
        insectsCollected,
      });

      savePlayerSave(updatedSave);
      setPlayerSave(updatedSave);

      if (isNewHighScore) {
        setIsNewBest(true);
        sounds.playNewBestFanfare();
      } else {
        setIsNewBest(false);
      }

      // Show notification banner for unlock / achievement / daily
      if (dailyCompleted) {
        const todayChallenge = DailyChallengeEngine.getChallengeForDate(updatedSave.daily.dateKey);
        setUnlockBanner(`⭐ Daily Challenge Complete: ${todayChallenge.title}!`);
        setTimeout(() => setUnlockBanner(null), 5000);
      } else if (newlyUnlockedGeckos.length > 0 || newlyUnlockedWorlds.length > 0) {
        const item = newlyUnlockedGeckos[0] || newlyUnlockedWorlds[0];
        setUnlockBanner(`New Unlock Available: ${item.toUpperCase()}! Check your collections.`);
        setTimeout(() => setUnlockBanner(null), 5000);
      } else if (newlyUnlockedAchievements.length > 0) {
        const achDef = ACHIEVEMENTS.find((a) => a.id === newlyUnlockedAchievements[0]);
        setUnlockBanner(`🏆 Trophy Earned: ${achDef ? achDef.name : newlyUnlockedAchievements[0]}!`);
        setTimeout(() => setUnlockBanner(null), 5000);
      }

      setGameState('GAME_OVER');
    };

    EventBus.on('score-changed', handleScoreChanged);
    EventBus.on('game-over', handleGameOver);

    return () => {
      EventBus.off('score-changed', handleScoreChanged);
      EventBus.off('game-over', handleGameOver);
    };
  }, []);

  const handleStartGame = useCallback(() => {
    setCurrentScore(0);
    setCurrentHeight(0);
    setCurrentCombo(1);
    setCurrentComboCount(0);
    setIsNewBest(false);
    setGameState('PLAYING');
    EventBus.emit('start-game', {
      geckoId: playerSave.selected.geckoId,
      worldId: playerSave.selected.worldId,
    });
  }, [playerSave.selected]);

  const handleRestartGame = useCallback(() => {
    setCurrentScore(0);
    setCurrentHeight(0);
    setCurrentCombo(1);
    setCurrentComboCount(0);
    setIsNewBest(false);
    setGameState('PLAYING');
    EventBus.emit('restart-game', {
      geckoId: playerSave.selected.geckoId,
      worldId: playerSave.selected.worldId,
    });
  }, [playerSave.selected]);

  const handleHome = useCallback(() => {
    setGameState('START');
  }, []);

  const handleSelectGecko = useCallback((geckoId: string) => {
    setPlayerSave((prev) => {
      const updated: PlayerSave = {
        ...prev,
        selected: {
          ...prev.selected,
          geckoId,
        },
      };
      savePlayerSave(updated);
      return updated;
    });
  }, []);

  const handleSelectWorld = useCallback((worldId: string) => {
    setPlayerSave((prev) => {
      const updated: PlayerSave = {
        ...prev,
        selected: {
          ...prev.selected,
          worldId,
        },
      };
      savePlayerSave(updated);
      return updated;
    });
  }, []);

  const handleOpenJournal = useCallback(
    (tab: 'achievements' | 'geckos' | 'worlds' | 'creatures' | 'stats' = 'achievements') => {
      setJournalInitialTab(tab);
      setShowJournalModal(true);
    },
    []
  );

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: '#121820',
      }}
    >
      {/* Phaser Canvas */}
      <GameView />

      {/* Unlock & Achievement Notification Toast */}
      {unlockBanner && (
        <div
          style={{
            position: 'absolute',
            top: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'linear-gradient(90deg, #f59e0b, #10b981)',
            color: '#fff',
            fontWeight: 800,
            fontSize: '0.82rem',
            padding: '8px 16px',
            borderRadius: 24,
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
            zIndex: 99,
            whiteSpace: 'nowrap',
            animation: 'fadeIn 0.3s ease',
          }}
        >
          {unlockBanner}
        </div>
      )}

      {/* React UI Overlays */}
      {gameState === 'START' && (
        <StartScreen
          onPlay={handleStartGame}
          highScore={playerSave.stats.highScore}
          maxHeight={playerSave.stats.bestHeight}
          isMuted={isMuted}
          selectedGeckoId={playerSave.selected.geckoId}
          selectedWorldId={playerSave.selected.worldId}
          dailyChallenge={dailyChallenge}
          dailyState={playerSave.daily}
          onOpenGeckoSelect={() => setShowGeckoModal(true)}
          onOpenWorldSelect={() => setShowWorldModal(true)}
          onOpenJournal={handleOpenJournal}
          onToggleSound={handleToggleSound}
        />
      )}

      {/* Gecko Character Collection Modal */}
      {showGeckoModal && (
        <GeckoCollectionModal
          playerSave={playerSave}
          onSelectGecko={handleSelectGecko}
          onClose={() => setShowGeckoModal(false)}
        />
      )}

      {/* World Collection Modal */}
      {showWorldModal && (
        <WorldCollectionModal
          playerSave={playerSave}
          onSelectWorld={handleSelectWorld}
          onClose={() => setShowWorldModal(false)}
        />
      )}

      {/* Gecko Journal Modal */}
      {showJournalModal && (
        <JournalModal
          playerSave={playerSave}
          initialTab={journalInitialTab}
          onSelectGecko={handleSelectGecko}
          onSelectWorld={handleSelectWorld}
          onClose={() => setShowJournalModal(false)}
        />
      )}

      {gameState === 'PLAYING' && (
        <GameHUD
          score={currentScore}
          height={currentHeight}
          combo={currentCombo}
          comboCount={currentComboCount}
        />
      )}

      {gameState === 'GAME_OVER' && (
        <GameOverScreen
          score={currentScore}
          height={currentHeight}
          reason={deathReason}
          isNewBest={isNewBest}
          onPlayAgain={handleRestartGame}
          onHome={handleHome}
          onOpenJournal={() => handleOpenJournal('stats')}
        />
      )}
    </div>
  );
};
