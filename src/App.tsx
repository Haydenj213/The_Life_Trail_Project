import { useRef, useState } from 'react';
import { IRefPhaserGame, PhaserGame } from './PhaserGame';
import MainMenu from './pages/MainMenu';
import IntroPage from './pages/IntroPage';
import CharacterPage from './pages/CharacterPage';
import GameControls from './GameControls';
import GameOverUI from './pages/GameOver';
import MilestonePage from './pages/MilestonePage';
import GameScenario from './pages/GameScenario';

type SceneKey = 'MainMenu' | 'Game' | 'GameOver';

function App()
{
    const [activeScene, setActiveScene] = useState('MainMenu');
    const [activeView, setActiveView] = useState<'menu' | 'intro' | 'character' | 'milestone' | 'scenario' | 'game' | 'gameOver'>('menu');

    //  References to the PhaserGame component (game and scene are exposed)
    const phaserRef = useRef<IRefPhaserGame | null>(null);

    const changeScene = (sceneKey: SceneKey) => {
        const scene = phaserRef.current?.scene;

        if (scene) {
            scene.scene.start(sceneKey);
        }
    }

    // Event emitted from the PhaserGame component
    const currentScene = (scene: Phaser.Scene) => {
        setActiveScene(scene.scene.key);
    }

    return (
        <div id="app">
            <PhaserGame ref={phaserRef} currentActiveScene={currentScene} />
            {activeView === 'menu' && (
                <MainMenu onStart={() => setActiveView('intro')} />
            )}
            {activeView === 'intro' && (
                <IntroPage
                    onBack={() => setActiveView('menu')}
                    onContinue={() => setActiveView('character')}
                />
            )}
            {activeView === 'character' && (
                <CharacterPage
                    onBack={() => setActiveView('intro')}
                    onContinue={() => setActiveView('milestone')}
                />
            )}
            {activeView === 'milestone' && (
                <MilestonePage onStart={() => setActiveView('scenario')} />
            )}
            {activeView === 'scenario' && (
                <GameScenario
                    onStart={() => {
                        setActiveView('game');
                        changeScene('Game');
                    }}
                    onEnd={() => {
                        setActiveView('gameOver');
                        changeScene('GameOver');
                    }}
                />
            )}
            {activeView === 'game' && activeScene === 'Game' && (
                <GameControls onEnd={() => {
                    setActiveView('gameOver');
                    changeScene('GameOver');
                }} />
            )}
            {activeView === 'gameOver' && (
                <GameOverUI
                    onRestart={() => {
                        setActiveView('milestone');
                        changeScene('Game');
                    }}
                    onMainMenu={() => {
                        setActiveView('menu');
                        changeScene('MainMenu');
                    }}
                />
            )}
        </div>
    )
}

export default App
