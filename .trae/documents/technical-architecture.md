## 1. 架构设计

```mermaid
graph TD
    A["React 应用层"] --> B["3D 场景层 (React Three Fiber)"]
    A --> C["UI 控制层"]
    B --> D["场景元素 (风车/田野/树木)"]
    B --> E["光照与环境"]
    B --> F["相机与控制"]
    C --> G["风速滑块"]
    C --> H["时间切换"]
    C --> I["操作提示"]
    J["状态管理 (Zustand)"] --> B
    J --> C
```

## 2. 技术描述

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **样式方案**：Tailwind CSS 3
- **3D 渲染**：
  - three (Three.js)
  - @react-three/fiber (React 渲染器)
  - @react-three/drei (辅助组件库)
  - @react-three/postprocessing (后处理效果)
- **状态管理**：zustand
- **动画库**：lerp 插值 + requestAnimationFrame

## 3. 目录结构

```
src/
├── components/
│   ├── Scene.tsx          # 3D 主场景
│   ├── Windmill.tsx       # 风车组件
│   ├── Field.tsx          # 田野地面
│   ├── Trees.tsx          # 树木组件
│   ├── Sky.tsx            # 天空环境
│   ├── Lights.tsx         # 光照系统
│   ├── ControlPanel.tsx   # 控制面板 UI
│   └── Controls.tsx       # 相机控制
├── store/
│   └── useSceneStore.ts   # 场景状态管理
├── types/
│   └── index.ts           # 类型定义
├── utils/
│   └── constants.ts       # 常量配置
├── App.tsx
├── main.tsx
└── index.css
```

## 4. 状态管理

### 场景状态 (useSceneStore)

```typescript
interface SceneState {
  windSpeed: number;          // 当前风速 0-100
  targetWindSpeed: number;    // 目标风速
  timeOfDay: 'morning' | 'noon' | 'dusk';  // 时间段
  setWindSpeed: (speed: number) => void;
  setTimeOfDay: (time: TimeOfDay) => void;
}
```

## 5. 核心实现方案

### 5.1 风车组件
- 基座：圆柱形塔楼，顶部为可旋转的机舱
- 叶片：4 片长条形叶片，交叉成十字
- 动画：叶片旋转速度由风速控制，使用 lerp 平滑过渡
- 低风速效果：添加正弦波动的速度扰动，模拟时断时续的风

### 5.2 田野与环境
- 地面：大面积平面，使用草地纹理或程序化绿色
- 田埂：低矮的长方体，错落分布
- 树木：简单的低多边形树木模型
- 天空：使用 drei 的 Sky 组件，配合时间变化调整颜色

### 5.3 光照系统
- 清晨：暖金色方向光，低角度，柔和环境光
- 正午：白色方向光，高角度，明亮环境光
- 黄昏：橙红色方向光，低角度，暖色调环境光
- 所有光照参数使用 lerp 平滑过渡

### 5.4 相机控制
- 使用 drei 的 OrbitControls
- 支持拖拽旋转、滚轮缩放、右键平移
- 限制最小距离（贴近地面）和最大距离（俯瞰全景）
- 限制极角范围，防止相机穿入地下

### 5.5 后处理
- Bloom 泛光效果（黄昏时增强）
- 色调映射
- 可选的雾效，增强深度感
