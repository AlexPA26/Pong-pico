import { Boot } from './scenes/MenuState';
import { Preloader } from './scenes/Preloader';
import { MainMenu } from './scenes/LobbyState';
import { Game } from './scenes/PlayState';
import { GameOver } from './scenes/JoinState';
import { AUTO, Game as PhaserGame, Scale } from 'phaser';

//  Find out more information about the Game Config at:
//  https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config = {
    type: AUTO,
    width: 1024,
    height: 768,
    parent: 'game-container',
    backgroundColor: '#028af8',
    scale: {
        mode: Scale.FIT,
        autoCenter: Scale.CENTER_BOTH
    },
    scene: [
        Boot,
        Preloader,
        MainMenu,
        Game,
        GameOver
    ]
};

const StartGame = (parent) => {

    return new PhaserGame({ ...config, parent });

}

export default StartGame;
