interface MainMenuProps
{
    onStart: () => void;
}

const MainMenu = ({ onStart }: MainMenuProps) => {
    return (
        <div className="menu-ui">
            <img src="/assets/logo.png" alt="Logo" className="logo" style={{ width: '100px', height: '100px' }} />
            <h1>THE LIFE TRAIL</h1>
            <h2>Are you ready to talk money?</h2>
            <button className="button" onClick={onStart}>New Game</button>
        </div>
    );
};

export default MainMenu;