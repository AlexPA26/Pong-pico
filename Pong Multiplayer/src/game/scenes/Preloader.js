import { Scene } from 'phaser';

export class Preloader extends Scene
{
    constructor ()
    {
        super('Preloader');
    }

    init ()
    {
        const { width, height } = this.scale;

        this.cameras.main.setBackgroundColor(0x000000);

        this.add.text(width / 2, height / 2 - 60, 'CARGANDO', {
            fontFamily: 'Arial Black',
            fontSize: 48,
            color: '#ffffff'
        }).setOrigin(0.5);

        this.add.rectangle(width / 2, height / 2, 468, 32).setStrokeStyle(2, 0xffffff);

        const bar = this.add.rectangle(width / 2 - 230, height / 2, 4, 28, 0xffffff);

        this.load.on('progress', (progress) => {
            bar.width = 4 + (460 * progress);
        });
    }

    preload ()
    {
        // Nada que precargar para el Pong
    }

    create ()
    {
        this.scene.start('MenuState');
    }
}