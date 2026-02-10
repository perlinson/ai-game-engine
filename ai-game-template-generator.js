/**
 * 🎮 AI Agent Game Template Generator
 * 游戏模板生成器 - 让AI Agent快速创建标准化游戏
 */

class GameTemplateGenerator {
    constructor() {
        this.templates = {};
        this.registerTemplates();
    }

    /**
     * 注册所有预设游戏模板
     */
    registerTemplates() {
        // 🏃 平台跳跃游戏模板
        this.templates['platformer'] = {
            name: 'Platformer Game',
            description: '经典2D/3D平台跳跃游戏',
            genre: 'Platformer',
            difficulty: 'Medium',
            estimatedTime: '2-4 hours',
            components: [
                'player-controller',
                'gravity-system',
                'platform-collision',
                'jump-mechanic',
                'collectible-items',
                'enemy-ai',
                'checkpoint-system',
                'level-progression',
                'score-display'
            ],
            config: {
                playerSpeed: 8,
                jumpForce: 15,
                gravity: 30,
                doubleJump: true,
                wallJump: false,
                dashAbility: false
            },
            levelConfig: {
                type: 'horizontal-scroll',
                platforms: { min: 10, max: 50 },
                enemies: { min: 3, max: 15 },
                collectibles: { min: 5, max: 30 }
            },
            code: this.generatePlatformerTemplate()
        };

        // 🎯 射击游戏模板
        this.templates['shooter'] = {
            name: 'Shooter Game',
            description: '第一人称或第三人称射击游戏',
            genre: 'Shooter',
            difficulty: 'Medium-Hard',
            estimatedTime: '3-5 hours',
            components: [
                'player-controller',
                'aiming-system',
                'shooting-mechanic',
                'weapon-system',
                'enemy-spawner',
                'health-system',
                'ammo-management',
                'cover-system',
                'wave-manager'
            ],
            config: {
                autoAim: false,
                weaponTypes: ['pistol', 'rifle', 'shotgun'],
                maxAmmo: 30,
                reloadTime: 2000,
                healthPoints: 100
            },
            levelConfig: {
                type: 'arena',
                enemyWaves: 5,
                spawnPoints: 10,
                coverObjects: 15
            },
            code: this.generateShooterTemplate()
        };

        // 🗡️ 动作冒险游戏模板
        this.templates['action-adventure'] = {
            name: 'Action Adventure',
            description: '开放世界动作冒险游戏',
            genre: 'Adventure',
            difficulty: 'Easy-Medium',
            estimatedTime: '4-6 hours',
            components: [
                'player-controller',
                'open-world-map',
                'quest-system',
                'inventory-system',
                'crafting-system',
                'npc-interaction',
                'skill-tree',
                'exploration-rewards',
                'fast-travel'
            ],
            config: {
                worldSize: 'large',
                questsCount: 10,
                craftingEnabled: true,
                skillPoints: 20,
                dialogueChoices: true
            },
            levelConfig: {
                type: 'open-world',
                locations: 20,
                npcs: 30,
                secrets: 50
            },
            code: this.generateAdventureTemplate()
        };

        // 🧩 益智游戏模板
        this.templates['puzzle'] = {
            name: 'Puzzle Game',
            description: '解谜和脑筋急转弯游戏',
            genre: 'Puzzle',
            difficulty: 'Variable',
            estimatedTime: '1-3 hours',
            components: [
                'puzzle-board',
                'piece-placement',
                'hint-system',
                'timer-system',
                'level-progression',
                'difficulty-scaling',
                'score-system',
                'undo-redo',
                'solution-checker'
            ],
            config: {
                puzzleTypes: ['match-3', 'sliding', 'physics'],
                maxMoves: 30,
                hintCount: 3,
                timeLimit: 300
            },
            levelConfig: {
                type: 'puzzle-levels',
                levels: 20,
                levelThemes: ['forest', 'desert', 'ice', 'volcano']
            },
            code: this.generatePuzzleTemplate()
        };

        // 🎲  Roguelike 游戏模板
        this.templates['roguelike'] = {
            name: 'Roguelike Game',
            description: '永久死亡随机生成游戏',
            genre: 'Roguelike',
            difficulty: 'Hard',
            estimatedTime: '5-8 hours',
            components: [
                'procedural-generation',
                'permadeath',
                'character-stats',
                'item-drop-system',
                'skill-upgrades',
                'enemy-variety',
                'treasure-rooms',
                'boss-encounters',
                'run-history'
            ],
            config: {
                characterClasses: 5,
                itemsCount: 100,
                enemyVariations: 30,
                bossCount: 5,
                procedurallyGenerated: true
            },
            levelConfig: {
                type: 'dungeon-crawler',
                floors: 50,
                roomTypes: ['combat', 'treasure', 'shop', 'rest', 'elite', 'boss']
            },
            code: this.generateRoguelikeTemplate()
        };

        // 🏎️ 赛车游戏模板
        this.templates['racing'] = {
            name: 'Racing Game',
            description: '赛车和竞速游戏',
            genre: 'Racing',
            difficulty: 'Easy-Hard',
            estimatedTime: '2-4 hours',
            components: [
                'vehicle-physics',
                'track-system',
                'lap-counter',
                'ai-racers',
                'power-ups',
                'speed-effects',
                'leaderboard',
                'time-attack',
                'multiplayer-support'
            ],
            config: {
                vehicleTypes: 8,
                trackCount: 10,
                lapsDefault: 3,
                aiDifficulty: 'adaptive',
                nitroEnabled: true
            },
            levelConfig: {
                type: 'circuit',
                trackLength: { min: 2000, max: 10000 },
                checkpoints: 10,
                rivalCount: 7
            },
            code: this.generateRacingTemplate()
        };
    }

