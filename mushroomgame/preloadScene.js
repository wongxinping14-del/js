class preloadScene extends Phaser.Scene {

    constructor ()
    {
        super({ key: 'preloadScene' });
    }


    preload ()
    {
        // Load background music
        this.load.audio('ma1bgm', 'assets/ma1bgm.mp3');

        // Load attack sound effect
        this.load.audio('attack', 'assets/attack.mp3');

        // Load pickup sound effect
        this.load.audio('pickup', 'assets/pickup.mp3');

        // Load win sound effect
        this.load.audio('win', 'assets/win.mp3');

        // Load start screen image
        this.load.image('startBg', 'assets/start.png');

        // Load game over screen image
        this.load.image('gameOverImg', 'assets/gameOverScreen.png');

        // Load heart icon for player lives
        this.load.image('heartIcon', 'assets/HeartIcon.png');

        // Load player fox spritesheet (6 columns x 4 rows, 256x256 frames)
        this.load.spritesheet(
            'foxPlayer',
            'assets/fox.player.png',
            {
                frameWidth: 256,
                frameHeight: 256,
            }
        );
    }

    create () {

        console.log("preloadScene")

        // Row 0 = down, row 1 = up, row 2 = left, row 3 = right
        if (!this.anims.exists('fox-walk-down')) {
            this.anims.create({
                key: 'fox-walk-down',
                frames: this.anims.generateFrameNumbers('foxPlayer', {
                    start: 0,
                    end: 5,
                }),
                frameRate: 8,
                repeat: -1,
            });

            this.anims.create({
                key: 'fox-walk-up',
                frames: this.anims.generateFrameNumbers('foxPlayer', {
                    start: 6,
                    end: 11,
                }),
                frameRate: 8,
                repeat: -1,
            });

            this.anims.create({
                key: 'fox-walk-left',
                frames: this.anims.generateFrameNumbers('foxPlayer', {
                    start: 12,
                    end: 17,
                }),
                frameRate: 8,
                repeat: -1,
            });

            this.anims.create({
                key: 'fox-walk-right',
                frames: this.anims.generateFrameNumbers('foxPlayer', {
                    start: 18,
                    end: 23,
                }),
                frameRate: 8,
                repeat: -1,
            });
        }

        // Start screen image, scaled to cover the game canvas
        const { width, height } = this.scale;

        const startBg = this.add.image(
            width / 2,
            height / 2,
            'startBg'
        );

        const coverScale = Math.max(
            width / startBg.width,
            height / startBg.height
        );

        startBg
            .setScale(coverScale)
            .setScrollFactor(0)
            .setDepth(-1);

        // Background music (loops across all levels)
        this.bgm = this.sound.get('ma1bgm') ||
                   this.sound.add('ma1bgm', { loop: true, volume: 0.5 });

        // Browsers block audio until the first user interaction,
        // so start the music on the first key press / click
        const startMusic = () => {
            if (this.bgm && !this.bgm.isPlaying) {
                this.bgm.play();
            }
        };

        this.input.keyboard.once('keydown', startMusic);
        this.input.once('pointerdown', startMusic);

        var spaceDown = this.input.keyboard.addKey('SPACE');

        //this.input.once('pointerdown', function(){
        
        // 48 = 0, 49 = 1, ...
        let key1 = this.input.keyboard.addKey(49);
        let key2 = this.input.keyboard.addKey(50);
        let key3 = this.input.keyboard.addKey(51);
        

        key1.on('down', function(){
            this.scene.start("level1");
            }, this );
            
        key2.on('down', function(){
            this.scene.start("level2");
            }, this );
         
        key3.on('down', function(){
            this.scene.start("level3");
            }, this );   

        spaceDown.on('down', function(){
            this.scene.start("level1");
            }, this );

    }

}
