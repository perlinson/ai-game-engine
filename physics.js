/**
 * 🎮 AI Game Engine - Physics Module
 * 物理引擎集成 - 让游戏更真实
 * 使用轻量级物理引擎
 */

class PhysicsWorld {
    constructor(gameEngine) {
        this.engine = gameEngine;
        this.bodies = new Map();
        this.gravity = { x: 0, y: -9.8, z: 0 };
        this.timeStep = 1 / 60;
        this.lastTime = performance.now();
        this.isRunning = false;
        
        // 物理材质
        this.materials = {
            default: { friction: 0.5, restitution: 0.3 },
            ice: { friction: 0.1, restitution: 0.1 },
            bouncy: { friction: 0.5, restitution: 0.9 },
            slippery: { friction: 0.2, restitution: 0.1 }
        };
    }
    
    /**
     * 🚀 启动物理世界
     */
    start() {
        this.isRunning = true;
        this._simulationLoop();
        console.log('⚛️ 物理引擎已启动');
    }
    
    /**
     * ⏸️ 暂停物理
     */
    pause() {
        this.isRunning = false;
    }
    
    /**
     * 🎯 创建碰撞体
     * 
     * @param {Object} options - 配置
     * @param {Entity} entity - 绑定的实体
     * @param {string} shape - 形状 (box, sphere, capsule)
     * @param {Object} size - 大小
     */
    createBody(entity, shape = 'box', size = null) {
        const id = entity.id;
        const position = entity.position.clone();
        const mesh = entity.mesh;
        
        // 根据形状计算尺寸
        let width, height, depth;
        if (size) {
            width = size.x || 1;
            height = size.y || 1;
            depth = size.z || 1;
        } else {
            // 从mesh获取
            width = mesh.scale.x;
            height = mesh.scale.y;
            depth = mesh.scale.z;
        }
        
        // 创建物理体
        const body = {
            id,
            entity,
            shape,
            position: position.clone(),
            velocity: new THREE.Vector3(),
            acceleration: new THREE.Vector3(),
            mass: entity.type === 'player' ? 1 : 
                  entity.type === 'enemy' ? 0.8 : 0.5,
            isStatic: entity.type === 'platform' || entity.type === 'ground',
            isGrounded: false,
            material: 'default',
            collider: {
                type: shape,
                width,
                height,
                depth,
                radius: Math.max(width, depth) / 2
            },
            // 碰撞回调
            onCollision: null,
            onGround: null
        };
        
        this.bodies.set(id, body);
        
        // 如果是玩家或敌人，启用重力
        if (!body.isStatic) {
            this._applyGravity(body);
        }
        
        return body;
    }
    
    /**
     * ⬆️ 跳跃
     */
    jump(body, force = 5) {
        if (body.isGrounded) {
            body.velocity.y = force;
            body.isGrounded = false;
            
            // 跳跃特效
            if (body.entity) {
                this.engine.createEffect({
                    type: 'sparkle',
                    x: body.entity.position.x,
                    y: body.entity.position.y,
                    z: body.entity.position.z
                });
            }
        }
    }
    
    /**
     * ➡️ 施加力
     */
    applyForce(body, force) {
        if (!body.isStatic) {
            body.velocity.add(force.clone().divideScalar(body.mass));
        }
    }
    
    /**
     * 💥 设置碰撞回调
     */
    setCollisionCallback(bodyId, callback) {
        const body = this.bodies.get(bodyId);
        if (body) {
            body.onCollision = callback;
        }
    }
    
    /**
     * 🧱 设置地面材质
     */
    setMaterial(bodyId, materialName) {
        const body = this.bodies.get(bodyId);
        if (body && this.materials[materialName]) {
            body.material = materialName;
        }
    }
    
