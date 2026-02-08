/**
 * 🎮 AI Game Components Library
 * 
 * 专为AI Agent设计的游戏组件
 * AI只需描述想要的游戏元素，组件自动生成
 */

class ComponentLibrary {
    constructor(gameEngine) {
        this.engine = gameEngine;
    }
    
    /**
     * 🏗️ 创建完整关卡
     * 
     * AI只需描述地形，组件自动生成
     * 
     * @param {string} description - 地形描述
     * @returns {Level} 关卡对象
     */
    createLevel(description) {
        const level = {
            platforms: [],
            obstacles: [],
            spawnPoints: [],
            decorations: []
        };
        
        // 解析地形描述
        if (description.includes('forest') || description.includes('森林')) {
            level.type = 'forest';
            this._generateForest(level);
        } else if (description.includes('cave') || description.includes('洞穴')) {
            level.type = 'cave';
            this._generateCave(level);
        } else if (description.includes('desert') || description.includes('沙漠')) {
            level.type = 'desert';
            this._generateDesert(level);
        } else {
            // 默认：简单地形
            level.type = 'simple';
            this._generateSimple(level);
        }
        
        return level;
    }
    
    /**
     * 🌲 森林地形
     */
    _generateForest(level) {
        // 地面
        this.engine.createPlatform({
            x: 0, y: -0.5, z: 0,
            width: 50, depth: 50,
            color: 0x2d5016
        });
        
        // 树木
        for (let i = 0; i < 20; i++) {
            const x = (Math.random() - 0.5) * 40;
            const z = (Math.random() - 0.5) * 40;
            this.createTree({ x, z });
        }
        
        // 平台
        for (let i = 0; i < 5; i++) {
            level.platforms.push(
                this.engine.createPlatform({
                    x: (Math.random() - 0.5) * 30,
                    y: 2 + i * 1.5,
                    z: (Math.random() - 0.5) * 30,
                    width: 5,
                    depth: 5,
                    color: 0x4a7023
                })
            );
        }
    }
    
    /**
     * 🪨 洞穴地形
     */
    _generateCave(level) {
        // 洞穴地面
        this.engine.createPlatform({
            x: 0, y: -0.5, z: 0,
            width: 40, depth: 40,
            color: 0x4a4a4a
        });
        
        // 钟乳石
        for (let i = 0; i < 15; i++) {
            this.createStalactite({
                x: (Math.random() - 0.5) * 30,
                z: (Math.random() - 0.5) * 30
            });
        }
    }
    
    /**
     * 🏜️ 沙漠地形
     */
    _generateDesert(level) {
        this.engine.createPlatform({
            x: 0, y: -0.5, z: 0,
            width: 60, depth: 60,
            color: 0xc2b280
        });
        
        // 金字塔（装饰）
        for (let i = 0; i < 3; i++) {
            this.createPyramid({
                x: (Math.random() - 0.5) * 40,
                z: (Math.random() - 0.5) * 40
            });
        }
    }
    
    /**
     * 🎯 简单地形
     */
    _generateSimple(level) {
        this.engine.createPlatform({
            x: 0, y: -0.5, z: 0,
            width: 30, depth: 30,
            color: 0x3d5a3d
        });
    }
    
    /**
     * 🌳 创建树
     */
    createTree(position = { x: 0, z: 0 }) {
        // 树干
        const trunk = this.engine.createPlatform({
            x: position.x,
            y: 1,
            z: position.z,
            width: 0.5,
            height: 2,
            depth: 0.5,
            color: 0x8b4513
        });
        
        // 树冠
        const leaves = this.engine.createPlatform({
            x: position.x,
            y: 3,
            z: position.z,
            width: 3,
            height: 2,
            depth: 3,
            color: 0x228b22
        });
        
        return { trunk, leaves };
    }
    
    /**
     * 🪨 创建岩石
     */
    createRock(position = { x: 0, z: 0 }, size = 'medium') {
        const sizes = {
            small: { width: 0.5, height: 0.5, depth: 0.5 },
            medium: { width: 1, height: 0.8, depth: 1 },
            large: { width: 2, height: 1.5, depth: 2 }
        };
        
        const s = sizes[size] || sizes.medium;
        
        return this.engine.createPlatform({
            x: position.x,
            y: s.height / 2,
            z: position.z,
            width: s.width,
            height: s.height,
            depth: s.depth,
            color: 0x808080
        });
    }
    
