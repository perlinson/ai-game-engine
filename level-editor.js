/**
 * 🎨 Level Editor - 关卡编辑器
 * 可视化创建和编辑游戏关卡
 */

class LevelEditor {
    constructor(gameEngine) {
        this.engine = gameEngine;
        this.scene = gameEngine.scene;
        this.camera = gameEngine.camera;
        this.renderer = gameEngine.renderer;
        
        // 编辑器状态
        this.mode = 'select'; // select, place, move, delete
        this.selectedObject = null;
        this.placementType = 'box';
        this.gridSize = 1;
        
        // 关卡数据
        this.levelData = {
            name: '新关卡',
            objects: [],
            spawnPoints: [],
            enemies: [],
            items: [],
            settings: {
                ambientLight: 0.4,
                fog: false,
                gravity: -9.8
            }
        };
        
        // UI元素
        this.ui = null;
        this.isRunning = false;
        
        // Raycaster for mouse picking
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
        this.gridHelper = null;
        this.gizmo = null;
        
        // 撤销/重做
        this.history = [];
        this.historyIndex = -1;
        
        // 预览物体
        this.previewMesh = null;
    }
    
    /**
     * 🚀 初始化编辑器
     */
    init() {
        this._createGrid();
        this._createGizmo();
        this._createUI();
        this._setupEventListeners();
        
        console.log('🎨 Level Editor 已启动');
        return this;
    }
    
    /**
     * 📐 创建网格
     */
    _createGrid() {
        // 主网格
        this.gridHelper = new THREE.GridHelper(50, 50, 0x444444, 0x333333);
        this.scene.add(this.gridHelper);
        
        // 辅助网格（更小的格子）
        const smallGrid = new THREE.GridHelper(50, 100, 0x222222, 0x222222);
        smallGrid.position.y = 0.01;
        this.scene.add(smallGrid);
    }
    
    /**
     * 🎯 创建Gizmo（变换手柄）
     */
    _createGizmo() {
        const gizmoGroup = new THREE.Group();
        
        // X轴（红色）
        const xArrow = new THREE.ArrowHelper(
            new THREE.Vector3(1, 0, 0),
            new THREE.Vector3(0, 0, 0),
            1.5, 0xff0000
        );
        gizmoGroup.add(xArrow);
        
        // Y轴（绿色）
        const yArrow = new THREE.ArrowHelper(
            new THREE.Vector3(0, 1, 0),
            new THREE.Vector3(0, 0, 0),
            1.5, 0x00ff00
        );
        gizmoGroup.add(yArrow);
        
        // Z轴（蓝色）
        const zArrow = new THREE.ArrowHelper(
            new THREE.Vector3(0, 0, 1),
            new THREE.Vector3(0, 0, 0),
            1.5, 0x0000ff
        );
        gizmoGroup.add(zArrow);
        
        this.gizmo = gizmoGroup;
        gizmoGroup.visible = false;
        this.scene.add(gizmoGroup);
    }
    
