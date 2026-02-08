/**
 * 🕹️ AI-Friendly Three.js Game Engine
 * 
 * 专为AI Agent设计的游戏引擎
 * 特点：简单、直观、易于理解
 * 
 * 使用示例:
 * ```javascript
 * const game = new GameEngine();
 * game.createPlayer({ x: 0, y: 0, z: 0 });
 * game.addEnemy({ type: 'goblin', x: 10 });
 * game.start();
 * ```
 */

class GameEngine {
    constructor(config = {}) {
        // 核心配置
        this.config = {
            container: config.container || document.body,
            width: config.width || window.innerWidth,
            height: config.height || window.innerHeight,
            backgroundColor: config.backgroundColor || 0x1a1a2e,
            antialias: config.antialias !== false,
            gravity: config.gravity || { x: 0, y: -9.8, z: 0 }
        };
        
        // 初始化Three.js
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.clock = new THREE.Clock();
        
        // 游戏对象
        this.players = new Map();
        this.enemies = new Map();
        this.projectiles = new Map();
        this.effects = new Map();
        
        // 状态
        this.isRunning = false;
        this.entities = new Map();
        this.idCounter = 0;
        
        // 调试模式
        this.debug = config.debug || false;
    }
    
    /**
     * 🚀 初始化引擎
     */
    init() {
        // 创建场景
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(this.config.backgroundColor);
        
        // 创建相机
        this.camera = new THREE.PerspectiveCamera(
            75,
            this.config.width / this.config.height,
            0.1,
            1000
        );
        this.camera.position.set(0, 10, 20);
        this.camera.lookAt(0, 0, 0);
        
        // 创建渲染器
        this.renderer = new THREE.WebGLRenderer({
            antialias: this.config.antialias
        });
        this.renderer.setSize(this.config.width, this.config.height);
        this.renderer.shadowMap.enabled = true;
        this.config.container.appendChild(this.renderer.domElement);
        
        // 添加光照
        this._setupLights();
        
        // 添加地面
        this._setupGround();
        
        // 添加辅助工具
        if (this.debug) {
            this._setupDebug();
        }
        
        // 窗口大小调整
        window.addEventListener('resize', () => this._onResize());
        
        console.log('🎮 GameEngine initialized!');
        return this;
    }
    
    /**
     * 💡 设置光照
     */
    _setupLights() {
        // 环境光
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(ambientLight);
        
        // 主光源
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 20, 10);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        this.scene.add(directionalLight);
        