    /**
     * 获取所有模板列表
     */
    listTemplates() {
        return Object.entries(this.templates).map(([id, template]) => ({
            id,
            name: template.name,
            genre: template.genre,
            difficulty: template.difficulty,
            estimatedTime: template.estimatedTime,
            componentCount: template.components.length
        }));
    }

    /**
     * 获取特定模板详情
     */
    getTemplate(id) {
        return this.templates[id] || null;
    }

    /**
     * 根据需求生成定制模板
     */
    generateCustomTemplate(options) {
        const {
            genre = 'action',
            isMultiplayer = false,
            hasAI = true,
            difficulty = 'medium',
            maxPlayers = 1,
            features = []
        } = options;

        const template = {
            baseGenre: genre,
            multiplayer: isMultiplayer,
            aiEnabled: hasAI,
            difficulty: difficulty,
            maxPlayers: maxPlayers,
            features: features,
            generatedAt: new Date().toISOString(),
            config: this.generateConfig(genre, difficulty),
            components: this.selectComponents(genre, features),
            code: this.generateCustomCode(genre, options)
        };

        return template;
    }

    /**
     * 生成配置
     */
    generateConfig(genre, difficulty) {
        const difficultyMap = {
            'easy': { healthMultiplier: 1.5, enemyDamage: 0.7, timeLimit: null },
            'medium': { healthMultiplier: 1.0, enemyDamage: 1.0, timeLimit: null },
            'hard': { healthMultiplier: 0.7, enemyDamage: 1.5, timeLimit: 300 }
        };

        const config = difficultyMap[difficulty] || difficultyMap['medium'];
        config.enemyCountMultiplier = difficulty === 'hard' ? 1.5 : 1.0;
        
        return config;
    }

    /**
     * 选择组件
     */
    selectComponents(genre, requestedFeatures) {
        const baseComponents = ['game-loop', 'input-handler', 'render-system', 'physics'];
        const genreComponents = {
            'platformer': ['player-controller', 'gravity', 'platform-collision'],
            'shooter': ['player-controller', 'aiming', 'shooting', 'projectiles'],
            'adventure': ['player-controller', 'inventory', 'dialogue', 'quests'],
            'puzzle': ['game-board', 'piece-logic', 'win-condition'],
            'racing': ['vehicle-physics', 'track', 'lap-counter'],
            'roguelike': ['procedural-gen', 'permadeath', 'character-stats']
        };

        const components = [...baseComponents];
        const genreComps = genreComponents[genre] || [];
        components.push(...genreComps);
        components.push(...requestedFeatures);

        return [...new Set(components)];
    }

    /**
     * 生成平台跳跃游戏模板代码
     */
    generatePlatformerTemplate() {
        return `/**
 * 🏃 Platformer Game Template
 * 平台跳跃游戏 - 30分钟可运行版本
 */

// 游戏配置
const PLATFORMER_CONFIG = {
    gravity: 30,
    playerSpeed: 8,
    jumpForce: 15,
    doubleJump: true,
    platforms: [],
    collectibles: [],
    enemies: []
};

// 玩家类
class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
        this.width = 32;
        this.height = 48;
        this.onGround = false;
        this.jumpsRemaining = PLATFORMER_CONFIG.doubleJump ? 2 : 1;
        this.score = 0;
    }

    update(dt) {
        // 应用重力
        this.vy += PLATFORMER_CONFIG.gravity * dt;
        
        // 应用速度
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        
        // 碰撞检测
        this.checkPlatformCollisions();
    }

    jump() {
        if (this.jumpsRemaining > 0) {
            this.vy = -PLATFORMER_CONFIG.jumpForce;
            this.jumpsRemaining--;
        }
    }

    checkPlatformCollisions() {
        this.onGround = false;
        for (let platform of PLATFORMER_CONFIG.platforms) {
            if (this.collidesWith(platform)) {
                // 落地检测
                if (this.vy > 0 && this.y + this.height - this.vy <= platform.y) {
                    this.y = platform.y - this.height;
                    this.vy = 0;
                    this.onGround = true;
                    this.jumpsRemaining = PLATFORMER_CONFIG.doubleJump ? 2 : 1;
                }
            }
        }
    }

    collidesWith(rect) {
        return this.x < rect.x + rect.width &&
               this.x + this.width > rect.x &&
               this.y < rect.y + rect.height &&
               this.y + this.height > rect.y;
    }
}

// 关卡生成器
class LevelGenerator {
    static generate(width, height, difficulty) {
        const platforms = [];
        
        // 地面
        platforms.push({ x: 0, y: height - 40, width: width, height: 40, type: 'ground' });
        
        // 随机平台
        const platformCount = 10 + (difficulty === 'hard' ? 15 : 5);
        for (let i = 0; i < platformCount; i++) {
            platforms.push({
                x: Math.random() * (width - 150),
                y: height - 100 - Math.random() * (height - 200),
                width: 80 + Math.random() * 120,
                height: 20,
                type: 'platform'
            });
        }
        
        return platforms;
    }
}

// 游戏主类
class PlatformerGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.player = new Player(100, 300);
        PLATFORMER_CONFIG.platforms = LevelGenerator.generate(
            canvas.width, canvas.height, 'medium'
        );
        
        this.keys = {};
        this.setupInput();
        this.lastTime = performance.now();
        this.running = true;
    }

    setupInput() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            if (e.code === 'Space') this.player.jump();
        });
        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
    }

    update() {
        const dt = Math.min((performance.now() - this.lastTime) / 1000, 0.1);
        this.lastTime = performance.now();
        
        // 玩家移动
        this.player.vx = 0;
        if (this.keys['ArrowLeft'] || this.keys['KeyA']) this.player.vx = -PLATFORMER_CONFIG.playerSpeed;
        if (this.keys['ArrowRight'] || this.keys['KeyD']) this.player.vx = PLATFORMER_CONFIG.playerSpeed;
        
        this.player.update(dt);
        this.checkWinCondition();
    }

    checkWinCondition() {
        // 检查是否到达终点
        const lastPlatform = PLATFORMER_CONFIG.platforms[PLATFORMER_CONFIG.platforms.length - 1];
        if (this.player.collidesWith(lastPlatform)) {
            console.log('🎉 Level Complete! Score:', this.player.score);
        }
    }

    render() {
        // 渲染背景
        this.ctx.fillStyle = '#1a1a2e';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 渲染平台
        this.ctx.fillStyle = '#4a5568';
        for (let platform of PLATFORMER_CONFIG.platforms) {
            this.ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        }
        
        // 渲染玩家
        this.ctx.fillStyle = '#48bb78';
        this.ctx.fillRect(this.player.x, this.player.y, this.player.width, this.player.height);
        
        // 渲染分数
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '20px Arial';
        this.ctx.fillText('Score: ' + this.player.score, 20, 30);
    }

    start() {
        const gameLoop = () => {
            if (!this.running) return;
            this.update();
            this.render();
            requestAnimationFrame(gameLoop);
        };
        gameLoop();
    }
}

// 启动示例
// const canvas = document.getElementById('gameCanvas');
// const game = new PlatformerGame(canvas);
// game.start();

console.log('🏃 Platformer Game Template loaded!');
`;
    }