    /**
     * 🎨 创建UI界面
     */
    _createUI() {
        const container = document.createElement('div');
        container.id = 'level-editor-ui';
        container.innerHTML = `
            <style>
                #level-editor-ui {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    pointer-events: none;
                    font-family: 'Segoe UI', sans-serif;
                }
                
                /* 顶部工具栏 */
                .editor-toolbar {
                    position: absolute;
                    top: 20px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: rgba(0,0,0,0.8);
                    padding: 10px 20px;
                    border-radius: 10px;
                    display: flex;
                    gap: 10px;
                    pointer-events: auto;
                    backdrop-filter: blur(10px);
                }
                
                .toolbar-btn {
                    padding: 10px 15px;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 1.2rem;
                    transition: all 0.3s;
                    background: rgba(255,255,255,0.1);
                    color: #fff;
                }
                
                .toolbar-btn:hover {
                    background: rgba(255,255,255,0.2);
                    transform: scale(1.1);
                }
                
                .toolbar-btn.active {
                    background: linear-gradient(135deg, #f39c12, #e74c3c);
                    box-shadow: 0 5px 20px rgba(243, 156, 18, 0.4);
                }
                
                /* 左侧面板 */
                .editor-panel {
                    position: absolute;
                    top: 80px;
                    left: 20px;
                    width: 250px;
                    background: rgba(0,0,0,0.8);
                    padding: 20px;
                    border-radius: 15px;
                    pointer-events: auto;
                    backdrop-filter: blur(10px);
                    max-height: calc(100vh - 160px);
                    overflow-y: auto;
                }
                
                .panel-section {
                    margin-bottom: 20px;
                }
                
                .panel-section h3 {
                    font-size: 0.9rem;
                    color: #f39c12;
                    margin-bottom: 10px;
                    text-transform: uppercase;
                }
                
                .object-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 8px;
                }
                
                .object-btn {
                    padding: 10px;
                    background: rgba(255,255,255,0.1);
                    border: 2px solid transparent;
                    border-radius: 8px;
                    cursor: pointer;
                    text-align: center;
                    transition: all 0.3s;
                    color: #fff;
                }
                
                .object-btn:hover {
                    background: rgba(255,255,255,0.2);
                    border-color: #f39c12;
                }
                
                .object-btn .icon {
                    font-size: 1.5rem;
                    display: block;
                    margin-bottom: 5px;
                }
                
                .object-btn .name {
                    font-size: 0.7rem;
                    opacity: 0.8;
                }
                
                /* 右侧属性面板 */
                .property-panel {
                    position: absolute;
                    top: 80px;
                    right: 20px;
                    width: 280px;
                    background: rgba(0,0,0,0.8);
                    padding: 20px;
                    border-radius: 15px;
                    pointer-events: auto;
                    backdrop-filter: blur(10px);
                }
                
                .property-group {
                    margin-bottom: 15px;
                }
                
                .property-group label {
                    display: block;
                    font-size: 0.8rem;
                    color: #888;
                    margin-bottom: 5px;
                }
                
                .property-group input,
                .property-group select {
                    width: 100%;
                    padding: 8px;
                    background: rgba(255,255,255,0.1);
                    border: 1px solid rgba(255,255,255,0.2);
                    border-radius: 5px;
                    color: #fff;
                    font-size: 0.9rem;
                }
                
                .property-row {
                    display: flex;
                    gap: 10px;
                }
                
                .property-row .property-group {
                    flex: 1;
                }
                
                /* 底部状态栏 */
                .editor-status {
                    position: absolute;
                    bottom: 20px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: rgba(0,0,0,0.7);
                    padding: 10px 20px;
                    border-radius: 20px;
                    display: flex;
                    gap: 20px;
                    pointer-events: auto;
                    font-size: 0.85rem;
                }
                
                .status-item {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                }
                
                /* 对象列表 */
                .object-list {
                    max-height: 200px;
                    overflow-y: auto;
                }
                
                .object-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 8px 10px;
                    background: rgba(255,255,255,0.05);
                    border-radius: 5px;
                    margin-bottom: 5px;
                    cursor: pointer;
                    transition: all 0.3s;
                }
                
                .object-item:hover {
                    background: rgba(255,255,255,0.1);
                }
                
                .object-item.selected {
                    background: rgba(243, 156, 18, 0.3);
                    border-left: 3px solid #f39c12;
                }
                
                .object-item .delete-btn {
                    opacity: 0;
                    padding: 2px 8px;
                    background: #e74c3c;
                    border: none;
                    border-radius: 3px;
                    color: #fff;
                    cursor: pointer;
                }
                
                .object-item:hover .delete-btn {
                    opacity: 1;
                }
                
                /* 缩略图预览 */
                .preview-thumb {
                    width: 100%;
                    height: 150px;
                    background: rgba(255,255,255,0.1);
                    border-radius: 8px;
                    margin-bottom: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 3rem;
                }
                
                /* 导出导入按钮 */
                .export-btns {
                    display: flex;
                    gap: 10px;
                    margin-top: 15px;
                }
                
                .export-btn {
                    flex: 1;
                    padding: 10px;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 0.85rem;
                    transition: all 0.3s;
                }
                
                .export-btn.save {
                    background: linear-gradient(135deg, #27ae60, #2ecc71);
                    color: #fff;
                }
                
                .export-btn.load {
                    background: linear-gradient(135deg, #3498db, #2980b9);
                    color: #fff;
                }
                
                .export-btn.test {
                    background: linear-gradient(135deg, #9b59b6, #8e44ad);
                    color: #fff;
                }
                
                /* 快捷键提示 */
                .shortcuts {
                    font-size: 0.75rem;
                    color: #888;
                    margin-top: 15px;
                    padding-top: 15px;
                    border-top: 1px solid rgba(255,255,255,0.1);
                }
                
                .shortcut {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 5px;
                }
                
                .shortcut kbd {
                    background: rgba(255,255,255,0.1);
                    padding: 2px 6px;
                    border-radius: 3px;
                }
            </style>
            
            <!-- 顶部工具栏 -->
            <div class="editor-toolbar">
                <button class="toolbar-btn active" data-tool="select" title="选择 (V)">👆</button>
                <button class="toolbar-btn" data-tool="move" title="移动 (M)">✋</button>
                <button class="toolbar-btn" data-tool="rotate" title="旋转 (R)">🔄</button>
                <button class="toolbar-btn" data-tool="scale" title="缩放 (S)">📐</button>
                <button class="toolbar-btn" data-tool="delete" title="删除 (Del)">🗑️</button>
                <div style="width: 1px; background: rgba(255,255,255,0.3); margin: 0 5px;"></div>
                <button class="toolbar-btn" data-action="undo" title="撤销 (Ctrl+Z)">↩️</button>
                <button class="toolbar-btn" data-action="redo" title="重做 (Ctrl+Y)">↪️</button>
                <div style="width: 1px; background: rgba(255,255,255,0.3); margin: 0 5px;"></div>
                <button class="toolbar-btn" data-action="clear" title="清空">🧹</button>
            </div>
            
            <!-- 左侧对象面板 -->
            <div class="editor-panel">
                <div class="panel-section">
                    <h3>📦 基础物体</h3>
                    <div class="object-grid">
                        <div class="object-btn" data-type="box">
                            <span class="icon">📦</span>
                            <span class="name">方块</span>
                        </div>
                        <div class="object-btn" data-type="sphere">
                            <span class="icon">⚽</span>
                            <span class="name">球体</span>
                        </div>
                        <div class="object-btn" data-type="cylinder">
                            <span class="icon">🛢️</span>
                            <span class="name">圆柱</span>
                        </div>
                        <div class="object-btn" data-type="platform">
                            <span class="icon">📐</span>
                            <span class="name">平台</span>
                        </div>
                    </div>
                </div>
                
                <div class="panel-section">
                    <h3>🌿 环境</h3>
                    <div class="object-grid">
                        <div class="object-btn" data-type="tree">
                            <span class="icon">🌲</span>
                            <span class="name">树</span>
                        </div>
                        <div class="object-btn" data-type="rock">
                            <span class="icon">🪨</span>
                            <span class="name">岩石</span>
                        </div>
                        <div class="object-btn" data-type="water">
                            <span class="icon">💧</span>
                            <span class="name">水面</span>
                        </div>
                        <div class="object-btn" data-type="wall">
                            <span class="icon">🧱</span>
                            <span class="name">墙壁</span>
                        </div>
                    </div>
                </div>
                
                <div class="panel-section">
                    <h3>🎮 游戏对象</h3>
                    <div class="object-grid">
                        <div class="object-btn" data-type="spawn">
                            <span class="icon">⭐</span>
                            <span class="name">出生点</span>
                        </div>
                        <div class="object-btn" data-type="enemy-spawn">
                            <span class="icon">👹</span>
                            <span class="name">敌人生成</span>
                        </div>
                        <div class="object-btn" data-type="coin">
                            <span class="icon">🪙</span>
                            <span class="name">金币</span>
                        </div>
                        <div class="object-btn" data-type="goal">
                            <span class="icon">🏁</span>
                            <span class="name">终点</span>
                        </div>
                    </div>
                </div>
                
                <div class="panel-section">
                    <h3>🏗️ 建筑</h3>
                    <div class="object-grid">
                        <div class="object-btn" data-type="house">
                            <span class="icon">🏠</span>
                            <span class="name">房子</span>
                        </div>
                        <div class="object-btn" data-type="tower">
                            <span class="icon">🗼</span>
                            <span class="name">塔</span>
                        </div>
                        <div class="object-btn" data-type="bridge">
                            <span class="icon">🌉</span>
                            <span class="name">桥</span>
                        </div>
                        <div class="object-btn" data-type="gate">
                            <span class="icon">🚪</span>
                            <span class="name">门</span>
                        </div>
                    </div>
                </div>
                
                <div class="export-btns">
                    <button class="export-btn save" onclick="levelEditor.exportLevel()">💾 保存</button>
                    <button class="export-btn load" onclick="levelEditor.importLevel()">📂 加载</button>
                </div>
                <div class="export-btns">
                    <button class="export-btn test" onclick="levelEditor.testLevel()">▶️ 测试</button>
                </div>
                
                <div class="shortcuts">
                    <div class="shortcut"><span>选择</span> <kbd>V</kbd></div>
                    <div class="shortcut"><span>移动</span> <kbd>M</kbd></div>
                    <div class="shortcut"><span>旋转</span> <kbd>R</kbd></div>
                    <div class="shortcut"><span>缩放</span> <kbd>S</kbd></div>
                    <div class="shortcut"><span>删除</span> <kbd>Del</kbd></div>
                    <div class="shortcut"><span>撤销</span> <kbd>Ctrl+Z</kbd></div>
                </div>
            </div>
            
            <!-- 右侧属性面板 -->
            <div class="property-panel" id="property-panel">
                <div class="panel-section">
                    <h3>📝 关卡信息</h3>
                    <div class="property-group">
                        <label>关卡名称</label>
                        <input type="text" id="level-name" value="新关卡">
                    </div>
                    <div class="property-row">
                        <div class="property-group">
                            <label>环境光</label>
                            <input type="range" id="ambient-light" min="0" max="1" step="0.1" value="0.4">
                        </div>
                    </div>
                </div>
                
                <div class="panel-section" id="object-properties" style="display: none;">
                    <h3>⚙️ 对象属性</h3>
                    <div class="property-row">
                        <div class="property-group">
                            <label>位置 X</label>
                            <input type="number" id="prop-x" step="0.5">
                        </div>
                        <div class="property-group">
                            <label>Y</label>
                            <input type="number" id="prop-y" step="0.5">
                        </div>
                        <div class="property-group">
                            <label>Z</label>
                            <input type="number" id="prop-z" step="0.5">
                        </div>
                    </div>
                    <div class="property-row">
                        <div class="property-group">
                            <label>旋转 Y</label>
                            <input type="number" id="prop-ry" step="15">
                        </div>
                        <div class="property-group">
                            <label>缩放</label>
                            <input type="number" id="prop-scale" step="0.5" min="0.1">
                        </div>
                    </div>
                    <div class="property-group">
                        <label>颜色</label>
                        <input type="color" id="prop-color" value="#ffffff">
                    </div>
                    <div class="property-group">
                        <label>备注</label>
                        <input type="text" id="prop-note">
                    </div>
                </div>
                
                <div class="panel-section" id="no-selection">
                    <div class="preview-thumb">📦</div>
                    <p style="text-align: center; color: #888; font-size: 0.9rem;">
                        点击对象选择或创建新对象
                    </p>
                </div>
                
                <div class="panel-section">
                    <h3>📋 对象列表</h3>
                    <div class="object-list" id="object-list">
                        <p style="color: #666; font-size: 0.8rem; text-align: center;">
                            暂无对象
                        </p>
                    </div>
                </div>
            </div>
            
            <!-- 底部状态栏 -->
            <div class="editor-status">
                <div class="status-item">
                    <span>📦</span>
                    <span id="object-count">0 个对象</span>
                </div>
                <div class="status-item">
                    <span>📏</span>
                    <span id="grid-size">网格: 1m</span>
                </div>
                <div class="status-item">
                    <span>📁</span>
                    <span id="level-mode">编辑模式</span>
                </div>
            </div>
        `;
        
        document.body.appendChild(container);
        this.ui = container;
    }
    
