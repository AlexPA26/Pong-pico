import { Scene } from 'phaser';
import bgLoopUrl from '../assets/bgloop.png';
import backUrl from '../assets/images/ui/back.png';
import buttonDisabledUrl from '../assets/images/ui/button_disabled.png';
import buttonEnabledUrl from '../assets/images/ui/button_enabled.png';

export class LobbyState extends Scene
{
    constructor ()
    {
        super('LobbyState');
        this.canStartGame = false;
    }

    init (data)
    {
        if (typeof data?.canStartGame === 'boolean')
        {
            this.canStartGame = data.canStartGame;
        }
    }

    preload ()
    {
        this.load.image('lobby-background', bgLoopUrl);
        this.load.image('lobby-back', backUrl);
        this.load.image('lobby-play-disabled', buttonDisabledUrl);
        this.load.image('lobby-play-enabled', buttonEnabledUrl);
    }

    create ()
    {
        const background = this.add.tileSprite(512, 384, 1024, 768, 'lobby-background');

        this.tweens.add({
            targets: background,
            tilePositionX: 128,
            duration: 4000,
            repeat: -1
        });

        const back = this.add.image(52, 52, 'lobby-back')
            .setDisplaySize(48, 48)
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

        back.on('pointerover', () => back.setScale(1.08));
        back.on('pointerout', () => back.setScale(1));
        back.once('pointerup', () => this.scene.start('MenuState'));

        this.add.text(96, 720, 'IP:', {
            fontFamily: 'Arial',
            fontSize: 28,
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 6
        }).setOrigin(0, 0.5);

        this.add.text(396, 720, 'PUERTO LOCAL:', {
            fontFamily: 'Arial',
            fontSize: 28,
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 5
        }).setOrigin(0, 0.5);

        this.add.text(512, 330, 'Esperando al jugador 2', {
            fontFamily: 'Arial Black',
            fontSize: 38,
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4,
            align: 'center'
        }).setOrigin(0.5);

        this.createPlayButton(512, 470);
    }

    createPlayButton (x, y)
    {
        const texture = this.canStartGame
            ? 'lobby-play-enabled'
            : 'lobby-play-disabled';

        const container = this.add.container(x, y);
        const button = this.add.image(0, 0, texture)
            .setDisplaySize(320, 96);

        const text = this.add.text(0, 0, 'JUGAR', {
            fontFamily: 'Arial',
            fontSize: 24,
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4,
            align: 'center'
        }).setOrigin(0.5);

        container.add([ button, text ]);
        container.setSize(320, 96);

        if (this.canStartGame)
        {
            container.setInteractive({ useHandCursor: true });
            container.on('pointerover', () => container.setScale(1.05));
            container.on('pointerout', () => container.setScale(1));
            container.once('pointerup', () => this.scene.start('PlayState'));
        }
    }
}
