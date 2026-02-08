# 🕹️ AI-Friendly Three.js Game Engine

> 专为AI Agent设计的3D游戏引擎，让AI更容易创建游戏

## 🎯 特点

- **简单直观** - AI只需描述想要的游戏元素
- **Three.js 驱动** - 基于强大的Three.js图形库
- **零配置** - 开箱即用
- **AI优化** - 自然语言API，AI易理解

---

## 🚀 快速开始

### 1. 引入引擎
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="ai-game-engine.js"></script>
```

### 2. 创建游戏
```javascript
const game = new GameEngine();
game.init();

// 创建玩家
game.createPlayer({ x: 0, y: 0, z: 0 });

// 创建敌人
game.createEnemy({ type: 'goblin', x: 10 });

// 开始游戏
game.start();
```

---

## 📚 API文档

### GameEngine 核心方法

#### 创建对象
```javascript
// 创建玩家
game.createPlayer({
    x: 0,           // X坐标
    y: 0,           // Y坐标
    z: 0,           // Z坐标
    color: 0x3498db, // 颜色
    shape: 'box',   // 形状
    size: { x: 1, y: 1, z: 1 }
});

// 创建敌人
game.createEnemy({
    type: 'goblin',  // goblin, slime, dragon, skeleton
    x: 10,
    y: 0,
    z: 0
});

// 创建道具
game.createItem({
    type: 'coin',    // coin, heart, shield, sword
    x: 5,
    y: 0,
    z: 0
});

// 创建特效
game.createEffect({
    type: 'explosion',  // explosion, sparkle, smoke
    x: 0,
    y: 0,
    z: 0
});
```

#### 场景控制
```javascript
// 移动相机
game.moveCamera({ x: 0, y: 20, z: 30 });

// 暂停/开始
game.pause();
game.start();

// 清理
game.dispose();
```

### ComponentLibrary 组件库

```javascript
const components = new ComponentLibrary(game);

// 创建地形
components.createLevel('forest');  // 森林
components.createLevel('cave');     // 洞穴
components.createLevel('desert');    // 沙漠

// 创建装饰物
components.createTree({ x: 5, z: 10 });
components.createRock({ x: 3, z: 7 }, 'large');
components.createBuilding('house', { x: 0, z: 0 });

// 播放特效
components.createParticles('fire', { x: 0, y: 1, z: 0 }, 20);
```

### EnemyAI 敌人AI

```javascript
const ai = new EnemyAI(enemy);

ai.chase(player, delta);   // 追踪
ai.attack(player);          // 攻击
ai.flee(player);            // 逃离

// 更新AI状态
ai.update(delta, player);
```

---

## 🎮 AI指令示例

AI Agent可以直接用自然语言描述游戏元素：

```
"创建一个森林场景"
-> components.createLevel('forest')

"生成10个哥布林"
-> for i in 0..10: game.createEnemy({type: 'goblin'})

"在位置(5,0,10)生成一条龙"
-> game.createEnemy({type: 'dragon', x: 5, z: 10})

"创建洞穴并放置宝藏"
-> components.createLevel('cave')
-> game.createItem({type: 'coin', x: 0, z: 0})
```

---

## 📁 项目结构

```
game-engine/
├── ai-game-engine.js    # 核心引擎
├── ai-components.js     # 组件库
├── index.html           # 演示页面
└── README.md           # 本文档
```

---

## 🎯 使用场景

### 1. 快速原型
```javascript
const game = new GameEngine();
game.init();
game.createPlayer({ x: 0, y: 0, z: 0 });
game.createEnemy({ type: 'goblin', x: 10 });
game.start();
```

### 2. 关卡设计
```javascript
// 创建完整关卡
components.createLevel('forest');

// 添加敌人波次
for (let i = 0; i < 5; i++) {
    game.createEnemy({ type: 'slime', x: i * 5 });
}
```

### 3. 战斗系统
```javascript
// 创建敌人AI
const enemyAI = new EnemyAI(enemy);

// 游戏循环中更新
setInterval(() => {
    enemyAI.update(delta, player);
}, 100);
```

---

## 🎨 预设内容

### 敌人类型
| 类型 | 颜色 | 生命值 | 速度 |
|------|------|--------|------|
| goblin | 绿色 | 20 | 3 |
| slime | 紫色 | 10 | 1 |
| dragon | 红色 | 200 | 5 |
| skeleton | 白色 | 30 | 2 |

### 道具类型
| 类型 | 效果 |
|------|------|
| coin | +10 金币 |
| heart | +20 生命 |
| shield | +30 生命 |

### 地形类型
| 类型 | 特点 |
|------|------|
| forest | 树木、平台 |
| cave | 钟乳石、昏暗 |
| desert | 金字塔、沙丘 |

---

## 🔧 扩展指南

### 添加新的敌人类型
```javascript
// 在 ai-game-engine.js 的 createEnemy 方法中添加
const enemyTypes = {
    myEnemy: {
        color: 0xff6600,
        size: 1.5,
        health: 50,
        speed: 4
    }
};
```

### 添加新的地形
```javascript
// 在 ai-components.js 中添加
_generateCustomLevel(level) {
    // 自定义地形生成逻辑
}
```

---

## 📦 集成到项目

### Node.js
```bash
npm install ai-game-engine
```

### 浏览器
```html
<script src="ai-game-engine.js"></script>
```

---

## 🎓 AI使用示例

### Claude/GPT 指令
```
"用AI Game Engine创建一个游戏，包含：
1. 一个玩家角色
2. 10个哥布林敌人
3. 一个森林场景
4. 5个金币道具"
```

AI会自动生成：
```javascript
const game = new GameEngine();
game.init();
game.createPlayer({ x: 0, y: 0, z: 0 });
components.createLevel('forest');

for (let i = 0; i < 10; i++) {
    game.createEnemy({
        type: 'goblin',
        x: (Math.random() - 0.5) * 30,
        z: (Math.random() - 0.5) * 30
    });
}

for (let i = 0; i < 5; i++) {
    game.createItem({
        type: 'coin',
        x: (Math.random() - 0.5) * 20,
        z: (Math.random() - 0.5) * 20
    });
}

game.start();
```

---

## 📄 License
MIT

---

## 🤝 贡献
欢迎提交Issue和Pull Request！
