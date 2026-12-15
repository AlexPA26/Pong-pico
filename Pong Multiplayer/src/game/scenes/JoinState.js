import { Scene } from 'phaser';
import bgLoopUrl from '../assets/bgloop.png';
import backUrl from '../assets/images/ui/back.png';
import buttonUrl from '../assets/images/ui/button_enabled.png';

export class JoinState extends Scene
{
    constructor ()
    {
        super('JoinState');
        this.isConnectionValid = true;
    }

    init (data)
    {
        if (typeof data?.isConnectionValid === 'boolean')
        {
            this.isConnectionValid = data.isConnectionValid;
        }
    }

    preload ()
    {
        this.load.image('join-background', bgLoopUrl);
        this.load.image('join-back', backUrl);
        this.load.image('join-button', buttonUrl);
    }

    create ()
    {
        const background = this.add.tileSprite(512, 384, 1024, 768, 'join-background');

        this.tweens.add({
            targets: background,
            tilePositionX: 128,
            duration: 4000,
            repeat: -1
        });

        const back = this.add.image(52, 52, 'join-back')
            .setDisplaySize(48, 48)
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

        back.on('pointerover', () => back.setScale(1.08));
        back.on('pointerout', () => back.setScale(1));
        back.once('pointerup', () => this.scene.start('MenuState'));

        this.createTextInput(512, 300, 'IP aquí', 'ip-address');
        this.createTextInput(512, 390, 'Puerto aquí', 'port');

        this.createJoinButton(512, 500);
    }

    createTextInput (x, y, placeholder, type)
    {
        const input = document.createElement('input');
        input.type = type === 'port' ? 'number' : 'text';
        input.placeholder = placeholder;
        input.style.width = '320px';
        input.style.height = '64px';
        input.style.boxSizing = 'border-box';
        input.style.padding = '0 18px';
        input.style.border = '3px solid #000000';
        input.style.borderRadius = '12px';
        input.style.background = '#ffffff';
        input.style.color = '#111111';
        input.style.fontFamily = 'Arial';
        input.style.fontSize = '24px';
        input.style.outline = 'none';

        this.add.dom(x, y, input);
    }

    createJoinButton (x, y)
    {
        const container = this.add.container(x, y);
        const button = this.add.image(0, 0, 'join-button')
            .setDisplaySize(320, 96);

        const text = this.add.text(0, 0, 'UNIRSE', {
            fontFamily: 'Arial',
            fontSize: 24,
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4,
            align: 'center'
        }).setOrigin(0.5);

        container.add([ button, text ]);
        container.setSize(320, 96);
        container.setInteractive({ useHandCursor: true });

        container.on('pointerover', () => container.setScale(1.05));
        container.on('pointerout', () => container.setScale(1));
        container.once('pointerup', () => {
            if (this.isConnectionValid)
            {
                this.scene.start('PlayState');
            }
        });
    }
}
