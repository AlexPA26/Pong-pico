import { Scene } from 'phaser';
import bgLoopUrl from '../assets/bgloop.png';
import buttonUrl from '../assets/images/ui/button_enabled.png';

export class Boot extends Scene
{
    constructor ()
    {
        super('Boot');
    }

    preload ()
    {
        //  The Boot Scene is typically used to load in any assets you require for your Preloader, such as a game logo or background.
        //  The smaller the file size of the assets, the better, as the Boot Scene itself has no preloader.

        this.load.image('background', 'assets/bg.png');
    }

    create ()
    {
        this.scene.start('Preloader');
    }
}

export class MenuState extends Scene
{
    constructor ()
    {
        super('MenuState');
    }

    preload ()
    {
        this.load.image('menu-background', bgLoopUrl);
        this.load.image('menu-button', buttonUrl);
    }

    create ()
    {
        const background = this.add.tileSprite(
            512,
            384,
            1024,
            768,
            'menu-background'
        );
        background.setScrollFactor(0);
        background.tilePositionX = 0;
        background.tilePositionY = 0;

        this.tweens.add({
            targets: background,
            tilePositionX: 128,
            duration: 4000,
            repeat: -1
        });

        this.createButton(512, 330, 'CREAR SALA', 'LobbyState');
        this.createButton(512, 470, 'UNIRSE A SALA', 'JoinState');
    }

    createButton (x, y, label, targetScene)
    {
        const container = this.add.container(x, y);
        const button = this.add.image(0, 0, 'menu-button')
            .setDisplaySize(320, 96);

        const text = this.add.text(0, 0, label, {
            fontFamily: 'Arial',
            fontSize: 24,
            color: '#ffffff',
            align: 'center',
                        stroke: '#000000',
            strokeThickness: 4,
        }).setOrigin(0.5);

        container.add([ button, text ]);
        container.setSize(320, 96);
        container.setInteractive({ useHandCursor: true });

        container.on('pointerover', () => container.setScale(1.05));
        container.on('pointerout', () => container.setScale(1));
        container.once('pointerup', () => this.scene.start(targetScene));
    }
}