    /**
     * 生成射击游戏模板代码
     */
    generateShooterTemplate() {
        return `/**
 * 🎯 Shooter Game Template
 * 射击游戏模板
 */

// 配置
const SHOOTER_CONFIG = {
    fireRate: 150, // ms
    reloadTime: 2000,
    maxAmmo: 30,
    damage: 25,
    enemySpawnRate: 2000,
    healthPoints: 100
};

class ShooterGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.player = { x: canvas.width / 2, y: canvas.height - 50, health: SHOOTER_CONFIG.healthPoints };
        this.bullets = [];
        this.enemies = [];
        this.ammo = SHOOTER_CONFIG.maxAmmo;
        this.score = 0;
        this.lastFireTime = 0;
        this.lastSpawnTime = 0;
        this.mouseX = 0;
        this.mouseY = 0;
        
        this.setupInput();
    }

    setupInput() {
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouseX = e.clientX - rect.left;
            this.mouseY = e.clientY - rect.top;
        });
        
        this.canvas.addEventListener('click', () => this.fire());
    }

    fire() {
        const now = Date.now();
        if (now - this.lastFireTime < SHOOTER_CONFIG.fireRate || this.ammo <= 0) return;
        
        const angle = Math.atan2(
            this.mouseY - this.player.y,
            this.mouseX - this.player.x
        );
        
        this.bullets.push({
            x: this.player.x,
            y: this.player.y,
            vx: Math.cos(angle) * 15,
            vy: Math.sin(angle) * 15
        });
        
        this.ammo--;
        this.lastFireTime = now;
    }

    spawnEnemy() {
        this.enemies.push({
            x: Math.random() * this.canvas.width,
            y: -30,
            speed: 2 + Math.random() * 2,
            health: 100
        });
    }

    update(dt) {
        const now = Date.now();
        
        // 生成敌人
        if (now - this.lastSpawnTime > SHOOTER_CONFIG.enemySpawnRate) {
            this.spawnEnemy();
            this.lastSpawnTime = now;
        }
        
        // 更新子弹
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const bullet = this.bullets[i];
            bullet.x += bullet.vx;
            bullet.y += bullet.vy;
            
            if (bullet.y < 0 || bullet.x < 0 || bullet.x > this.canvas.width) {
                this.bullets.splice(i, 1);
            }
        }
        
        // 更新敌人
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const enemy = this.enemies[i];
            enemy.y += enemy.speed;
            
            // 检测子弹碰撞
            for (let j = this.bullets.length - 1; j >= 0; j--) {
                const bullet = this.bullets[j];
                const dist = Math.hypot(bullet.x - enemy.x, bullet.y - enemy.y);
                if (dist < 25) {
                    enemy.health -= SHOOTER_CONFIG.damage;
                    this.bullets.splice(j, 1);
                    if (enemy.health <= 0) {
                        this.enemies.splice(i, 1);
                        this.score += 100;
                    }
                    break;
                }
            }
            
            if (enemy.y > this.canvas.height) {
                this.enemies.splice(i, 1);
            }
        }
    }

    render() {
        // 背景
        this.ctx.fillStyle = '#0f0f23';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 玩家
        this.ctx.fillStyle = '#4299e1';
        this.ctx.beginPath();
        this.ctx.arc(this.player.x, this.player.y, 20, 0, Math.PI * 2);
        this.ctx.fill();
        
        // 准星
        this.ctx.strokeStyle = '#f56565';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(this.mouseX, this.mouseY, 10, 0, Math.PI * 2);
        this.ctx.stroke();
        
        // 子弹
        this.ctx.fillStyle = '#f6e05e';
        for (let bullet of this.bullets) {
            this.ctx.beginPath();
            ctx.arc(bullet.x, bullet.y, 4, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // 敌人
        this.ctx.fillStyle = '#e53e3e';
        for (let enemy of this.enemies) {
            this.ctx.fillRect(enemy.x - 15, enemy.y - 15, 30, 30);
        }
        
        // UI
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '20px Arial';
        this.ctx.fillText('Health: ' + this.player.health, 20, 30);
        this.ctx.fillText('Ammo: ' + this.ammo + '/' + SHOOTER_CONFIG.maxAmmo, 20, 60);
        this.ctx.fillText('Score: ' + this.score, 20, 90);
    }
}

console.log('🎯 Shooter Game Template loaded!');
`;
    }

