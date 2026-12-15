import { Boot, MenuState } from './scenes/MenuState';
import { Preloader } from './scenes/Preloader';
import { LobbyState } from './scenes/LobbyState';
import { JoinState } from './scenes/JoinState';
import { PlayState } from './scenes/PlayState';
import { AUTO, Game as PhaserGame, Scale } from 'phaser';

//  Find out more information about the Game Config at:
//  https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config = {
    type: AUTO,
    width: 1024,
    height: 768,
    parent: 'game-container',
    backgroundColor: '#028af8',
    dom: {
        createContainer: true
    },
    scale: {
        mode: Scale.FIT,
        autoCenter: Scale.CENTER_BOTH
    },
    scene: [
        Boot,
        Preloader,
        MenuState,
        LobbyState,
        JoinState,
        PlayState,
    ]
};

const StartGame = (parent) => {

    return new PhaserGame({ ...config, parent });

}

export default StartGame;