    /**
     * 🖱️ 设置事件监听
     */
    _setupEventListeners() {
        // 工具栏按钮
        this.ui.querySelectorAll('.toolbar-btn[data-tool]').forEach(btn => {
            btn.addEventListener('click', () => {
                this.setMode(btn.dataset.tool);
                this.ui.querySelectorAll('.toolbar-btn[data-tool]').forEach(b => 
                    b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
        
        // 撤销/重做
        this.ui.querySelectorAll('.toolbar-btn[data-action]').forEach(btn => {
            btn.addEventListener('click', () => {
                if (btn.dataset.action === 'undo') this.undo();
                if (btn.dataset.action === 'redo') this.redo();
                if (btn.dataset.action === 'clear') this.clearLevel();
            });
        });
        
        // 创建对象按钮
        this.ui.querySelectorAll('.object-btn[data-type]').forEach(btn => {
            btn.addEventListener('click', () => {
                this.createObject(btn.dataset.type);
            });
        });
        
        // 鼠标事件
        const canvas = this.renderer.domElement;
        canvas.addEventListener('mousedown', (e) => this._onMouseDown(e));
        canvas.addEventListener('mousemove', (e) => this._onMouseMove(e));
        canvas.addEventListener('mouseup', (e) => this._onMouseUp(e));
        
        // 键盘事件
        window.addEventListener('keydown', (e) => this._onKeyDown(e));
        
        // 属性输入
        document.getElementById('prop-x').addEventListener('change', () => this._updateSelectedPosition());
        document.getElementById('prop-y').addEventListener('change', () => this._updateSelectedPosition());
        document.getElementById('prop-z').addEventListener('change', () => this._updateSelectedPosition());
        document.getElementById('prop-ry').addEventListener('change', () => this._updateSelectedRotation());
        document.getElementById('prop-scale').addEventListener('change', () => this._updateSelectedScale());
        document.getElementById('prop-color').addEventListener('change', () => this._updateSelectedColor());
        
        // 关卡名称
        document.getElementById('level-name').addEventListener('change', (e) => {
            this.levelData.name = e.target.value;
        });
    }
    
    /**
     * 🎯 设置编辑模式
     */
    setMode(mode) {
        this.mode = mode;
        this.gizmo.visible = false;
        
        // 更新光标
        const canvas = this.renderer.domElement;
        canvas.style.cursor = mode === 'delete' ? 'not-allowed' : 'default';
        
        console.log(`🎨 编辑模式: ${mode}`);
    }
    
    /**
     * 📦 创建对象
     */
    createObject(type, position = null, properties = {}) {
        const id = `obj_${Date.now()}`;
        
        // 默认位置
        const pos = position || {
            x: (Math.random() - 0.5) * 10,
            y: properties.y || 0.5,
            z: (Math.random() - 0.5) * 10
        };
        
        // 创建网格
        let geometry, material, mesh;
        let objectType = type;
        
        switch (type) {
            case 'box':
                geometry = new THREE.BoxGeometry(1, 1, 1);
                material = new THREE.MeshStandardMaterial({ 
                    color: properties.color || 0x8b4513 
                });
                mesh = new THREE.Mesh(geometry, material);
                break;
                
            case 'sphere':
                geometry = new THREE.SphereGeometry(0.5, 32, 32);
                material = new THREE.MeshStandardMaterial({ 
                    color: properties.color || 0x3498db 
                });
                mesh = new THREE.Mesh(geometry, material);
                break;
                
            case 'cylinder':
                geometry = new THREE.CylinderGeometry(0.5, 0.5, 1, 32);
                material = new THREE.MeshStandardMaterial({ 
                    color: properties.color || 0x808080 
                });
                mesh = new THREE.Mesh(geometry, material);
                break;
                
            case 'platform':
                geometry = new THREE.BoxGeometry(
                    properties.width || 3,
                    properties.height || 0.5,
                    properties.depth || 3
                );
                material = new THREE.MeshStandardMaterial({ 
                    color: properties.color || 0x228b22 
                });
                mesh = new THREE.Mesh(geometry, material);
                pos.y = properties.y || 1;
                break;
                
            case 'tree':
                // 树干
                const trunkGeom = new THREE.CylinderGeometry(0.2, 0.3, 1.5, 8);
                const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
                const trunk = new THREE.Mesh(trunkGeom, trunkMat);
                trunk.position.y = 0.75;
                
                // 树冠
                const leavesGeom = new THREE.ConeGeometry(1, 2, 8);
                const leavesMat = new THREE.MeshStandardMaterial({ color: 0x228b22 });
                const leaves = new THREE.Mesh(leavesGeom, leavesMat);
                leaves.position.y = 2.5;
                
                mesh = new THREE.Group();
                mesh.add(trunk);
                mesh.add(leaves);
                objectType = 'tree';
                break;
                
            case 'rock':
                geometry = new THREE.DodecahedronGeometry(0.5, 0);
                material = new THREE.MeshStandardMaterial({ 
                    color: properties.color || 0x696969,
                    flatShading: true
                });
                mesh = new THREE.Mesh(geometry, material);
                pos.y = 0.3;
                break;
                
            case 'spawn':
                geometry = new THREE.SphereGeometry(0.3, 16, 16);
                material = new THREE.MeshStandardMaterial({ 
                    color: 0x2ecc71,
                    emissive: 0x2ecc71,
                    emissiveIntensity: 0.5
                });
                mesh = new THREE.Mesh(geometry, material);
                pos.y = 0.3;
                objectType = 'spawn';
                break;
                
            case 'enemy-spawn':
                geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
                material = new THREE.MeshStandardMaterial({ 
                    color: 0xe74c3c,
                    transparent: true,
                    opacity: 0.7
                });
                mesh = new THREE.Mesh(geometry, material);
                pos.y = 0.25;
                objectType = 'enemy-spawn';
                break;
                
            case 'coin':
                geometry = new THREE.TorusGeometry(0.3, 0.1, 8, 16);
                material = new THREE.MeshStandardMaterial({ 
                    color: 0xf1c40f,
                    emissive: 0xf1c40f,
                    emissiveIntensity: 0.3
                });
                mesh = new THREE.Mesh(geometry, material);
                pos.y = 1;
                break;
                
            case 'goal':
                geometry = new THREE.BoxGeometry(1, 2, 0.1);
                material = new THREE.MeshStandardMaterial({ 
                    color: 0xf1c40f,
                    transparent: true,
                    opacity: 0.8
                });
                mesh = new THREE.Mesh(geometry, material);
                pos.y = 1;
                break;
                
            case 'house':
                mesh = this._createHouse();
                objectType = 'house';
                break;
                
            case 'tower':
                mesh = this._createTower();
                objectType = 'tower';
                break;
                
            case 'bridge':
                geometry = new THREE.BoxGeometry(2, 0.2, 4);
                material = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
                mesh = new THREE.Mesh(geometry, material);
                pos.y = 0.5;
                break;
                
            case 'gate':
                geometry = new THREE.BoxGeometry(2, 2, 0.2);
                material = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
                mesh = new THREE.Mesh(geometry, material);
                pos.y = 1;
                
                // 门框
                const frameGeom = new THREE.BoxGeometry(0.2, 2.2, 0.3);
                const leftFrame = new THREE.Mesh(frameGeom, material);
                leftFrame.position.x = -1.1;
                const rightFrame = new THREE.Mesh(frameGeom, material);
                rightFrame.position.x = 1.1;
                
                const gateGroup = new THREE.Group();
                gateGroup.add(mesh);
                gateGroup.add(leftFrame);
                gateGroup.add(rightFrame);
                mesh = gateGroup;
                break;
                
            default:
                return null;
        }
        
        // 设置位置
        mesh.position.set(pos.x, pos.y, pos.z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        
        // 存储对象数据
        const objectData = {
            id,
            type: objectType,
            mesh,
            position: { x: pos.x, y: pos.y, z: pos.z },
            rotation: { x: 0, y: 0, z: 0 },
            scale: { x: 1, y: 1, z: 1 },
            properties
        };
        
        this.levelData.objects.push(objectData);
        this.scene.add(mesh);
        
        // 添加到场景
        mesh.userData.objectId = id;
        
        // 记录历史
        this._saveHistory('create', objectData);
        
        // 更新UI
        this._updateObjectList();
        this._updateStatus();
        
        // 选择新对象
        this.selectObject(id);
        
        console.log(`✅ 创建对象: ${type}`);
        return objectData;
    }
    
    /**
     * 🏠 创建房子模型
     */
    _createHouse() {
        const group = new THREE.Group();
        
        // 主体
        const bodyGeom = new THREE.BoxGeometry(3, 2, 3);
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0xdeb887 });
        const body = new THREE.Mesh(bodyGeom, bodyMat);
        body.position.y = 1;
        group.add(body);
        
        // 屋顶
        const roofGeom = new THREE.ConeGeometry(2.5, 1.5, 4);
        const roofMat = new THREE.MeshStandardMaterial({ color: 0x8b0000 });
        const roof = new THREE.Mesh(roofGeom, roofMat);
        roof.position.y = 2.75;
        roof.rotation.y = Math.PI / 4;
        group.add(roof);
        
        // 门
        const doorGeom = new THREE.BoxGeometry(0.6, 1.2, 0.1);
        const doorMat = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
        const door = new THREE.Mesh(doorGeom, doorMat);
        door.position.set(0, 0.6, 1.5);
        group.add(door);
        
        // 窗户
        const windowGeom = new THREE.BoxGeometry(0.5, 0.5, 0.1);
        const windowMat = new THREE.MeshStandardMaterial({ color: 0x87ceeb });
        
        const win1 = new THREE.Mesh(windowGeom, windowMat);
        win1.position.set(-0.8, 1.3, 1.5);
        group.add(win1);
        
        const win2 = new THREE.Mesh(windowGeom, windowMat);
        win2.position.set(0.8, 1.3, 1.5);
        group.add(win2);
        
        return group;
    }
    
    /**
     * 🗼 创建塔模型
     */
    _createTower() {
        const group = new THREE.Group();
        
        // 塔身
        const bodyGeom = new THREE.CylinderGeometry(0.8, 1, 6, 8);
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0x808080 });
        const body = new THREE.Mesh(bodyGeom, bodyMat);
        body.position.y = 3;
        group.add(body);
        
        // 塔顶
        const topGeom = new THREE.ConeGeometry(1.2, 2, 8);
        const top = new THREE.Mesh(topGeom, bodyMat);
        top.position.y = 7;
        group.add(top);
        
        return group;
    }
    
    /**
     * 👆 选择对象
     */
    selectObject(id) {
        // 取消之前的选择
        if (this.selectedObject) {
            const prevMesh = this.scene.getObjectByName(this.selectedObject);
            if (prevMesh && prevMesh.material) {
                prevMesh.material.emissive = new THREE.Color(0x000000);
            }
        }
        
        this.selectedObject = id;
        
        // 高亮选中的对象
        const mesh = this.scene.getObjectByUserData('objectId', id);
        if (mesh) {
            if (mesh.isGroup) {
                mesh.traverse(child => {
                    if (child.material) {
                        child.material.emissive = new THREE.Color(0x333333);
                    }
                });
            } else if (mesh.material) {
                mesh.material.emissive = new THREE.Color(0x333333);
            }
            
            // 更新Gizmo位置
            this.gizmo.position.copy(mesh.position);
            this.gizmo.visible = true;
        }
        
        // 更新属性面板
        this._updatePropertyPanel();
        
        // 更新列表高亮
        this.ui.querySelectorAll('.object-item').forEach(item => {
            item.classList.toggle('selected', item.dataset.id === id);
        });
    }
    
    /**
     * 🗑️ 删除对象
     */
    deleteObject(id) {
        const index = this.levelData.objects.findIndex(obj => obj.id === id);
        if (index !== -1) {
            const obj = this.levelData.objects[index];
            
            // 从场景移除
            this.scene.remove(obj.mesh);
            
            // 清理资源
            if (obj.mesh.geometry) obj.mesh.geometry.dispose();
            if (obj.mesh.material) obj.mesh.material.dispose();
            
            // 从数据移除
            const deletedData = { ...obj };
            this.levelData.objects.splice(index, 1);
            
            // 记录历史
            this._saveHistory('delete', deletedData);
            
            // 清除选择
            if (this.selectedObject === id) {
                this.selectedObject = null;
                this.gizmo.visible = false;
                document.getElementById('object-properties').style.display = 'none';
                document.getElementById('no-selection').style.display = 'block';
            }
            
            // 更新UI
            this._updateObjectList();
            this._updateStatus();
            
            console.log(`🗑️ 删除对象: ${id}`);
        }
    }
    
    /**
     * 📤 导出关卡
     */
    exportLevel() {
        const data = {
            version: '1.0',
            name: this.levelData.name,
            exportedAt: new Date().toISOString(),
            objects: this.levelData.objects.map(obj => ({
                type: obj.type,
                position: obj.position,
                rotation: obj.rotation,
                scale: obj.scale,
                properties: obj.properties
            }))
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${this.levelData.name.replace(/\s+/g, '_')}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        console.log(`💾 关卡已导出: ${this.levelData.name}`);
    }
    
    /**
     * 📥 导入关卡
     */
    importLevel() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    try {
                        const data = JSON.parse(event.target.result);
                        this.loadLevel(data);
                    } catch (err) {
                        console.error('❌ 导入失败:', err);
                        alert('导入失败，请检查文件格式');
                    }
                };
                reader.readAsText(file);
            }
        };
        