    /**
     * 生成解谜游戏模板代码
     */
    generatePuzzleTemplate() {
        return `/**
 * 🧩 Puzzle Game Template
 * 解谜游戏模板 - 经典三消变体
 */

class PuzzleGame {
    constructor(canvas, rows = 8, cols = 8) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.rows = rows;
        this.cols = cols;
        this.tileSize = Math.min(canvas.width / cols, canvas.height / rows);
        this.board = [];
        this.selectedTile = null;
        this.score = 0;
        this.moves = 0;
        this.matches = [];
        
        this.colors = ['#e53e3e', '#48bb78', '#4299e1', '#ed8936', '#9f7aea'];
        this.initBoard();
    }

    initBoard() {
        for (let row = 0; row < this.rows; row++) {
            this.board[row] = [];
            for (let col = 0; col < this.cols; col++) {
                let color;
                do {
                    color = this.colors[Math.floor(Math.random() * this.colors.length)];
                } while (this.wouldMatch(row, col, color));
                this.board[row][col] = { color, matched: false };
            }
        }
    }

    wouldMatch(row, col, color) {
        // 水平检查
        if (col >= 2 && 
            this.board[row][col-1]?.color === color && 
            this.board[row][col-2]?.color === color) {
            return true;
        }
        // 垂直检查
        if (row >= 2 && 
            this.board[row-1]?.[col]?.color === color && 
            this.board[row-2]?.[col]?.color === color) {
            return true;
        }
        return false;
    }

    handleClick(x, y) {
        const col = Math.floor(x / this.tileSize);
        const row = Math.floor(y / this.tileSize);
        
        if (this.selectedTile) {
            // 相邻交换
            const dx = Math.abs(col - this.selectedTile.col);
            const dy = Math.abs(row - this.selectedTile.row);
            
            if ((dx === 1 && dy === 0) || (dx === 0 && dy === 1)) {
                this.swapTiles(this.selectedTile.row, this.selectedTile.col, row, col);
            }
            this.selectedTile = null;
        } else {
            this.selectedTile = { row, col };
        }
    }

    swapTiles(r1, c1, r2, c2) {
        const temp = this.board[r1][c1];
        this.board[r1][c1] = this.board[r2][c2];
        this.board[r2][c2] = temp;
        this.moves++;
        
        if (!this.findMatches()) {
            // 无匹配，换回来
            setTimeout(() => {
                this.board[r2][c2] = this.board[r1][c1];
                this.board[r1][c1] = temp;
            }, 200);
        }
    }

    findMatches() {
        this.matches = [];
        
        // 水平匹配
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols - 2; col++) {
                const color = this.board[row][col]?.color;
                if (color && 
                    this.board[row][col+1]?.color === color && 
                    this.board[row][col+2]?.color === color) {
                    this.matches.push({ row, col, color });
                }
            }
        }
        
        // 垂直匹配
        for (let col = 0; col < this.cols; col++) {
            for (let row = 0; row < this.rows - 2; row++) {
                const color = this.board[row][col]?.color;
                if (color && 
                    this.board[row+1]?.[col]?.color === color && 
                    this.board[row+2]?.[col]?.color === color) {
                    this.matches.push({ row, col, color });
                }
            }
        }
        
        if (this.matches.length > 0) {
            this.removeMatches();
            return true;
        }
        return false;
    }

    removeMatches() {
        this.matches.forEach(m => {
            this.board[m.row][m.col].matched = true;
        });
        this.score += this.matches.length * 10;
        
        // 下落动画
        setTimeout(() => {
            this.dropTiles();
            this.fillEmpty();
            this.findMatches();
        }, 300);
    }

    dropTiles() {
        for (let col = 0; col < this.cols; col++) {
            let empty = this.rows - 1;
            for (let row = this.rows - 1; row >= 0; row--) {
                if (!this.board[row][col].matched) {
                    this.board[empty][col] = this.board[row][col];
                    if (empty !== row) {
                        this.board[row][col] = null;
                    }
                    empty--;
                }
            }
        }
    }

    fillEmpty() {
        for (let col = 0; col < this.cols; col++) {
            for (let row = 0; row < this.rows; row++) {
                if (!this.board[row][col] || this.board[row][col].matched) {
                    this.board[row][col] = {
                        color: this.colors[Math.floor(Math.random() * this.colors.length)],
                        matched: false
                    };
                    this.board[row][col].matched = false;
                }
            }
        }
    }

    render() {
        this.ctx.fillStyle = '#1a202c';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const tile = this.board[row][col];
                if (tile && !tile.matched) {
                    const x = col * this.tileSize;
                    const y = row * this.tileSize;
                    
                    this.ctx.fillStyle = tile.color;
                    this.ctx.fillRect(x + 2, y + 2, this.tileSize - 4, this.tileSize - 4);
                    
                    if (this.selectedTile?.row === row && this.selectedTile?.col === col) {
                        this.ctx.strokeStyle = '#ffffff';
                        this.ctx.lineWidth = 3;
                        this.ctx.strokeRect(x + 2, y + 2, this.tileSize - 4, this.tileSize - 4);
                    }
                }
            }
        }
        
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '20px Arial';
        this.ctx.fillText('Score: ' + this.score, 20, 30);
        this.ctx.fillText('Moves: ' + this.moves, 20, 60);
    }
}

console.log('🧩 Puzzle Game Template loaded!');
`;
    }

