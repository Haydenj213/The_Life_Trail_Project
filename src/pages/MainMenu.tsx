interface MainMenuProps
{
    onStart: () => void;
}

const MainMenu = ({ onStart }: MainMenuProps) => {
    return (
        <div className="menu-ui">
            <h1>Are you ready to talk money?</h1>
            <button className="button" onClick={onStart}>New Game</button>
        </div>
    );
};

export default MainMenu;