        input.click();
    }
    
    /**
     * 📂 加载关卡
     */
    loadLevel(data) {
        // 清空当前关卡
        this.clearLevel(false);
        
        // 设置名称
        this.levelData.name = data.name || '导入关卡';
        document.getElementById('level-name').value = this.levelData.name;
        
        // 创建对象
        if (data.objects) {
            data.objects.forEach(obj => {
                this.createObject(obj.type, obj.position, obj.properties);
            });
        }
        
        console.log(`📂 关卡已加载: ${this.levelData.name}`);
    }
    
    /**
     * 🧹 清空关卡
     */
    clearLevel(recordHistory = true) {
        const clearedObjects = [...this.levelData.objects];
        
        this.levelData.objects.forEach(obj => {
            this.scene.remove(obj.mesh);
            if (obj.mesh.geometry) obj.mesh.geometry.dispose();
            if (obj.mesh.material) obj.mesh.material.dispose();
        });
        
        this.levelData.objects = [];
        this.selectedObject = null;
        this.gizmo.visible = false;
        
        if (recordHistory) {
            this._saveHistory('clear', { objects: clearedObjects });
        }
        
        this._updateObjectList();
        this._updateStatus();
        console.log('🧹 关卡已清空');
    }
    
    /**
     * ▶️ 测试关卡
     */
    testLevel() {
        // 保存当前关卡
        const testLevel = JSON.stringify(this.levelData);
        localStorage.setItem('test_level', testLevel);
        
        // 打开测试窗口
        window.open('test-level.html', '_blank');
        console.log('▶️ 测试模式已启动');
    }
    
    /**
     * ↩️ 撤销
     */
    undo() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            const action = this.history[this.historyIndex];
            this._replayAction(action, false);
        }
    }
    
    /**
     * ↪️ 重做
     */
    redo() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            const action = this.history[this.historyIndex];
            this._replayAction(action, true);
        }
    }
    
    /**
     * 💾 保存历史
     */
    _saveHistory(action, data) {
        this.history = this.history.slice(0, this.historyIndex + 1);
        this.history.push({ action, data });
        this.historyIndex++;
        
        // 限制历史长度
        if (this.history.length > 50) {
            this.history.shift();
            this.historyIndex--;
        }
    }
    
    /**
     * 🔄 重放动作
     */
    _replayAction(action, isRedo) {
        switch (action.action) {
            case 'create':
                if (!isRedo) {
                    this.deleteObject(action.data.id);
                } else {
                    this.createObject(action.data.type, action.data.position, action.data.properties);
                }
                break;
            case 'delete':
                if (isRedo) {
                    this.deleteObject(action.data.id);
                } else {
                    this.createObject(action.data.type, action.data.position, action.data.properties);
                }
                break;
        }
    }
    
    /**
     * 🖱️ 鼠标按下
     */
    _onMouseDown(event) {
        if (event.button !== 0) return;
        
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        
        this.raycaster.setFromCamera(this.mouse, this.camera);
        
        // 获取所有对象mesh
        const meshes = this.levelData.objects.map(obj => {
            if (obj.mesh.isGroup) {
                return obj.mesh.children;
            }
            return obj.mesh;
        }).flat();
        
        const intersects = this.raycaster.intersectObjects(meshes, true);
        
        if (intersects.length > 0) {
            let target = intersects[0].object;
            
            // 找到父级对象
            while (target.parent && !target.userData.objectId) {
                target = target.parent;
            }
            
            if (target.userData.objectId) {
                if (this.mode === 'delete') {
                    this.deleteObject(target.userData.objectId);
                } else {
                    this.selectObject(target.userData.objectId);
                }
            }
        } else {
            // 点击空白处取消选择
            if (this.mode === 'select') {
                this.selectedObject = null;
                this.gizmo.visible = false;
                document.getElementById('object-properties').style.display = 'none';
                document.getElementById('no-selection').style.display = 'block';
            }
        }
    }
    
    /**
     * 🖱️ 鼠标移动
     */
    _onMouseMove(event) {
        if (!this.selectedObject || this.mode === 'select') return;
        
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        
        this.raycaster.setFromCamera(this.mouse, this.camera);
        
        const intersectPoint = new THREE.Vector3();
        this.raycaster.ray.intersectPlane(this.plane, intersectPoint);
        
        if (intersectPoint) {
            const obj = this.levelData.objects.find(o => o.id === this.selectedObject);
            if (obj) {
                // 对齐网格
                const x = Math.round(intersectPoint.x / this.gridSize) * this.gridSize;
                const z = Math.round(intersectPoint.z / this.gridSize) * this.gridSize;
                
                obj.mesh.position.set(x, obj.position.y, z);
                obj.position.x = x;
                obj.position.z = z;
                
                // 移动Gizmo
                this.gizmo.position.set(x, obj.position.y, z);
                
                // 更新属性面板
                this._updatePropertyPanelValues();
            }
        }
    }
    
    /**
     * 🖱️ 鼠标释放
     */
    _onMouseUp(event) {
        // 可以在这里保存移动历史
    }
    
    /**
     * ⌨️ 键盘按下
     */
    _onKeyDown(event) {
        switch (event.key.toLowerCase()) {
            case 'v':
                this.setMode('select');
                this.ui.querySelector('[data-tool="select"]').click();
                break;
            case 'm':
                this.setMode('move');
                this.ui.querySelector('[data-tool="move"]').click();
                break;
            case 'r':
                this.setMode('rotate');
                this.ui.querySelector('[data-tool="rotate"]').click();
                break;
            case 's':
                this.setMode('scale');
                this.ui.querySelector('[data-tool="scale"]').click();
                break;
            case 'delete':
            case 'backspace':
                if (this.selectedObject) {
                    this.deleteObject(this.selectedObject);
                }
                break;
            case 'z':
                if (event.ctrlKey || event.metaKey) {
                    event.preventDefault();
                    this.undo();
                }
                break;
            case 'y':
                if (event.ctrlKey || event.metaKey) {
                    event.preventDefault();
                    this.redo();
                }
                break;
        }
    }
    
    /**
     * 📝 更新属性面板
     */
    _updatePropertyPanel() {
        if (!this.selectedObject) {
            document.getElementById('object-properties').style.display = 'none';
            document.getElementById('no-selection').style.display = 'block';
            return;
        }
        
        const obj = this.levelData.objects.find(o => o.id === this.selectedObject);
        if (!obj) return;
        
        document.getElementById('object-properties').style.display = 'block';
        document.getElementById('no-selection').style.display = 'none';
        
        document.getElementById('prop-x').value = obj.position.x;
        document.getElementById('prop-y').value = obj.position.y;
        document.getElementById('prop-z').value = obj.position.z;
        document.getElementById('prop-ry').value = obj.rotation.y;
        document.getElementById('prop-scale').value = obj.scale.x;
        
        // 颜色
        let color = '#ffffff';
        if (obj.mesh.material && obj.mesh.material.color) {
            const hex = obj.mesh.material.color.getHex();
            color = '#' + hex.toString(16).padStart(6, '0');
        }
        document.getElementById('prop-color').value = color;
    }
    
    /**
     * 📝 更新属性面板数值
     */
    _updatePropertyPanelValues() {
        if (!this.selectedObject) return;
        
        const obj = this.levelData.objects.find(o => o.id === this.selectedObject);
        if (!obj) return;
        
        document.getElementById('prop-x').value = obj.position.x.toFixed(2);
        document.getElementById('prop-y').value = obj.position.y.toFixed(2);
        document.getElementById('prop-z').value = obj.position.z.toFixed(2);
    }
    
    /**
     * 📍 更新选中对象位置
     */
    _updateSelectedPosition() {
        if (!this.selectedObject) return;
        
        const obj = this.levelData.objects.find(o => o.id === this.selectedObject);
        if (!obj) return;
        
        obj.position.x = parseFloat(document.getElementById('prop-x').value) || 0;
        obj.position.y = parseFloat(document.getElementById('prop-y').value) || 0;
        obj.position.z = parseFloat(document.getElementById('prop-z').value) || 0;
        
        obj.mesh.position.set(obj.position.x, obj.position.y, obj.position.z);
        this.gizmo.position.copy(obj.mesh.position);
    }
    
    /**
     * 🔄 更新选中对象旋转
     */
    _updateSelectedRotation() {
        if (!this.selectedObject) return;
        
        const obj = this.levelData.objects.find(o => o.id === this.selectedObject);
        if (!obj) return;
        
        const ry = parseFloat(document.getElementById('prop-ry').value) || 0;
        const radians = ry * (Math.PI / 180);
        
        obj.rotation.y = radians;
        obj.mesh.rotation.y = radians;
    }
    
    /**
     * 📐 更新选中对象缩放
     */
    _updateSelectedScale() {
        if (!this.selectedObject) return;
        
        const obj = this.levelData.objects.find(o => o.id === this.selectedObject);
        if (!obj) return;
        
        const scale = parseFloat(document.getElementById('prop-scale').value) || 1;
        
        obj.scale.x = scale;
        obj.scale.y = scale;
        obj.scale.z = scale;
        
        obj.mesh.scale.set(scale, scale, scale);
    }
    
    /**
     * 🎨 更新选中对象颜色
     */
    _updateSelectedColor() {
        if (!this.selectedObject) return;
        
        const obj = this.levelData.objects.find(o => o.id === this.selectedObject);
        if (!obj) return;
        
        const color = new THREE.Color(document.getElementById('prop-color').value);
        
        if (obj.mesh.isGroup) {
            obj.mesh.traverse(child => {
                if (child.material) {
                    child.material.color = color;
                }
            });
        } else if (obj.mesh.material) {
            obj.mesh.material.color = color;
        }
    }
    
    /**
     * 📋 更新对象列表
     */
    _updateObjectList() {
        const list = document.getElementById('object-list');
        
        if (this.levelData.objects.length === 0) {
            list.innerHTML = '<p style="color: #666; font-size: 0.8rem; text-align: center;">暂无对象</p>';
            return;
        }
        
        list.innerHTML = this.levelData.objects.map(obj => `
            <div class="object-item ${obj.id === this.selectedObject ? 'selected' : ''}" data-id="${obj.id}">
                <span>${this._getObjectIcon(obj.type)} ${obj.type}</span>
                <button class="delete-btn" onclick="levelEditor.deleteObject('${obj.id}')">×</button>
            </div>
        `).join('');
        
        // 添加点击事件
        list.querySelectorAll('.object-item:not(.delete-btn)').forEach(item => {
            item.addEventListener('click', (e) => {
                if (!e.target.classList.contains('delete-btn')) {
                    this.selectObject(item.dataset.id);
                }
            });
        });
    }
    
    /**
     * 🎯 获取对象图标
     */
    _getObjectIcon(type) {
        const icons = {
            box: '📦',
            sphere: '⚽',
            cylinder: '🛢️',
            platform: '📐',
            tree: '🌲',
            rock: '🪨',
            spawn: '⭐',
            'enemy-spawn': '👹',
            coin: '🪙',
            goal: '🏁',
            house: '🏠',
            tower: '🗼',
            bridge: '🌉',
            gate: '🚪',
            water: '💧',
            wall: '🧱'
        };
        return icons[type] || '📦';
    }
    
    /**
     * 📊 更新状态栏
     */
    _updateStatus() {
        document.getElementById('object-count').textContent = 
            `${this.levelData.objects.length} 个对象`;
    }
}

// 扩展THREE.Scene
THREE.Scene.prototype.getObjectByUserData = function(key, value) {
    let result = null;
    this.traverse(object => {
        if (object.userData[key] === value && !result) {
            result = object;
        }
    });
    return result;
};

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LevelEditor };
}
