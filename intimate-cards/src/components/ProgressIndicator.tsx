interface ProgressIndicatorProps {
    current: number;
    total: number;
}

export default function ProgressIndicator({ current, total }: ProgressIndicatorProps) {
    const displayCurrent = Math.max(0, current);
    const percentage = (displayCurrent / total) * 100;

    return (
        <div className="flex items-center gap-3">
            {/* Text indicator */}
            <span className="text-felt-text text-sm font-medium">
                <span className="text-white">{displayCurrent}</span>
                <span className="text-felt-text/60"> / {total}</span>
            </span>

            {/* Progress bar */}
            <div className="w-20 md:w-24 h-2 bg-felt-dark rounded-full overflow-hidden border border-felt-border/50">
                <div
                    className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full progress-bar"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}
