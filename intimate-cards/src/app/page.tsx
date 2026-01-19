'use client';

import { useGameState } from '@/hooks/useGameState';
import SetupScreen from '@/components/SetupScreen';
import GameScreen from '@/components/GameScreen';
import EndScreen from '@/components/EndScreen';

export default function Home() {
  const {
    phase,
    playerNames,
    currentCard,
    currentPlayerName,
    otherPlayerName,
    cardsRemaining,
    cardsDrawn,
    totalCards,
    isCardRevealed,
    isDrawing,
    isHydrated,
    startGame,
    drawCard,
    nextCard,
    playAgain,
    newGame,
  } = useGameState();

  // Show loading state while hydrating from localStorage
  if (!isHydrated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-felt-text loading-pulse">Loading...</div>
      </div>
    );
  }

  // Render based on game phase
  switch (phase) {
    case 'setup':
      return <SetupScreen onStart={startGame} />;

    case 'playing':
      return (
        <GameScreen
          currentCard={currentCard}
          currentPlayerName={currentPlayerName}
          otherPlayerName={otherPlayerName}
          cardsRemaining={cardsRemaining}
          cardsDrawn={cardsDrawn}
          totalCards={totalCards}
          isCardRevealed={isCardRevealed}
          isDrawing={isDrawing}
          onDraw={drawCard}
          onNext={nextCard}
          onNewGame={newGame}
        />
      );

    case 'ended':
      return (
        <EndScreen
          playerNames={playerNames}
          onPlayAgain={playAgain}
          onNewPlayers={newGame}
        />
      );

    default:
      return null;
  }
}
