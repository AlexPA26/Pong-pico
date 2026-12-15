import { Boot, MenuState } from './scenes/MenuState';
import { Preloader } from './scenes/Preloader';
import { LobbyState } from './scenes/LobbyState';
import { JoinState } from './scenes/JoinState';
import { Game } from './scenes/PlayState';
import { AUTO, Game as PhaserGame, Scale } from 'phaser';

const config = {
    type: AUTO,
    width: 1024,
    height: 768,
    parent: 'game-container',
    backgroundColor: '#000000',
    scale: {
        mode: Scale.FIT,
        autoCenter: Scale.CENTER_BOTH
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [
        Boot,
        Preloader,
        MenuState,
        LobbyState,
        JoinState,
        Game,
    ]
};

const StartGame = (parent) => {

    return new PhaserGame({ ...config, parent });

}

export default StartGame;