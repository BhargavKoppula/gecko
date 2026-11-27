import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { BootScene } from '../game/scenes/BootScene';
import { GameScene } from '../game/scenes/GameScene';
import { GAME_WIDTH, GAME_HEIGHT } from '../game/config/gameConfig';

interface GameViewProps {
  onReady?: () => void;
}

export const GameView: React.FC<GameViewProps> = ({ onReady }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      parent: containerRef.current,
      width: GAME_WIDTH,
      height: GAME_HEIGHT,
      backgroundColor: '#121820',
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { x: 0, y: 0 },
          debug: false,
        },
      },
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: [BootScene, GameScene],
    };

    const game = new Phaser.Game(config);
    gameRef.current = game;

    if (onReady) {
      onReady();
    }

    return () => {
      game.destroy(true);
      gameRef.current = null;
    };
  }, [onReady]);

  return (
    <div
      ref={containerRef}
      id="phaser-container"
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    />
  );
};