    /**
     * 🔍 检测碰撞
     */
    checkCollision(body1, body2) {
        const b1 = body1.collider;
        const b2 = body2.collider;
        
        // AABB碰撞检测
        const min1 = {
            x: body1.position.x - b1.width / 2,
            y: body1.position.y - b1.height / 2,
            z: body1.position.z - b1.depth / 2
        };
        const max1 = {
            x: body1.position.x + b1.width / 2,
            y: body1.position.y + b1.height / 2,
            z: body1.position.z + b1.depth / 2
        };
        
        const min2 = {
            x: body2.position.x - b2.width / 2,
            y: body2.position.y - b2.height / 2,
            z: body2.position.z - b2.depth / 2
        };
        const max2 = {
            x: body2.position.x + b2.width / 2,
            y: body2.position.y + b2.height / 2,
            z: body2.position.z + b2.depth / 2
        };
        
        // 检测重叠
        return (min1.x <= max2.x && max1.x >= min2.x) &&
               (min1.y <= max2.y && max1.y >= min2.y) &&
               (min1.z <= max2.z && max1.z >= min2.z);
    }
    
    /**
     * 🔄 物理模拟循环
     */
    _simulationLoop() {
        if (!this.isRunning) return;
        
        const currentTime = performance.now();
        const deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;
        
        // 更新所有动态物体
        this.bodies.forEach((body, id) => {
            if (body.isStatic) return;
            
            // 应用重力
            this._applyGravity(body);
            
            // 更新位置
            this._updatePosition(body, deltaTime);
            
            // 碰撞检测
            this._handleCollisions(body);
            
            // 同步到实体
            if (body.entity && body.entity.isAlive) {
                body.entity.position.copy(body.position);
                body.entity.mesh.position.copy(body.position);
            }
        });
        
        requestAnimationFrame(() => this._simulationLoop());
    }
    
    /**
     * ⬇️ 应用重力
     */
    _applyGravity(body) {
        const gravityForce = new THREE.Vector3(
            this.gravity.x,
            this.gravity.y * body.mass,
            this.gravity.z
        );
        this.applyForce(body, gravityForce);
    }
    
    /**
     * 📍 更新位置
     */
    _updatePosition(body, delta) {
        // 阻尼
        body.velocity.multiplyScalar(0.98);
        
        // 更新位置
        body.position.add(body.velocity.clone().multiplyScalar(delta));
        
        // 地面限制
        if (body.position.y < 0.5) {
            body.position.y = 0.5;
            body.velocity.y = 0;
            body.isGrounded = true;
            
            if (body.onGround && !body.wasGrounded) {
                body.onGround();
            }
        } else {
            body.isGrounded = false;
        }
        body.wasGrounded = body.isGrounded;
    }
    
    /**
     * 💥 处理碰撞
     */
    _handleCollisions(body) {
        if (body.isStatic) return;
        
        this.bodies.forEach((other, id) => {
            if (id === body.id || other.isStatic) return;
            
            if (this.checkCollision(body, other)) {
                // 触发回调
                if (body.onCollision) {
                    body.onCollision(other);
                }
                
                // 玩家与敌人碰撞
                if (body.entity && body.entity.type === 'player' && 
                    other.entity && other.entity.type === 'enemy') {
                    // 简单的伤害处理
                    const damage = 5;
                    body.entity.takeDamage(damage);
                    
                    // 反弹
                    const pushBack = body.position.clone()
                        .sub(other.position)
                        .normalize()
                        .multiplyScalar(2);
                    body.velocity.add(pushBack);
                }
                
                // 玩家与道具碰撞
                if (body.entity && body.entity.type === 'player' && 
                    other.entity && other.entity.type === 'item') {
                    // 收集道具
                    if (body.entity.onItemCollect) {
                        body.entity.onItemCollect(other.entity);
                    }
                }
            }
        });
    }
    
    /**
     * 🧹 清理
     */
    dispose() {
        this.isRunning = false;
        this.bodies.clear();
    }
}

/**
 * 🎮 Animation System - 动画系统
 */
class AnimationSystem {
    constructor(gameEngine) {
        this.engine = gameEngine;
        this.animations = new Map();
        this.animators = new Map();
    }
    
    /**
     * 🎬 播放动画
     */
    playAnimation(entity, animationName) {
        const animator = this.animators.get(entity.id);
        if (animator) {
            animator.play(animationName);
        }
    }
    
    /**
     * 🏃 行走动画
     */
    walkAnimation(entity) {
        const mesh = entity.mesh;
        const startY = mesh.position.y;
        
        const animation = {
            type: 'walk',
            entity,
            speed: 10,
            amplitude: 0.1,
            update: (delta) => {
                mesh.position.y = startY + Math.sin(Date.now() * 0.01) * animation.amplitude;
            }
        };
        
        this.animations.set(entity.id, animation);
    }
    
