import * as Phaser from 'phaser';
import { Scene } from 'phaser';

export class Game extends Scene
{
    constructor ()
    {
        super('Game');
    }

    create ()
    {
        // Chequeo defensivo: si physics no está configurado, avisar
        if (!this.physics)
        {
            this.cameras.main.setBackgroundColor(0x330000);
            this.add.text(512, 384, 'ERROR: falta configurar physics\nen main.js', {
                fontFamily: 'Arial',
                fontSize: 22,
                color: '#ff4444',
                align: 'center'
            }).setOrigin(0.5);
            console.error('[Pong] physics no está configurado en main.js');
            return;
        }

        const { width, height } = this.scale;

        // Fondo negro
        this.cameras.main.setBackgroundColor(0x000000);

        // Línea central discontinua
        const centerLine = this.add.graphics();
        centerLine.fillStyle(0xffffff, 1);
        for (let y = 0; y < height; y += 30)
        {
            centerLine.fillRect(width / 2 - 2, y, 4, 15);
        }

        // Marcador
        this.scoreLeft = 0;
        this.scoreRight = 0;
        this.scoreText = this.add.text(width / 2, 40, '0    0', {
            fontFamily: 'Arial Black',
            fontSize: 64,
            color: '#ffffff'
        }).setOrigin(0.5);

        // Palas
        this.leftPaddle = this.add.rectangle(30, height / 2, 15, 100, 0xffffff);
        this.physics.add.existing(this.leftPaddle, true);

        this.rightPaddle = this.add.rectangle(width - 30, height / 2, 15, 100, 0xffffff);
        this.physics.add.existing(this.rightPaddle, true);

        // Pelota
        this.ball = this.add.circle(width / 2, height / 2, 10, 0xffffff);
        this.physics.add.existing(this.ball);
        this.ball.body.setBounce(1, 1);
        this.ball.body.setCollideWorldBounds(true);
        this.ball.body.setCircle(10);

        // Colisiones
        this.physics.add.collider(this.ball, this.leftPaddle, () => this.hitPaddle(this.leftPaddle));
        this.physics.add.collider(this.ball, this.rightPaddle, () => this.hitPaddle(this.rightPaddle));

        // Controles
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keys = this.input.keyboard.addKeys('W,S');

        // Velocidad inicial
        this.ballSpeed = 400;
        this.resetBall(Math.random() > 0.5 ? 1 : -1);

        // Texto de ayuda
        this.add.text(width / 2, height - 40, 'Flechas / W-S para mover', {
            fontFamily: 'Arial',
            fontSize: 16,
            color: '#888888'
        }).setOrigin(0.5);
    }

    update (time, delta)
    {
        // Guard defensivo
        if (!this.ball || !this.leftPaddle || !this.rightPaddle) return;

        const { height } = this.scale;
        const paddleSpeed = 600;
        const dt = delta / 1000;

        // Pala izquierda (jugador)
        if (this.cursors.up.isDown || this.keys.W.isDown)
            this.leftPaddle.y -= paddleSpeed * dt;
        else if (this.cursors.down.isDown || this.keys.S.isDown)
            this.leftPaddle.y += paddleSpeed * dt;

        const halfH = this.leftPaddle.height / 2;
        this.leftPaddle.y = Phaser.Math.Clamp(this.leftPaddle.y, halfH, height - halfH);
        this.leftPaddle.body.updateFromGameObject();

        // Pala derecha (IA)
        const aiSpeed = 380;
        const diff = this.ball.y - this.rightPaddle.y;
        if (Math.abs(diff) > 10)
            this.rightPaddle.y += Math.sign(diff) * aiSpeed * dt;

        this.rightPaddle.y = Phaser.Math.Clamp(this.rightPaddle.y, halfH, height - halfH);
        this.rightPaddle.body.updateFromGameObject();

        // Puntuación
        if (this.ball.x < 0)
        {
            this.scoreRight++;
            this.updateScore();
            this.resetBall(1);
        }
        else if (this.ball.x > this.scale.width)
        {
            this.scoreLeft++;
            this.updateScore();
            this.resetBall(-1);
        }
    }

    hitPaddle (paddle)
    {
        this.ballSpeed = Math.min(this.ballSpeed + 20, 900);
        const angle = Phaser.Math.Between(-45, 45);
        const rad = Phaser.Math.DegToRad(angle);
        const direction = paddle === this.leftPaddle ? 1 : -1;
        this.ball.body.setVelocity(
            Math.cos(rad) * this.ballSpeed * direction,
            Math.sin(rad) * this.ballSpeed
        );
    }

    resetBall (direction)
    {
        const { width, height } = this.scale;
        this.ball.setPosition(width / 2, height / 2);
        this.ball.body.setVelocity(0, 0);
        this.ballSpeed = 400;

        const angle = Phaser.Math.Between(-30, 30);
        const rad = Phaser.Math.DegToRad(angle);

        this.ball.body.setVelocity(
            Math.cos(rad) * this.ballSpeed * direction,
            Math.sin(rad) * this.ballSpeed
        );
    }

    updateScore ()
    {
        this.scoreText.setText(`${this.scoreLeft}    ${this.scoreRight}`);

        if (this.scoreLeft >= 5 || this.scoreRight >= 5)
        {
            // ⚠️ Key correcta: 'JoinState' (no 'GameOver')
            this.scene.start('JoinState', {
                leftScore: this.scoreLeft,
                rightScore: this.scoreRight
            });
        }
    }
}