    /**
     * 🪨 创建钟乳石
     */
    createStalactite(position = { x: 0, z: 0 }) {
        return this.engine.createPlatform({
            x: position.x,
            y: 5,
            z: position.z,
            width: 0.3,
            height: 4,
            depth: 0.3,
            color: 0x696969
        });
    }
    
    /**
     * 🔺 创建金字塔
     */
    createPyramid(position = { x: 0, z: 0 }) {
        return this.engine.createPlatform({
            x: position.x,
            y: 2,
            z: position.z,
            width: 4,
            height: 4,
            depth: 4,
            color: 0xd2691e
        });
    }
    
    /**
     * 🏰 创建建筑
     */
    createBuilding(type = 'house', position = { x: 0, z: 0 }) {
        switch (type) {
            case 'tower':
                return this._createTower(position);
            case 'castle':
                return this._createCastle(position);
            case 'shop':
                return this._createShop(position);
            default:
                return this._createHouse(position);
        }
    }
    
    _createHouse(position) {
        // 房子主体
        const body = this.engine.createPlatform({
            x: position.x, y: 1.5, z: position.z,
            width: 4, height: 3, depth: 4,
            color: 0xdeb887
        });
        
        // 屋顶
        const roof = this.engine.createPlatform({
            x: position.x, y: 3.5, z: position.z,
            width: 5, height: 1, depth: 5,
            color: 0x8b0000
        });
        
        return { body, roof };
    }
    
    _createTower(position) {
        const tower = this.engine.createPlatform({
            x: position.x, y: 4, z: position.z,
            width: 2, height: 8, depth: 2,
            color: 0x808080
        });
        
        return { tower };
    }
    
    _createCastle(position) {
        const main = this.engine.createPlatform({
            x: position.x, y: 3, z: position.z,
            width: 10, height: 6, depth: 10,
            color: 0xa9a9a9
        });
        
        return { main };
    }
    
    _createShop(position) {
        const shop = this.engine.createPlatform({
            x: position.x, y: 1.5, z: position.z,
            width: 3, height: 3, depth: 3,
            color: 0xff6b6b
        });
        
        return { shop };
    }
    
    /**
     * 🎨 创建粒子特效
     */
    createParticles(type = 'sparkle', position = { x: 0, y: 0, z: 0 }, count = 20) {
        const particles = [];
        
        for (let i = 0; i < count; i++) {
            const particle = this.engine.createEffect({
                x: position.x + (Math.random() - 0.5) * 2,
                y: position.y + Math.random() * 2,
                z: position.z + (Math.random() - 0.5) * 2,
                color: type === 'fire' ? 0xff6600 : 
                       type === 'ice' ? 0x00ffff :
                       type === 'poison' ? 0x00ff00 :
                       0xffff00
            });
            particles.push(particle);
        }
        
        return particles;
    }
    
    /**
     * 🎵 创建环境音效
     */
    createSound(type = 'ambient') {
        // 实际项目中，这里会创建Audio对象
        const sounds = {
            ambient: '🌊 海浪声',
            forest: '🌲 森林声',
            cave: '🦇 洞穴声',
            battle: '⚔️ 战斗声',
            victory: '🎉 胜利音乐',
            defeat: '💀 失败音乐'
        };
        
        console.log(`🔊 播放音效: ${sounds[type] || '默认音效'}`);
        return sounds[type];
    }
}

/**
 * 🎯 敌人AI库
 */
class EnemyAI {
    constructor(enemy) {
        this.enemy = enemy;
        this.state = 'idle';
        this.target = null;
        this.attackCooldown = 0;
    }
    
    /**
     * 👀 追踪玩家
     */
    chase(target, delta) {
        if (!target || !target.isAlive) return;
        
        const direction = new THREE.Vector3()
            .subVectors(target.position, this.enemy.position)
            .normalize();
        
        this.enemy.move(
            direction.x,
            0,
            direction.z
        );
        
        // 朝向玩家
        this.enemy.mesh.lookAt(target.position);
    }
    
    /**
     * ⚔️ 攻击玩家
     */
    attack(target) {
        if (this.attackCooldown > 0) return;
        
        const distance = this.enemy.position.distanceTo(target.position);
        if (distance < 2) {
            target.takeDamage(10);
            this.attackCooldown = 1.0; // 1秒冷却
            
            // 攻击特效
            console.log(`⚔️ ${this.enemy.enemyType || '敌人'} 攻击了玩家!`);
        }
    }
    
    /**
     * 🏃 逃离玩家
     */
    flee(target) {
        if (!target) return;
        
        const direction = new THREE.Vector3()
            .subVectors(this.enemy.position, target.position)
            .normalize();
        
        this.enemy.move(direction.x, 0, direction.z);
    }
    