    /**
     * 💀 死亡动画
     */
    deathAnimation(entity) {
        const mesh = entity.mesh;
        const startScale = mesh.scale.clone();
        const startRotation = mesh.rotation.y;
        
        const animation = {
            type: 'death',
            entity,
            duration: 1000,
            startTime: Date.now(),
            update: () => {
                const elapsed = Date.now() - animation.startTime;
                const progress = Math.min(elapsed / animation.duration, 1);
                
                // 缩小并旋转
                mesh.scale.set(
                    startScale.x * (1 - progress),
                    startScale.y * (1 - progress),
                    startScale.z * (1 - progress)
                );
                mesh.rotation.y = startRotation + progress * Math.PI * 2;
                
                return progress >= 1;
            }
        };
        
        this.animations.set(`${entity.id}_death`, animation);
    }
    
    /**
     * ✨ 受伤动画
     */
    hurtAnimation(entity) {
        const mesh = entity.mesh;
        const originalColor = mesh.material.color.clone();
        
        // 闪红
        mesh.material.color.setHex(0xff0000);
        
        setTimeout(() => {
            if (entity.isAlive) {
                mesh.material.color.copy(originalColor);
            }
        }, 100);
    }
    
    /**
     * 🔄 更新所有动画
     */
    update() {
        this.animations.forEach((anim, id) => {
            const isComplete = anim.update();
            if (isComplete) {
                this.animations.delete(id);
            }
        });
    }
    
    /**
     * 🧹 清理实体的动画
     */
    clearEntityAnimations(entityId) {
        this.animations.delete(entityId);
        this.animations.delete(`${entityId}_death`);
    }
}

/**
 * 🎨 Particle System - 粒子系统
 */
class ParticleSystem {
    constructor(gameEngine) {
        this.engine = gameEngine;
        this.particles = [];
        this.maxParticles = 1000;
    }
    
    /**
     * 🌟 发射粒子
     */
    emit(options) {
        const count = options.count || 20;
        const color = options.color || 0xffffff;
        const position = options.position || { x: 0, y: 0, z: 0 };
        const velocity = options.velocity || { x: 0, y: 5, z: 0 };
        const lifetime = options.lifetime || 1000;
        const size = options.size || 0.1;
        const gravity = options.gravity !== false;
        
        for (let i = 0; i < count; i++) {
            if (this.particles.length >= this.maxParticles) {
                this.particles.shift();
            }
            
            const particle = {
                position: new THREE.Vector3(
                    position.x + (Math.random() - 0.5) * 2,
                    position.y + (Math.random() - 0.5) * 2,
                    position.z + (Math.random() - 0.5) * 2
                ),
                velocity: new THREE.Vector3(
                    (velocity.x + (Math.random() - 0.5) * 2) * 0.5,
                    velocity.y * (0.8 + Math.random() * 0.4),
                    (velocity.z + (Math.random() - 0.5) * 2) * 0.5
                ),
                color,
                size,
                lifetime,
                age: 0,
                mesh: null
            };
            
            // 创建粒子Mesh
            const geometry = new THREE.SphereGeometry(size, 4, 4);
            const material = new THREE.MeshBasicMaterial({
                color,
                transparent: true,
                opacity: 1
            });
            particle.mesh = new THREE.Mesh(geometry, material);
            particle.mesh.position.copy(particle.position);
            this.engine.scene.add(particle.mesh);
            
            this.particles.push(particle);
        }
    }
    
    /**
     * 💥 爆炸效果
     */
    explosion(position, color = 0xff6600) {
        this.emit({
            position,
            color,
            count: 50,
            velocity: { x: 0, y: 5, z: 0 },
            lifetime: 800,
            size: 0.15
        });
    }
    
    /**
     * ✨ 闪光效果
     */
    sparkle(position) {
        this.emit({
            position,
            color: 0xffff00,
            count: 30,
            velocity: { x: 0, y: 3, z: 0 },
            lifetime: 500,
            size: 0.08
        });
    }
    
    /**
     * 💨 烟雾效果
     */
    smoke(position) {
        this.emit({
            position,
            color: 0x888888,
            count: 20,
            velocity: { x: 0, y: 2, z: 0 },
            lifetime: 1500,
            size: 0.2,
            gravity: false
        });
    }
    