    /**
     * 生成冒险游戏模板代码
     */
    generateAdventureTemplate() {
        return `/**
 * 🗡️ Action Adventure Template
 * 动作冒险游戏模板
 */

class AdventureGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        
        // 玩家状态
        this.player = {
            x: 400, y: 300,
            health: 100, maxHealth: 100,
            stamina: 100, maxStamina: 100,
            attack: 25, defense: 10,
            level: 1, experience: 0,
            inventory: [],
            gold: 0
        };
        
        // 游戏世界
        this.world = this.generateWorld();
        this.currentLocation = 'village';
        this.quests = this.generateQuests();
        this.npcs = this.generateNPCs();
        
        // 输入状态
        this.keys = {};
        this.setupInput();
    }

    generateWorld() {
        return {
            'village': { x: 0, y: 0, width: 2000, height: 2000, name: 'Starting Village', type: 'safe' },
            'forest': { x: 0, y: 2000, width: 1500, height: 1500, name: 'Dark Forest', type: 'dangerous' },
            'cave': { x: 1500, y: 2000, width: 1000, height: 1000, name: 'Crystal Cave', type: 'dungeon' },
            'mountain': { x: 0, y: 3500, width: 2000, height: 1500, name: 'Thunder Mountain', type: 'dangerous' }
        };
    }

    generateQuests() {
        return [
            { id: 1, title: 'Village Elder', description: 'Talk to the village elder', status: 'available', rewards: { gold: 50, exp: 100 } },
            { id: 2, title: 'Gather Herbs', description: 'Collect 10 healing herbs in the forest', status: 'locked', requires: 1, rewards: { gold: 100, exp: 200 } },
            { id: 3, title: 'Defeat Wolves', description: 'Eliminate 5 wolves in the forest', status: 'locked', requires: 2, rewards: { gold: 200, exp: 400 } }
        ];
    }

    generateNPCs() {
        return [
            { id: 1, name: 'Village Elder', location: 'village', x: 500, y: 400, dialogue: 'Welcome, brave adventurer! Our village needs your help.' },
            { id: 2, name: 'Merchant', location: 'village', x: 700, y: 500, dialogue: 'Fine goods for sale! Only the best for heroes like you.' },
            { id: 3, name: 'Guard', location: 'village', x: 400, y: 600, dialogue: 'Stay within the village walls at night.' }
        ];
    }

    setupInput() {
        window.addEventListener('keydown', (e) => this.keys[e.code] = true);
        window.addEventListener('keyup', (e) => this.keys[e.code] = false);
    }

    update() {
        const speed = 5;
        if (this.keys['ArrowUp'] || this.keys['KeyW']) this.player.y -= speed;
        if (this.keys['ArrowDown'] || this.keys['KeyS']) this.player.y += speed;
        if (this.keys['ArrowLeft'] || this.keys['KeyA']) this.player.x -= speed;
        if (this.keys['ArrowRight'] || this.keys['KeyD']) this.player.x += speed;
        
        // 边界检测
        const loc = this.world[this.currentLocation];
        this.player.x = Math.max(0, Math.min(loc.width, this.player.x));
        this.player.y = Math.max(0, Math.min(loc.height, this.player.y));
    }

    render() {
        const loc = this.world[this.currentLocation];
        
        // 背景色基于地点
        const bgColors = { 'village': '#48bb78', 'forest': '#2d3748', 'cave': '#1a202c', 'mountain': '#718096' };
        this.ctx.fillStyle = bgColors[this.currentLocation] || '#1a202c';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制玩家
        this.ctx.fillStyle = '#4299e1';
        this.ctx.fillRect(this.player.x - 20, this.player.y - 30, 40, 60);
        
        // 绘制NPC
        for (let npc of this.npcs) {
            if (npc.location === this.currentLocation) {
                this.ctx.fillStyle = '#ecc94b';
                this.ctx.fillRect(npc.x - 15, npc.y - 25, 30, 50);
                this.ctx.fillStyle = '#ffffff';
                this.ctx.font = '12px Arial';
                this.ctx.fillText(npc.name, npc.x - 25, npc.y - 35);
            }
        }
        
        // 绘制玩家信息
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '16px Arial';
        this.ctx.fillText(loc.name, 20, 30);
        this.ctx.fillText('❤️ ' + this.player.health + '/' + this.player.maxHealth, 20, 55);
        this.ctx.fillText('⚡ ' + this.player.stamina + '/' + this.player.maxStamina, 20, 80);
        this.ctx.fillText('💰 ' + this.player.gold, 20, 105);
        this.ctx.fillText('📊 Level ' + this.player.level + ' (' + this.player.experience + ' XP)', 20, 130);
    }

    interactWithNPC(npcId) {
        const npc = this.npcs.find(n => n.id === npcId);
        if (npc && npc.location === this.currentLocation) {
            return { dialogue: npc.dialogue, action: 'quest_check' };
        }
        return null;
    }
}

console.log('🗡️ Adventure Game Template loaded!');
`;
    }

