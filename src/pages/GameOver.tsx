interface GameOverUIProps
{
    onRestart: () => void;
    onMainMenu: () => void;
}

const GameOverUI = ({ onRestart, onMainMenu }: GameOverUIProps) => {
    return (
        <div className="menu-ui">
            <h1>Game Over</h1>
            <div>
                <button className="button" onClick={onRestart}>Play Again</button>
                <button className="button" onClick={onMainMenu}>Main Menu</button>
            </div>
        </div>
    );
};

export default GameOverUI;