    /**
     * 🔄 更新粒子
     */
    update(delta) {
        const toRemove = [];
        
        this.particles.forEach((p, index) => {
            p.age += delta * 1000;
            
            if (p.age >= p.lifetime) {
                toRemove.push(index);
                return;
            }
            
            // 应用重力
            if (p.gravity !== false) {
                p.velocity.y -= 9.8 * delta * 0.5;
            }
            
            // 更新位置
            p.position.add(p.velocity.clone().multiplyScalar(delta));
            
            // 更新mesh
            p.mesh.position.copy(p.position);
            
            // 淡出
            const lifeRatio = 1 - p.age / p.lifetime;
            p.mesh.material.opacity = lifeRatio * 0.8;
            p.mesh.scale.setScalar(lifeRatio);
        });
        
        // 移除死亡粒子
        toRemove.reverse().forEach(index => {
            const p = this.particles[index];
            this.engine.scene.remove(p.mesh);
            p.mesh.geometry.dispose();
            p.mesh.material.dispose();
            this.particles.splice(index, 1);
        });
    }
}

/**
 * 💾 Save System - 存档系统
 */
class SaveSystem {
    constructor() {
        this.slots = 3;
        this.load();
    }
    
    /**
     * 💾 保存游戏
     */
    save(slot, data) {
        const saveData = {
            timestamp: Date.now(),
            version: '1.0',
            player: data.player,
            enemies: data.enemies,
            items: data.items,
            level: data.level,
            stats: data.stats
        };
        
        localStorage.setItem(`game_save_${slot}`, JSON.stringify(saveData));
        console.log(`💾 游戏已保存到槽位 ${slot}`);
        return true;
    }
    
    /**
     * 📂 加载存档
     */
    load(slot) {
        const saveData = localStorage.getItem(`game_save_${slot}`);
        if (saveData) {
            return JSON.parse(saveData);
        }
        return null;
    }
    
    /**
     * 🗑️ 删除存档
     */
    delete(slot) {
        localStorage.removeItem(`game_save_${slot}`);
        console.log(`🗑️ 存档 ${slot} 已删除`);
    }
    
    /**
     * 📋 获取所有存档
     */
    getAllSaves() {
        const saves = [];
        for (let i = 1; i <= this.slots; i++) {
            const data = this.load(i);
            if (data) {
                saves.push({
                    slot: i,
                    timestamp: data.timestamp,
                    player: data.player?.health,
                    level: data.level
                });
            }
        }
        return saves;
    }
    
    /**
     * 🔄 自动存档
     */
    autoSave(data) {
        this.save(0, data);
    }
}

/**
 * 🎵 Sound System - 音效系统
 */
class SoundSystem {
    constructor() {
        this.audioContext = null;
        this.sounds = new Map();
        this.volume = 0.5;
        this.muted = false;
    }
    
    /**
     * 🔊 初始化音频系统
     */
    init() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            console.log('🔊 音频系统已初始化');
        } catch (e) {
            console.warn('⚠️ 音频系统不支持');
        }
    }
    
    /**
     * 🔔 播放音效
     */
    play(type) {
        if (this.muted || !this.audioContext) return;
        
        const sounds = {
            jump: { frequency: 400, duration: 0.1, type: 'sine' },
            hit: { frequency: 200, duration: 0.1, type: 'square' },
            collect: { frequency: 800, duration: 0.15, type: 'sine' },
            explosion: { frequency: 100, duration: 0.3, type: 'sawtooth' },
            win: { frequency: 600, duration: 0.5, type: 'triangle' },
            lose: { frequency: 200, duration: 1, type: 'sawtooth' }
        };
        
        const sound = sounds[type] || sounds.hit;
        this._playTone(sound);
    }
    
    /**
     * 🎵 播放音调
     */
    _playTone({ frequency, duration, type }) {
        if (!this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(this.volume * 0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + duration);
    }
    
    /**
     * 🔊 设置音量
     */
    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
    }
    
    /**
     * 🔇 静音切换
     */
    toggleMute() {
        this.muted = !this.muted;
        return this.muted;
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PhysicsWorld, AnimationSystem, ParticleSystem, SaveSystem, SoundSystem };
}
