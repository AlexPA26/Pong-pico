import * as Phaser from 'phaser';
import { Scene } from 'phaser';

export class LobbyState extends Scene
{
    constructor ()
    {
        super('LobbyState');
    }

    create ()
    {
        const { width, height } = this.scale;

        // Fondo negro
        this.cameras.main.setBackgroundColor(0x000000);

        // Línea central decorativa
        const centerLine = this.add.graphics();
        centerLine.fillStyle(0xffffff, 0.25);
        for (let y = 0; y < height; y += 30)
        {
            centerLine.fillRect(width / 2 - 2, y, 4, 15);
        }

        // Título
        const title = this.add.text(width / 2, height / 2 - 140, 'PONG', {
            fontFamily: 'Arial Black',
            fontSize: 120,
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5).setScale(0);

        this.tweens.add({
            targets: title,
            scale: 1,
            duration: 600,
            ease: 'Back.Out'
        });

        // Subtítulo
        this.add.text(width / 2, height / 2 - 40, 'Phaser Edition', {
            fontFamily: 'Arial',
            fontSize: 22,
            color: '#888888'
        }).setOrigin(0.5);

        // Botón JUGAR
        const playBtn = this.add.text(width / 2, height / 2 + 60, '[ JUGAR ]', {
            fontFamily: 'Arial Black',
            fontSize: 36,
            color: '#ffffff'
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        playBtn.on('pointerover', () => playBtn.setColor('#00ff88'));
        playBtn.on('pointerout', () => playBtn.setColor('#ffffff'));
        playBtn.on('pointerdown', () => this.scene.start('Game'));

        // Instrucciones
        this.add.text(
            width / 2,
            height / 2 + 160,
            'Muévete con ↑ ↓  o  W / S\nPrimero en llegar a 5 puntos gana',
            {
                fontFamily: 'Arial',
                fontSize: 18,
                color: '#aaaaaa',
                align: 'center'
            }
        ).setOrigin(0.5);

        // Parpadeo del botón
        this.tweens.add({
            targets: playBtn,
            alpha: 0.4,
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // También con ESPACIO o ENTER
        this.input.keyboard.once('keydown-SPACE', () => this.scene.start('Game'));
        this.input.keyboard.once('keydown-ENTER', () => this.scene.start('Game'));
    }
}