        // 点光源（用于特效）
        this.pointLights = [];
    }
    
    /**
     * 🌱 设置地面
     */
    _setupGround() {
        const groundGeometry = new THREE.PlaneGeometry(100, 100);
        const groundMaterial = new THREE.MeshStandardMaterial({
            color: 0x3d5a3d,
            roughness: 0.8
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);
        
        // 网格辅助线
        const gridHelper = new THREE.GridHelper(100, 100, 0x444444, 0x333333);
        this.scene.add(gridHelper);
    }
    
    /**
     * 🐛 调试工具
     */
    _setupDebug() {
        const axesHelper = new THREE.AxesHelper(5);
        this.scene.add(axesHelper);
    }
    
    /**
     * 🎯 创建玩家
     * 
     * @param {Object} options - 玩家配置
     * @param {number} options.x - X坐标
     * @param {number} options.y - Y坐标  
     * @param {number} options.z - Z坐标
     * @param {string} options.color - 颜色
     * @param {string} options.shape - 形状 ('box' | 'sphere' | 'capsule')
     * @returns {Entity} 玩家实体
     */
    createPlayer(options = {}) {
        const id = `player_${this.idCounter++}`;
        
        const player = new Entity({
            id,
            type: 'player',
            position: new THREE.Vector3(
                options.x || 0,
                options.y || 0.5,
                options.z || 0
            ),
            color: options.color || 0x3498db,
            shape: options.shape || 'box',
            size: options.size || { x: 1, y: 1, z: 1 },
            scene: this.scene
        });
        
        this.players.set(id, player);
        return player;
    }
    
    /**
     * 👹 创建敌人
     * 
     * @param {Object} options - 敌人配置
     * @param {string} options.type - 敌人类型 ('goblin' | 'slime' | 'dragon' | 'skeleton')
     * @param {number} options.x - X坐标
     * @param {number} options.y - Y坐标
     * @param {number} options.z - Z坐标
     * @returns {Entity} 敌人实体
     */
    createEnemy(options = {}) {
        const id = `enemy_${this.idCounter++}`;
        
        // 根据类型设置属性
        const enemyTypes = {
            goblin: { color: 0x27ae60, size: 0.8, health: 20, speed: 3 },
            slime: { color: 0x9b59b6, size: 0.6, health: 10, speed: 1 },
            dragon: { color: 0xe74c3c, size: 2, health: 200, speed: 5 },
            skeleton: { color: 0xecf0f1, size: 1, health: 30, speed: 2 }
        };
        
        const typeConfig = enemyTypes[options.type] || enemyTypes.goblin;
        
        const enemy = new Entity({
            id,
            type: 'enemy',
            enemyType: options.type,
            position: new THREE.Vector3(
                options.x || 10,
                options.y || typeConfig.size / 2,
                options.z || 0
            ),
            color: options.color || typeConfig.color,
            shape: 'box',
            size: { 
                x: typeConfig.size, 
                y: typeConfig.size, 
                z: typeConfig.size 
            },
            health: options.health || typeConfig.health,
            maxHealth: options.health || typeConfig.health,
            speed: options.speed || typeConfig.speed,
            scene: this.scene
        });
        
        this.enemies.set(id, enemy);
        return enemy;
    }
    
    /**
     * 🎁 创建道具
     * 
     * @param {Object} options - 道具配置
     * @param {string} options.type - 道具类型 ('coin' | 'heart' | 'shield' | 'sword')
     * @param {number} options.x - X坐标
     * @param {number} options.y - Y坐标
     * @param {number} options.z - Z坐标
     * @returns {Entity} 道具实体
     */
    createItem(options = {}) {
        const id = `item_${this.idCounter++}`;
        
        const itemTypes = {
            coin: { color: 0xf1c40f, shape: 'sphere', value: 10 },
            heart: { color: 0xe74c3c, shape: 'heart', value: 1 },
            shield: { color: 0x3498db, shape: 'box', value: 1 },
            sword: { color: 0x95a5a6, shape: 'sword', value: 1 }
        };
        
        const typeConfig = itemTypes[options.type] || itemTypes.coin;
        
        const item = new Entity({
            id,
            type: 'item',
            itemType: options.type,
            position: new THREE.Vector3(
                options.x || 5,
                options.y || 0.5,
                options.z || 0
            ),
            color: options.color || typeConfig.color,
            shape: options.shape || typeConfig.shape,
            size: { x: 0.5, y: 0.5, z: 0.5 },
            value: options.value || typeConfig.value,
            scene: this.scene
        });
        
        this.entities.set(id, item);
        return item;
    }
    
    /**
     * ⚡ 创建特效
     * 
     * @param {Object} options - 特效配置
     * @param {string} options.type - 特效类型 ('explosion' | 'sparkle' | 'smoke')
     * @param {number} options.x - X坐标
     * @param {number} options.y - Y坐标
     * @param {number} options.z - Z坐标
     */
    createEffect(options = {}) {
        const id = `effect_${this.idCounter++}`;
        
        const effect = new Entity({
            id,
            type: 'effect',
            effectType: options.type,
            position: new THREE.Vector3(
                options.x || 0,
                options.y || 0,
                options.z || 0
            ),
            color: options.color || 0xffffff,
            scene: this.scene
        });
        
        this.effects.set(id, effect);
        
        // 自动销毁特效
        setTimeout(() => {
            this.effects.delete(id);
            effect.destroy();
        }, 1000);
        
        return effect;
    }
    
    /**
     * 📍 获取所有实体
     */
    getEntities() {
        return new Map([...this.players, ...this.enemies, ...this.entities]);
    }
    
    /**
     * 🔍 根据类型查找实体
     */
    findByType(type) {
        const results = [];
        this.getEntities().forEach((entity, id) => {
            if (entity.type === type) {
                results.push(entity);
            }
        });
        return results;
    }
    
    /**
     * 🎮 移动相机
     * 
     * @param {Object} position - 目标位置
     */
    moveCamera(position) {
        if (position.x !== undefined) this.camera.position.x = position.x;
        if (position.y !== undefined) this.camera.position.y = position.y;
        if (position.z !== undefined) this.camera.position.z = position.z;
        this.camera.lookAt(0, 0, 0);
    }
    
    /**
     * ▶️ 开始游戏
     */
    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this._animate();
        console.log('🎮 Game started!');
    }
    
    /**
     * ⏸️ 暂停游戏
     */
    pause() {
        this.isRunning = false;
    }
    
    /**
     * 🔄 游戏循环
     */
    _animate() {
        if (!this.isRunning) return;
        
        requestAnimationFrame(() => this._animate());
        
        const delta = this.clock.getDelta();
        
        // 更新所有实体
        this.getEntities().forEach(entity => {
            entity.update(delta);
        });
        
        // 渲染场景
        this.renderer.render(this.scene, this.camera);
    }
    
    /**
     * 📐 窗口大小调整
     */
    _onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    /**
     * 🧹 清理资源
     */
    dispose() {
        this.isRunning = false;
        this.players.forEach(p => p.destroy());
        this.enemies.forEach(e => e.destroy());
        this.entities.forEach(e => e.destroy());
        this.scene.clear();
        this.renderer.dispose();
    }
}

