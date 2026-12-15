import * as Phaser from 'phaser';
import { Scene } from 'phaser';

export class JoinState extends Scene
{
    constructor ()
    {
        super('JoinState');
    }

    init (data)
    {
        // Datos recibidos desde PlayState.js
        this.leftScore = data?.leftScore ?? 0;
        this.rightScore = data?.rightScore ?? 0;
    }

    create ()
    {
        const { width, height } = this.scale;

        this.cameras.main.setBackgroundColor(0x000000);

        const playerWon = this.leftScore > this.rightScore;
        const winnerText = playerWon ? '¡GANASTE!' : 'DERROTA';
        const winnerColor = playerWon ? '#00ff88' : '#ff4444';

        // Título
        const titulo = this.add.text(width / 2, height / 2 - 160, winnerText, {
            fontFamily: 'Arial Black',
            fontSize: 84,
            color: winnerColor,
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5).setScale(0);

        this.tweens.add({
            targets: titulo,
            scale: 1,
            duration: 600,
            ease: 'Back.Out'
        });

        // Marcador final
        this.add.text(width / 2, height / 2 - 40, `${this.leftScore}  -  ${this.rightScore}`, {
            fontFamily: 'Arial Black',
            fontSize: 96,
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 6
        }).setOrigin(0.5);

        // Etiquetas
        this.add.text(width / 2 - 180, height / 2 + 20, 'JUGADOR', {
            fontFamily: 'Arial',
            fontSize: 20,
            color: '#888888'
        }).setOrigin(0.5);

        this.add.text(width / 2 + 180, height / 2 + 20, 'IA', {
            fontFamily: 'Arial',
            fontSize: 20,
            color: '#888888'
        }).setOrigin(0.5);

        // Mensaje de reinicio
        const restartText = this.add.text(
            width / 2,
            height / 2 + 140,
            'Pulsa ESPACIO o haz CLICK para volver a jugar',
            {
                fontFamily: 'Arial',
                fontSize: 22,
                color: '#ffffff'
            }
        ).setOrigin(0.5);

        this.tweens.add({
            targets: restartText,
            alpha: 0.3,
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Reinicio
        this.input.keyboard.once('keydown-SPACE', () => this.startGame());
        this.input.keyboard.once('keydown-ENTER', () => this.startGame());
        this.input.once('pointerdown', () => this.startGame());
    }

    startGame ()
    {
        this.scene.start('Game');
    }
}