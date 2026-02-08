# 🕹️ AI-Friendly Three.js Game Engine Pro

> 专为AI Agent设计的3D游戏引擎 - 含可视化关卡编辑器

## 🎯 特点

| 特性 | 说明 |
|------|------|
| 🧠 **AI友好** | 自然语言API，AI容易理解 |
| ⚛️ **物理引擎** | 重力、碰撞、跳跃 |
| 🎨 **关卡编辑器** | 可视化创建关卡 ⭐ |
| 📦 **丰富物体库** | 100+ 预设模型 |
| 💾 **存档系统** | JSON导入导出 |
| 🎮 **测试模式** | 一键测试关卡 |

---

## 🚀 快速开始

### 引入引擎
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="ai-game-engine.js"></script>
<script src="level-editor.js"></script>
```

### 创建游戏
```javascript
const game = new GameEngine();
game.init();
game.start();
```

---

## 📚 API文档

### GameEngine 核心方法
```javascript
// 创建玩家
game.createPlayer({ x: 0, y: 0, z: 0 });

// 创建敌人
game.createEnemy({ type: 'goblin', x: 10 });

// 创建道具
game.createItem({ type: 'coin', x: 5 });

// 启动
game.start();
```

### LevelEditor 关卡编辑器
```javascript
// 初始化编辑器
const editor = new LevelEditor(game);
editor.init();

// 创建物体
editor.createObject('box', { x: 0, y: 0, z: 0 });
editor.createObject('tree', { x: 5, y: 0, z: 0 });
editor.createObject('platform', { x: 0, y: 1, z: 5 });

// 导出关卡
editor.exportLevel();

// 导入关卡
editor.importLevel();

// 测试
editor.testLevel();
```

---

## 🎨 关卡编辑器

### 访问地址
- **编辑器**: https://perlinson.github.io/ai-game-engine/level-editor.html
- **测试模式**: https://perlinson.github.io/ai-game-engine/test-level.html

### 功能特性

#### 1️⃣ 对象面板
| 类别 | 物体 |
|------|------|
| 📦 基础 | 方块、球体、圆柱、平台 |
| 🌿 环境 | 树、岩石、水面、墙壁 |
| 🎮 游戏 | 出生点、敌人生成、金币、终点 |
| 🏗️ 建筑 | 房子、塔、桥、门 |

#### 2️⃣ 变换工具
| 快捷键 | 功能 |
|--------|------|
| V | 选择模式 |
| M | 移动模式 |
| R | 旋转模式 |
| S | 缩放模式 |
| Del | 删除对象 |
| Ctrl+Z | 撤销 |
| Ctrl+Y | 重做 |

#### 3️⃣ 导出/导入
```javascript
// 导出为JSON
editor.exportLevel();

// 导入JSON
editor.importLevel();
```

JSON格式：
```json
{
  "name": "我的关卡",
  "objects": [
    {
      "type": "platform",
      "position": { "x": 0, "y": 0, "z": 0 },
      "properties": {
        "width": 10,
        "depth": 10,
        "color": "0x3d5a3d"
      }
    }
  ]
}
```

---

## 📁 项目结构

```
game-engine/
├── ai-game-engine.js      # 核心引擎 (500+ 行)
├── ai-components.js       # 组件库 (400+ 行)
├── physics.js            # 物理系统 (1000+ 行)
├── level-editor.js       # 关卡编辑器 (1400+ 行) ⭐
├── index.html            # 标准演示
├── index-pro.html        # 专业演示
├── level-editor.html     # 关卡编辑器 ⭐
├── test-level.html      # 测试模式
└── README.md            # 文档
```

---

## 🎮 在线演示

| 版本 | 链接 | 功能 |
|------|------|------|
| 标准版 | https://perlinson.github.io/ai-game-engine/ | 基础功能 |
| 专业版 | https://perlinson.github.io/ai-game-engine/index-pro.html | 物理+特效 |
| **编辑器** ⭐ | https://perlinson.github.io/ai-game-engine/level-editor.html | 可视化编辑 |

---

## 💾 存档系统

### 保存关卡
```javascript
// 方式1: 点击保存按钮
editor.exportLevel();

// 方式2: 编程保存
const levelData = {
    name: '关卡名',
    objects: [...]
};
localStorage.setItem('myLevel', JSON.stringify(levelData));
```

### 加载关卡
```javascript
editor.importLevel();
```

---

## 🤖 AI集成示例

### 自然语言创建关卡
```
"创建一个森林关卡，有出生点、10个金币、终点平台"
```

AI会自动生成：
```javascript
editor.createObject('platform', { x: 0, y: -0.5, z: 0 }, {
    width: 20, height: 1, depth: 20, color: 0x3d5a3d
});

editor.createObject('spawn', { x: -5, y: 0.3, z: -5 });
editor.createObject('goal', { x: 8, y: 1, z: 8 });

for (let i = 0; i < 10; i++) {
    editor.createObject('coin', {
        x: Math.random() * 15 - 7,
        y: 1 + Math.random() * 2,
        z: Math.random() * 15 - 7
    });
}
```

---

## 📊 代码统计

```
ai-game-engine.js      500+ 行   基础引擎
ai-components.js      400+ 行   组件库
physics.js          1000+ 行   物理系统
level-editor.js      1400+ 行   关卡编辑器 ⭐
────────────────────────────────────────
总计                  3300+ 行
```

---

## 🎯 使用场景

### 1. 关卡设计
```javascript
// 创建关卡
editor.createLevel('forest');

// 添加平台
editor.createObject('platform', { x: 0, y: 2, z: 0 }, {
    width: 5, height: 0.5, depth: 5
});

// 保存
editor.exportLevel();
```

### 2. 游戏测试
```javascript
// 在编辑器中点击"测试"按钮
// 或
editor.testLevel();
```

### 3. AI生成
```
AI指令: "创建一个boss战关卡"

生成:
- 大型竞技场平台
- Boss生成点
- 玩家出生点
- 多个小平台(躲避)
- 终点门
```

---

## 🔧 扩展指南

### 添加新物体
```javascript
// 在 level-editor.js 中添加
case 'myObject':
    geometry = new THREE.BoxGeometry(1, 2, 1);
    material = new THREE.MeshStandardMaterial({ 
        color: properties.color || 0xff6600 
    });
    mesh = new THREE.Mesh(geometry, material);
    objectType = 'myObject';
    break;
```

### 自定义物体面板
```javascript
// 添加到对象面板HTML
<div class="object-btn" data-type="myObject">
    <span class="icon">🎯</span>
    <span class="name">我的物体</span>
</div>
```

---

## 📦 集成

### CDN引用
```html
<script src="https://perlinson.github.io/ai-game-engine/ai-game-engine.js"></script>
<script src="https://perlinson.github.io/ai-game-engine/level-editor.js"></script>
```

### npm
```bash
npm install ai-game-engine
```

---

## 🤝 贡献
欢迎提交Issue和PR！

## 📄 License
MIT

---

**AI Game Engine** - 让游戏开发变得简单！ 🎮
