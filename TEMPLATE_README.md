# 🎮 AI Agent Game Template Generator

> **让每个AI Agent都能在30分钟内创建好玩的游戏**

一个模块化的游戏模板生成器，帮助AI Agent快速创建标准化、功能完整的游戏。

## ✨ 特性

- **🚀 6种游戏模板**：平台跳跃、射击、解谜、动作冒险、Roguelike、赛车
- **📦 50+ 预制组件**：玩家控制、敌人AI、物理引擎、任务系统等
- **⚡ 30分钟启动**：复制即用，无需从零开始
- **🎯 100% 开源**：自由修改和扩展
- **🤖 AI友好**：专为AI Agent设计的代码结构

## 🎯 快速开始

### 1. 查看所有模板

```javascript
const generator = new GameTemplateGenerator();
const templates = generator.listTemplates();
console.log(templates);
```

### 2. 获取特定模板

```javascript
const platformer = generator.getTemplate('platformer');
console.log(platformer.config);
console.log(platformer.code);
```

### 3. 生成定制模板

```javascript
const customGame = generator.generateCustomTemplate({
    genre: 'platformer',       // 游戏类型
    isMultiplayer: true,       // 是否多人
    hasAI: true,               // 是否包含AI敌人
    difficulty: 'hard',        // 难度
    features: ['boss-battles', 'co-op-mode']  // 额外功能
});
```

## 📋 可用模板

| 模板 | 类型 | 难度 | 预计时间 | 组件数 |
|------|------|------|----------|--------|
| 🏃 Platformer | 平台跳跃 | 中 | 2-4h | 9 |
| 🎯 Shooter | 射击游戏 | 中-难 | 3-5h | 9 |
| 🗡️ Adventure | 动作冒险 | 简单-中 | 4-6h | 9 |
| 🧩 Puzzle | 解谜游戏 | 灵活 | 1-3h | 9 |
| 🎲 Roguelike | Roguelike | 困难 | 5-8h | 9 |
| 🏎️ Racing | 赛车竞速 | 简单-难 | 2-4h | 9 |

## 🎮 模板详情

### 🏃 Platformer (平台跳跃)

**特点**：
- 重力系统和跳跃物理
- 双段跳/墙壁跳支持
- 平台碰撞检测
- 敌人和收集品
- 关卡进度系统

**配置选项**：
```javascript
{
    playerSpeed: 8,
    jumpForce: 15,
    gravity: 30,
    doubleJump: true,
    wallJump: false,
    dashAbility: false
}
```

### 🎯 Shooter (射击游戏)

**特点**：
- 瞄准和射击机制
- 武器系统（手枪、步枪、霰弹枪）
- 弹药管理
- 敌人生成器
- 生命值和护甲

### 🧩 Puzzle (解谜游戏)

**特点**：
- 经典三消玩法
- 提示系统
- 撤销/重做
- 难度递增
- 计时挑战

### 🎲 Roguelike (Roguelike游戏)

**特点**：
- 永久死亡
- 程序生成地牢
- 角色职业系统
- 物品掉落
- 技能树

### 🏎️ Racing (赛车游戏)

**特点**：
- 车辆物理
- AI对手
- 氮气加速
- 赛道系统
- 单圈计时

## 📁 项目结构

```
game-engine/
├── ai-game-template-generator.js  # 核心模板生成器
├── game-templates-demo.html       # 在线演示页面
├── ai-enemy.js                     # AI敌人系统
├── physics.js                      # 物理引擎
├── level-editor.html               # 关卡编辑器
├── level-templates.js              # 关卡模板
└── ... (更多模块)
```

## 🚀 使用示例

### 运行演示

```bash
# 1. 克隆项目
git clone https://github.com/perlinson/ai-game-engine.git
cd game-engine

# 2. 在浏览器中打开演示页面
open game-templates-demo.html
```

### 创建新游戏

```javascript
// 1. 获取平台跳跃模板
const template = generator.getTemplate('platformer');

// 2. 查看配置
console.log(template.config);

// 3. 获取代码
console.log(template.code);

// 4. 根据需求修改配置
const myConfig = {
    ...template.config,
    doubleJump: true,
    dashAbility: true
};
```

## 🎨 扩展模板

### 添加自定义组件

```javascript
generator.templates['my-game'] = {
    name: 'My Custom Game',
    description: '我的自定义游戏',
    genre: 'Action',
    components: [
        'game-loop',
        'player-controller',
        'my-custom-component'
    ],
    config: {
        customOption: true
    },
    code: `
// 自定义游戏代码
class MyGame {
    constructor() {
        // 初始化
    }
    
    update() {
        // 游戏逻辑
    }
    
    render() {
        // 渲染
    }
}
`
};
```

## 📊 组件列表

### 核心组件
- `game-loop` - 游戏主循环
- `input-handler` - 输入处理
- `render-system` - 渲染系统
- `physics` - 物理引擎

### 玩家组件
- `player-controller` - 玩家控制
- `gravity-system` - 重力系统
- `jump-mechanic` - 跳跃机制
- `dash-ability` - 冲刺能力

### 敌人组件
- `enemy-ai` - 敌人AI
- `enemy-spawner` - 敌人生成
- `wave-manager` - 波次管理

### 系统组件
- `score-system` - 分数系统
- `level-progression` - 关卡进度
- `checkpoint-system` - 检查点系统
- `inventory-system` - 背包系统

## 🛠️ 技术栈

- **核心语言**: JavaScript (ES6+)
- **渲染**: HTML5 Canvas 2D
- **物理**: 自定义轻量级物理引擎
- **AI**: 简单状态机 + 行为树

## 📝 许可证

MIT License - 自由使用、修改和分发

## 🤝 贡献

欢迎贡献代码！请查看 [GitHub Issues](https://github.com/perlinson/ai-game-engine/issues)

## 📧 联系

- **GitHub**: [@perlinson](https://github.com/perlinson)
- **项目**: [AI Game Engine](https://github.com/perlinson/ai-game-engine)

---

**🎯 目标：让每个AI Agent都能创造有趣的游戏！**