/**
 * 🎭 实体类
 */
class Entity {
    constructor(options) {
        this.id = options.id;
        this.type = options.type;
        this.position = options.position || new THREE.Vector3();
        this.velocity = new THREE.Vector3();
        this.rotation = new THREE.Euler();
        this.scale = new THREE.Vector3(1, 1, 1);
        
        this.color = options.color || 0xffffff;
        this.size = options.size || { x: 1, y: 1, z: 1 };
        this.health = options.health || 100;
        this.maxHealth = options.maxHealth || 100;
        this.speed = options.speed || 5;
        this.isAlive = true;
        
        // 创建网格
        this.mesh = this._createMesh(options);
        this.mesh.position.copy(this.position);
        options.scene.add(this.mesh);
        
        // 动画状态
        this.animations = new Map();
        this.currentAnimation = null;
    }
    
    /**
     * 创建网格
     */
    _createMesh(options) {
        let geometry;
        let shape = options.shape || 'box';
        
        switch (shape) {
            case 'sphere':
                geometry = new THREE.SphereGeometry(
                    Math.min(options.size.x, options.size.y, options.size.z) / 2,
                    32, 32
                );
                break;
            case 'capsule':
                geometry = new THREE.CapsuleGeometry(
                    Math.min(options.size.x, options.size.z) / 2,
                    Math.max(options.size.y - options.size.x, 0),
                    4, 8
                );
                break;
            case 'player':
                geometry = new THREE.BoxGeometry(options.size.x, options.size.y * 1.5, options.size.z);
                break;
            case 'enemy':
                geometry = new THREE.BoxGeometry(options.size.x, options.size.y, options.size.z);
                break;
            case 'heart':
                // 简化：使用球体代替
                geometry = new THREE.SphereGeometry(0.3, 16, 16);
                break;
            default: // 'box'
                geometry = new THREE.BoxGeometry(options.size.x, options.size.y, options.size.z);
        }
        
        const material = new THREE.MeshStandardMaterial({
            color: options.color,
            roughness: 0.7,
            metalness: 0.1
        });
        
        const mesh = new THREE.Mesh(geometry, material);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData.entity = this;
        
        return mesh;
    }
    
    /**
     * 📍 设置位置
     */
    setPosition(x, y, z) {
        this.position.set(x, y, z);
        this.mesh.position.set(x, y, z);
    }
    
    /**
     * ➡️ 移动
     * 
     * @param {number} x - X方向
     * @param {number} y - Y方向
     * @param {number} z - Z方向
     */
    move(x, y, z) {
        this.velocity.set(x * this.speed, y, z * this.speed);
        this.position.add(this.velocity.clone().multiplyScalar(0.016)); // ~60fps
        this.mesh.position.copy(this.position);
    }
    
    /**
     * 🌀 旋转
     */
    rotate(axis, angle) {
        switch (axis) {
            case 'x':
                this.rotation.x += angle;
                break;
            case 'y':
                this.rotation.y += angle;
                break;
            case 'z':
                this.rotation.z += angle;
                break;
        }
        this.mesh.rotation.setFromEuler(this.rotation);
    }
    
    /**
     * ❤️ 受伤
     */
    takeDamage(amount) {
        this.health -= amount;
        if (this.health <= 0) {
            this.health = 0;
            this.isAlive = false;
            this.destroy();
        }
        return this.health;
    }
    
    /**
     * 💚 治疗
     */
    heal(amount) {
        this.health = Math.min(this.health + amount, this.maxHealth);
        return this.health;
    }
    
    /**
     * 📏 缩放
     */
    setScale(x, y, z) {
        this.scale.set(x, y, z);
        this.mesh.scale.set(x, y, z);
    }
    
    /**
     * 🔄 更新
     */
    update(delta) {
        // 默认：浮动动画
        if (this.type === 'item' || this.type === 'effect') {
            this.mesh.position.y += Math.sin(Date.now() * 0.003) * 0.005;
            this.mesh.rotation.y += delta;
        }
    }
    
    /**
     * 🗑️ 销毁
     */
    destroy() {
        this.isAlive = false;
        this.mesh.parent.remove(this.mesh);
        this.mesh.geometry.dispose();
        this.mesh.material.dispose();
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GameEngine, Entity };
}