    /**
     * 🧠 AI决策
     */
    update(delta, player) {
        // 更新冷却
        if (this.attackCooldown > 0) {
            this.attackCooldown -= delta;
        }
        
        // 状态机
        switch (this.state) {
            case 'idle':
                if (player && player.isAlive) {
                    const distance = this.enemy.position.distanceTo(player.position);
                    if (distance < 20) {
                        this.state = 'chase';
                    }
                }
                break;
                
            case 'chase':
                if (player && player.isAlive) {
                    const distance = this.enemy.position.distanceTo(player.position);
                    if (distance < 1.5) {
                        this.state = 'attack';
                    } else if (distance > 30) {
                        this.state = 'idle';
                    } else {
                        this.chase(player, delta);
                    }
                }
                break;
                
            case 'attack':
                if (player && player.isAlive) {
                    const distance = this.enemy.position.distanceTo(player.position);
                    if (distance >= 1.5) {
                        this.state = 'chase';
                    } else {
                        this.attack(player);
                    }
                }
                break;
        }
    }
}

/**
 * 🎮 任务系统
 */
class QuestSystem {
    constructor() {
        this.quests = new Map();
        this.activeQuests = [];
    }
    
    /**
     * 📜 创建任务
     */
    createQuest(config) {
        const quest = {
            id: `quest_${Date.now()}`,
            title: config.title || '新任务',
            description: config.description || '',
            objectives: config.objectives || [],
            rewards: config.rewards || {},
            isComplete: false,
            progress: 0,
            
                addObjective(objective) {
                    this.objectives.push({
                        type: objective.type, // 'kill', 'collect', 'visit'
                        target: objective.target,
                        count: objective.count || 1,
                        current: 0,
                        isComplete: false
                    });
                },
                
                checkProgress(type, target) {
                    this.objectives.forEach(obj => {
                        if (obj.type === type && obj.target === target && !obj.isComplete) {
                            obj.current++;
                            if (obj.current >= obj.count) {
                                obj.isComplete = true;
                                this.progress++;
                            }
                        }
                    });
                    
                    // 检查任务是否完成
                    if (this.objectives.every(obj => obj.isComplete)) {
                        this.isComplete = true;
                    }
                }
            };
            
            this.quests.set(quest.id, quest);
            return quest;
        }
        
        /**
         * ✅ 接受任务
         */
        acceptQuest(questId) {
            const quest = this.quests.get(questId);
            if (quest && !this.activeQuests.includes(quest)) {
                this.activeQuests.push(quest);
                return quest;
            }
            return null;
        }
        
        /**
         * 📊 更新任务进度
         */
        updateProgress(type, target) {
            this.activeQuests.forEach(quest => {
                quest.checkProgress(type, target);
            });
        }
        
        /**
         * 🎁 领取奖励
         */
        claimReward(questId) {
            const quest = this.quests.get(questId);
            if (quest && quest.isComplete) {
                console.log(`🎁 任务完成! 获得奖励:`, quest.rewards);
                this.activeQuests = this.activeQuests.filter(q => q.id !== questId);
                return quest.rewards;
            }
            return null;
        }
    }
    
    /**
     * 🏆 成就系统
     */
    class AchievementSystem {
        constructor() {
            this.achievements = new Map();
            this.unlocked = new Set();
        }
        
        /**
         * 🏅 创建成就
         */
        createAchievement(config) {
            const achievement = {
                id: config.id,
                title: config.title,
                description: config.description,
                icon: config.icon || '🏆',
                condition: config.condition,
                isUnlocked: false
            };
            
            this.achievements.set(achievement.id, achievement);
            return achievement;
        }
        
        /**
         * 🔍 检查成就条件
         */
        check(stats) {
            this.achievements.forEach((achievement, id) => {
                if (!this.unlocked.has(id) && achievement.condition(stats)) {
                    this.unlock(id);
                }
            });
        }
        
        /**
         * 🎊 解锁成就
         */
        unlock(id) {
            const achievement = this.achievements.get(id);
            if (achievement) {
                achievement.isUnlocked = true;
                this.unlocked.add(id);
                console.log(`🏆 成就解锁: ${achievement.icon} ${achievement.title}`);
                return achievement;
            }
            return null;
        }
        
        /**
         * 📋 获取所有成就
         */
        getAll() {
            return Array.from(this.achievements.values());
        }
    }
    
    // 导出
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { ComponentLibrary, EnemyAI, QuestSystem, AchievementSystem };
    }