    /**
     * 生成 Roguelike 游戏模板代码
     */
    generateRoguelikeTemplate() {
        return `/**
 * 🎲 Roguelike Game Template
 * Roguelike 游戏模板 - 永久死亡随机生成
 */

class RoguelikeGame {
    constructor() {
        this.character = null;
        this.currentFloor = 1;
        this.maxFloors = 50;
        this.gameState = 'character_select';
        this.messageLog = [];
        
        // 角色职业
        this.classes = [
            { name: 'Warrior', hp: 150, attack: 20, defense: 10, skills: ['slash', 'shield_bash'] },
            { name: 'Mage', hp: 80, attack: 35, defense: 5, skills: ['fireball', 'teleport'] },
            { name: 'Rogue', hp: 100, attack: 25, defense: 8, skills: ['backstab', 'stealth'] },
            { name: 'Cleric', hp: 120, attack: 15, defense: 12, skills: ['heal', 'smite'] },
            { name: 'Ranger', hp: 90, attack: 22, defense: 7, skills: ['precise_shot', 'trap_disarm'] }
        ];
    }

    selectClass(classIndex) {
        const baseClass = this.classes[classIndex];
        this.character = {
            ...baseClass,
            currentHp: baseClass.hp,
            maxHp: baseClass.hp,
            level: 1,
            experience: 0,
            gold: 0,
            inventory: [],
            skills: [...baseClass.skills],
            status: { poisoned: 0, slowed: 0, blessed: 0 }
        };
        this.gameState = 'playing';
        this.log('Welcome to the dungeon, ' + baseClass.name + '!');
        this.log('You must survive ' + this.maxFloors + ' floors to escape.');
    }

    log(message) {
        this.messageLog.unshift({ text: message, turn: Date.now() });
        if (this.messageLog.length > 50) this.messageLog.pop();
    }

    // 随机生成地牢层
    generateFloor(floorNumber) {
        const difficulty = 1 + (floorNumber - 1) * 0.15;
        
        const rooms = [];
        const roomCount = 5 + Math.floor(Math.random() * 5);
        
        for (let i = 0; i < roomCount; i++) {
            rooms.push({
                id: i,
                type: this.getRoomType(floorNumber),
                enemies: this.generateEnemies(floorNumber),
                loot: this.generateLoot(floorNumber),
                width: 10 + Math.floor(Math.random() * 10),
                height: 10 + Math.floor(Math.random() * 10)
            });
        }
        
        return {
            floor: floorNumber,
            difficulty: difficulty,
            rooms: rooms,
            bossRoom: floorNumber % 10 === 0
        };
    }

    getRoomType(floor) {
        const types = ['combat', 'treasure', 'empty', 'trap', 'shop'];
        const weights = [50, 15, 20, 10, 5];
        const rand = Math.random() * 100;
        
        let cumWeight = 0;
        for (let i = 0; i < types.length; i++) {
            cumWeight += weights[i];
            if (rand < cumWeight) return types[i];
        }
        return 'empty';
    }

    generateEnemies(floor) {
        const difficulty = 1 + (floor - 1) * 0.15;
        const enemyTypes = [
            { name: 'Rat', hp: 10, attack: 3, defense: 0, exp: 10 },
            { name: 'Goblin', hp: 20, attack: 5, defense: 2, exp: 25 },
            { name: 'Skeleton', hp: 30, attack: 7, defense: 4, exp: 40 },
            { name: 'Orc', hp: 50, attack: 10, defense: 6, exp: 75 },
            { name: 'Dark Knight', hp: 80, attack: 15, defense: 10, exp: 150 }
        ];
        
        // 根据难度选择敌人
        const maxEnemyType = Math.min(Math.floor(difficulty), enemyTypes.length - 1);
        const count = 1 + Math.floor(Math.random() * Math.ceil(difficulty));
        
        const enemies = [];
        for (let i = 0; i < count; i++) {
            const typeIndex = Math.floor(Math.random() * (maxEnemyType + 1));
            const base = enemyTypes[typeIndex];
            enemies.push({
                ...base,
                currentHp: Math.floor(base.hp * difficulty),
                maxHp: Math.floor(base.hp * difficulty)
            });
        }
        
        return enemies;
    }

    generateLoot(floor) {
        const lootTable = [
            { type: 'gold', amount: 10 + floor * 5, chance: 0.8 },
            { type: 'potion_health', chance: 0.4 },
            { type: 'potion_mana', chance: 0.3 },
            { type: 'weapon', tier: Math.min(floor, 10), chance: 0.2 },
            { type: 'armor', tier: Math.min(floor, 10), chance: 0.2 },
            { type: 'scroll', chance: 0.15 }
        ];
        
        const loot = [];
        for (let item of lootTable) {
            if (Math.random() < item.chance) {
                loot.push(item);
            }
        }
        
        return loot;
    }

    combatRound(enemy) {
        // 玩家攻击
        const playerDamage = Math.max(1, this.character.attack - enemy.defense);
        enemy.currentHp -= playerDamage;
        this.log('You hit ' + enemy.name + ' for ' + playerDamage + ' damage!');
        
        if (enemy.currentHp <= 0) {
            this.log(enemy.name + ' defeated! +' + enemy.exp + ' XP');
            this.character.experience += enemy.exp;
            this.checkLevelUp();
            return 'victory';
        }
        
        // 敌人攻击
        const enemyDamage = Math.max(1, enemy.attack - this.character.defense);
        this.character.currentHp -= enemyDamage;
        this.log(enemy.name + ' hits you for ' + enemyDamage + ' damage!');
        
        if (this.character.currentHp <= 0) {
            return 'death';
        }
        
        return 'continuing';
    }

    checkLevelUp() {
        const expToLevel = this.character.level * 100;
        while (this.character.experience >= expToLevel) {
            this.character.experience -= expToLevel;
            this.character.level++;
            this.character.maxHp += 20;
            this.character.currentHp = this.character.maxHp;
            this.character.attack += 3;
            this.character.defense += 2;
            this.log('🎉 Level Up! You are now level ' + this.character.level + '!');
        }
    }

    descendStairs() {
        if (this.character.currentHp < this.character.maxHp * 0.3) {
            this.log('⚠️ Too injured to descend! Find a healing fountain first.');
            return false;
        }
        
        this.currentFloor++;
        if (this.currentFloor > this.maxFloors) {
            this.gameState = 'victory';
            this.log('🎊 CONGRATULATIONS! You have escaped the dungeon!');
            return true;
        }
        
        this.log('Descending to floor ' + this.currentFloor + '...');
        return true;
    }

    getStatus() {
        return {
            state: this.gameState,
            character: this.character,
            floor: this.currentFloor,
            messages: this.messageLog.slice(0, 10)
        };
    }
}

console.log('🎲 Roguelike Game Template loaded!');
`;
    }

