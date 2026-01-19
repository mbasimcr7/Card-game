interface TurnIndicatorProps {
    currentPlayerName: string;
    isCardRevealed: boolean;
}

export default function TurnIndicator({ currentPlayerName, isCardRevealed }: TurnIndicatorProps) {
    return (
        <div className="text-center">
            <p className="text-felt-text text-sm uppercase tracking-wider mb-1">
                {isCardRevealed ? 'Card revealed' : 'Current turn'}
            </p>
            <p className="text-white text-xl font-medium">
                {currentPlayerName}
                {!isCardRevealed && <span className="text-gold ml-2">draws</span>}
            </p>
        </div>
    );
}
