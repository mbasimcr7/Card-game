'use client';

import { useState } from 'react';

interface SetupScreenProps {
    onStart: (player1: string, player2: string) => void;
}

export default function SetupScreen({ onStart }: SetupScreenProps) {
    const [player1, setPlayer1] = useState('');
    const [player2, setPlayer2] = useState('');
    const [error, setError] = useState('');

    const handleStart = () => {
        const name1 = player1.trim();
        const name2 = player2.trim();

        if (!name1 || !name2) {
            setError('Both players need names to start');
            return;
        }

        if (name1.toLowerCase() === name2.toLowerCase()) {
            setError('Players need different names');
            return;
        }

        setError('');
        onStart(name1, name2);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && player1.trim() && player2.trim()) {
            handleStart();
        }
    };

    const isValid = player1.trim() && player2.trim();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12 screen-enter">
            {/* Logo / Title */}
            <div className="text-center mb-12">
                <div className="text-gold text-3xl mb-4">♠ ♥ ♦ ♣</div>
                <h1 className="font-serif text-4xl md:text-5xl text-white mb-3 tracking-tight">
                    Intimate Cards
                </h1>
                <p className="text-felt-text text-lg">
                    A conversation game for two
                </p>
            </div>

            {/* Player Inputs */}
            <div className="w-full max-w-sm space-y-5">
                <div>
                    <label htmlFor="player1" className="block text-felt-text text-sm mb-2 font-medium">
                        Player 1
                    </label>
                    <input
                        id="player1"
                        type="text"
                        value={player1}
                        onChange={(e) => setPlayer1(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Enter name"
                        className="w-full px-4 py-3.5 rounded-xl bg-felt-dark border-2 border-felt-border 
                       text-white placeholder-felt-text/40 focus:outline-none 
                       focus:border-gold transition-all duration-200
                       text-lg"
                        maxLength={20}
                        autoComplete="off"
                        autoFocus
                    />
                </div>

                <div>
                    <label htmlFor="player2" className="block text-felt-text text-sm mb-2 font-medium">
                        Player 2
                    </label>
                    <input
                        id="player2"
                        type="text"
                        value={player2}
                        onChange={(e) => setPlayer2(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Enter name"
                        className="w-full px-4 py-3.5 rounded-xl bg-felt-dark border-2 border-felt-border 
                       text-white placeholder-felt-text/40 focus:outline-none 
                       focus:border-gold transition-all duration-200
                       text-lg"
                        maxLength={20}
                        autoComplete="off"
                    />
                </div>

                {/* Error Message */}
                {error && (
                    <p className="text-red-400 text-sm text-center animate-fade-in">{error}</p>
                )}

                {/* Start Button */}
                <button
                    onClick={handleStart}
                    disabled={!isValid}
                    className="w-full py-4 mt-4 rounded-xl bg-gold text-felt-dark font-bold
                     text-lg btn-primary
                     disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none
                     focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 
                     focus:ring-offset-felt"
                >
                    Start Game
                </button>
            </div>

            {/* Sync Instruction */}
            <p className="text-felt-text/60 text-sm text-center mt-10 max-w-xs leading-relaxed">
                Playing remotely? Start at the same time to stay in sync.
            </p>
        </div>
    );
}