    /**
     * 生成赛车游戏模板代码
     */
    generateRacingTemplate() {
        return `/**
 * 🏎️ Racing Game Template
 * 赛车游戏模板
 */

class RacingGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        
        // 玩家赛车
        this.playerCar = {
            x: canvas.width / 2,
            y: canvas.height - 150,
            speed: 0,
            maxSpeed: 15,
            acceleration: 0.3,
            braking: 0.5,
            friction: 0.1,
            rotation: 0,
            nitro: 100,
            maxNitro: 100,
            isNitroActive: false,
            health: 100
        };
        
        // 游戏状态
        this.speed = 0;
        this.distance = 0;
        this.laps = 0;
        this.currentLap = 1;
        this.lapTimes = [];
        this.bestLap = null;
        this.currentTime = 0;
        this.opponents = this.generateOpponents();
        this.trackObjects = [];
        this.roadSegments = [];
        
        // 生成赛道
        this.generateTrack();
        this.setupInput();
    }

    generateOpponents() {
        const names = ['SpeedDemon', 'RoadKing', 'NitroQueen', 'DriftMaster', 'TurboTom', 'ApexAnnie', 'VeloVera', 'SwiftSam'];
        const opponents = [];
        
        for (let i = 0; i < 7; i++) {
            opponents.push({
                x: 100 + Math.random() * 400,
                y: -i * 200 - 300,
                speed: 8 + Math.random() * 4,
                name: names[i],
                color: ['#e53e3e', '#48bb78', '#4299e1', '#ed8936', '#9f7aea', '#38b2ac', '#667eea'][i]
            });
        }
        
        return opponents;
    }

    generateTrack() {
        // 生成赛道段
        const segmentCount = 100;
        for (let i = 0; i < segmentCount; i++) {
            this.roadSegments.push({
                curve: Math.sin(i * 0.1) * 0.5,
                y: i * 50
            });
        }
        
        // 生成障碍物
        for (let i = 0; i < 20; i++) {
            this.trackObjects.push({
                x: 100 + Math.random() * 400,
                y: i * 300 + 500,
                type: Math.random() > 0.5 ? 'barrier' : 'oil',
                active: true
            });
        }
    }

    setupInput() {
        this.keys = {};
        window.addEventListener('keydown', (e) => this.keys[e.code] = true);
        window.addEventListener('keyup', (e) => this.keys[e.code] = false);
    }

    update(dt) {
        // 加速/减速
        if (this.keys['ArrowUp'] || this.keys['KeyW']) {
            this.speed += this.playerCar.acceleration;
        } else if (this.keys['ArrowDown'] || this.keys['KeyS']) {
            this.speed -= this.playerCar.braking;
        } else {
            this.speed -= this.playerCar.friction;
        }
        
        // 氮气加速
        if (this.keys['ShiftLeft'] && this.playerCar.nitro > 0) {
            this.playerCar.isNitroActive = true;
            this.speed = Math.min(this.speed + 0.5, this.playerCar.maxSpeed * 1.5);
            this.playerCar.nitro -= 1;
        } else {
            this.playerCar.isNitroActive = false;
            if (this.playerCar.nitro < this.playerCar.maxNitro) {
                this.playerCar.nitro += 0.1;
            }
        }
        
        // 速度限制
        this.speed = Math.max(0, Math.min(this.speed, this.playerCar.maxSpeed));
        
        // 左右移动
        if (this.keys['ArrowLeft'] || this.keys['KeyA']) {
            this.playerCar.x -= 5;
        }
        if (this.keys['ArrowRight'] || this.keys['KeyD']) {
            this.playerCar.x += 5;
        }
        
        // 边界检测
        this.playerCar.x = Math.max(50, Math.min(this.canvas.width - 50, this.playerCar.x));
        
        // 移动距离
        this.distance += this.speed;
        
        // 更新时间
        this.currentTime += dt * 1000;
        
        // 更新对手
        for (let opponent of this.opponents) {
            opponent.y += opponent.speed - this.speed + (Math.random() - 0.5);
            if (opponent.y > this.canvas.height + 100) {
                opponent.y = -200;
            }
        }
        
        // 碰撞检测
        this.checkCollisions();
    }

    checkCollisions() {
        for (let obj of this.trackObjects) {
            if (!obj.active) continue;
            
            const dx = this.playerCar.x - obj.x;
            const dy = (this.canvas.height - 150) - obj.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < 30) {
                if (obj.type === 'barrier') {
                    this.speed *= 0.3;
                    this.playerCar.health -= 10;
                    obj.active = false;
                    this.log('💥 Crashed into barrier!');
                } else if (obj.type === 'oil') {
                    this.playerCar.x += (Math.random() - 0.5) * 10;
                    this.log('🛢️ Oil spill!');
                }
            }
        }
    }

    render() {
        // 天空
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#1a365d');
        gradient.addColorStop(1, '#2d3748');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制赛道
        this.ctx.save();
        this.ctx.translate(0, (this.distance % 50) - 50);
        
        for (let i = 0; i < 20; i++) {
            const segment = this.roadSegments[Math.floor((i * 50 + this.distance) / 50) % this.roadSegments.length];
            const y = i * 50;
            const roadCenter = this.canvas.width / 2 + Math.sin(y * 0.02) * 50;
            
            // 草地
            this.ctx.fillStyle = '#48bb78';
            this.ctx.fillRect(0, y, roadCenter - 100, 50);
            this.ctx.fillRect(roadCenter + 100, y, this.canvas.width, 50);
            
            // 道路
            this.ctx.fillStyle = '#4a5568';
            this.ctx.fillRect(roadCenter - 100, y, 200, 50);
            
            // 车道线
            this.ctx.fillStyle = '#ffffff';
            this.ctx.setLineDash([20, 20]);
            this.ctx.beginPath();
            this.ctx.moveTo(roadCenter, y);
            this.ctx.lineTo(roadCenter, y + 50);
            this.ctx.stroke();
        }
        
        this.ctx.restore();
        
        // 绘制障碍物
        for (let obj of this.trackObjects) {
            if (!obj.active) continue;
            const relY = obj.y - this.distance % 300;
            if (relY > -50 && relY < this.canvas.height + 50) {
                this.ctx.fillStyle = obj.type === 'barrier' ? '#e53e3e' : '#2d3748';
                this.ctx.fillRect(obj.x - 20, relY - 20, 40, 40);
            }
        }
        
        // 绘制对手
        for (let opponent of this.opponents) {
            this.ctx.fillStyle = opponent.color;
            this.ctx.fillRect(opponent.x - 20, opponent.y, 40, 60);
        }
        
        // 绘制玩家赛车
        this.ctx.save();
        this.ctx.translate(this.playerCar.x, this.canvas.height - 150);
        if (this.playerCar.isNitroActive) {
            this.ctx.fillStyle = '#f6e05e';
            this.ctx.fillRect(-5, 30, 10, 30);
        }
        this.ctx.fillStyle = '#4299e1';
        this.ctx.fillRect(-20, 0, 40, 60);
        this.ctx.restore();
        
        // UI 显示
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '20px monospace';
        this.ctx.fillText('Speed: ' + Math.round(this.speed * 10) + ' km/h', 20, 30);
        this.ctx.fillText('Lap: ' + this.currentLap + '/3', 20, 60);
        this.ctx.fillText('Time: ' + (this.currentTime / 1000).toFixed(1) + 's', 20, 90);
        
        // 氮气条
        this.ctx.fillStyle = '#4a5568';
        this.ctx.fillRect(20, 110, 100, 15);
        this.ctx.fillStyle = '#ed8936';
        this.ctx.fillRect(20, 110, this.playerCar.nitro, 15);
        this.ctx.fillText('NITRO', 130, 123);
        
        // 最佳单圈
        if (this.bestLap) {
            this.ctx.fillText('Best: ' + (this.bestLap / 1000).toFixed(2) + 's', 20, 150);
        }
    }

    log(message) {
        console.log('🏎️ ' + message);
    }
}

console.log('🏎️ Racing Game Template loaded!');
`;
    }

    /**
     * 生成自定义游戏代码
     */
    generateCustomCode(genre, options) {
        // 根据类型生成定制代码的框架
        const codeGenerators = {
            'platformer': this.generatePlatformerTemplate(),
            'shooter': this.generateShooterTemplate(),
            'puzzle': this.generatePuzzleTemplate(),
            'adventure': this.generateAdventureTemplate(),
            'roguelike': this.generateRoguelikeTemplate(),
            'racing': this.generateRacingTemplate()
        };

        return codeGenerators[genre] || codeGenerators['platformer'];
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GameTemplateGenerator;
}

console.log('🎮 AI Agent Game Template Generator ready!');
console.log('Available templates:', Object.keys(this.templates));
