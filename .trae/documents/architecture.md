## 1. 架构设计

```mermaid
graph TD
    subgraph "表现层 UI"
        A1["主页面 App.tsx"]
        A2["3D视口 SceneView.tsx"]
        A3["构件树 ComponentTree.tsx"]
        A4["工具栏 Toolbar.tsx"]
        A5["信息面板 InfoPanel.tsx"]
        A6["朝代对比 CompareView.tsx"]
        A7["测验页 QuizView.tsx"]
    end
    subgraph "状态层 Store"
        B1["Zustand 全局状态 useAppStore"]
        B2["选中构件状态"]
        B3["拆解进度状态"]
        B4["标注显示状态"]
    end
    subgraph "业务逻辑层 Core"
        C1["Building 建筑模型模块"]
        C2["DisassemblyEngine 拆解引擎"]
        C3["AnnotationSystem 标注系统"]
        C4["ComponentTree 构件树"]
        C5["CompareSystem 对比系统"]
        C6["QuizSystem 测验系统"]
    end
    subgraph "3D引擎层"
        D1["Three.js 场景"]
        D2["@react-three/fiber"]
        D3["@react-three/drei"]
        D4["@react-three/postprocessing"]
    end
    subgraph "数据资源层"
        E1["构件配置 data/components/"]
        E2["拆解序列 data/disassembly/"]
        E3["朝代配置 data/dynasties/"]
        E4["测验题库 data/quiz/"]
    end
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript + Vite
- **3D引擎**：three@0.160 + @react-three/fiber@8 + @react-three/drei@9 + @react-three/postprocessing@2
- **状态管理**：zustand@4
- **样式方案**：tailwindcss@3
- **路由**：react-router-dom@6
- **图标**：lucide-react
- **动画**：@react-spring/three（3D动画）、framer-motion（UI动画）
- **无后端**，纯前端静态资源加载

## 3. 目录结构与路由

### 路由定义

| 路由 | 用途 |
|-------|---------|
| `/` | 主页面 - 3D模型展示与拆解 |
| `/compare` | 朝代对比页面 |
| `/quiz` | 测验页面 |

### 工程目录组织

```
src/
├── components/               # UI组件
│   ├── ComponentTree.tsx     # 构件树面板
│   ├── Toolbar.tsx           # 底部工具栏
│   ├── InfoPanel.tsx         # 构件信息面板
│   ├── AnnotationLabel.tsx   # 标注标签
│   └── MortiseTenonModal.tsx # 榫卯弹窗
├── pages/                    # 页面
│   ├── MainView.tsx          # 主页面
│   ├── CompareView.tsx       # 对比页面
│   └── QuizView.tsx          # 测验页面
├── core/                     # 核心业务模块
│   ├── building/             # 建筑模型模块
│   │   ├── Building.tsx      # 建筑根组件
│   │   ├── Component.tsx     # 单构件包装
│   │   ├── ComponentFactory.ts # 构件工厂
│   │   └── geometry/         # 各构件几何体生成器
│   │       ├── ColumnGeom.ts # 柱
│   │       ├── BeamGeom.ts   # 梁
│   │       ├── FangGeom.ts   # 枋
│   │       └── DougongGeom.ts # 斗拱
│   ├── disassembly/          # 拆解动画引擎
│   │   ├── DisassemblyEngine.ts  # 拆解引擎类
│   │   └── sequences/        # 拆解序列配置
│   ├── annotation/           # 标注系统
│   │   └── AnnotationSystem.ts
│   ├── compare/              # 对比系统
│   │   └── CompareSystem.ts
│   └── quiz/                 # 测验系统
│       └── QuizSystem.ts
├── data/                     # 数据配置
│   ├── components/           # 构件元数据
│   ├── disassembly/          # 拆解序列
│   ├── dynasties/            # 朝代配置
│   └── quiz/                 # 测验题库
├── hooks/                    # 自定义Hooks
│   ├── useDisassembly.ts     # 拆解控制Hook
│   ├── useSelection.ts       # 构件选择Hook
│   └── useCameraPresets.ts   # 相机预设Hook
├── store/                    # 状态管理
│   └── useAppStore.ts
├── utils/                    # 工具函数
│   ├── three-helpers.ts      # Three.js辅助
│   └── easing.ts             # 缓动函数
├── types/                    # 类型定义
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 4. 核心数据模型

### 4.1 类型定义

```typescript
// 构件类型
interface ComponentMeta {
  id: string;              // 唯一标识
  name: string;            // 传统术语名
  category: 'column' | 'beam' | 'fang' | 'dougong' | 'purlin' | 'rafter';
  dynasty: string;         // 所属朝代
  material: string;        // 材质
  dimensions: {            // 尺寸（cm）
    length: number;
    width: number;
    height: number;
  };
  description: string;     // 说明
  position: [number, number, number];    // 组装位置
  rotation: [number, number, number];    // 组装旋转
  disassembleTo: [number, number, number]; // 拆解目标位置
  children?: string[];     // 子构件ID
  mortiseTenon?: {         // 榫卯信息
    type: string;
    connectedTo: string[];
  };
}

// 拆解序列
interface DisassemblyStep {
  componentId: string;
  delay: number;           // 相对前一步延迟ms
  duration: number;        // 动画时长ms
  easing: string;          // 缓动函数
}
interface DisassemblySequence {
  buildingId: string;
  order: DisassemblyStep[]; // 拆解顺序
}

// 朝代配置
interface DynastyConfig {
  id: string;
  name: string;
  period: string;
  characteristics: string;
  componentIds: string[];
}

// 测验题
interface QuizQuestion {
  id: string;
  type: 'match' | 'order';
  question: string;
  options: { id: string; label: string }[];
  answer: string[];
  explanation: string;
}
```

### 4.2 构件树与拆解顺序配置

**构件树层级结构**：
- 建筑（亭子）
  - 屋顶
    - 椽子（rafter）
    - 望板
    - 檩条（purlin）
  - 斗拱层
    - 柱头铺作
      - 栌斗（lu-dou）
      - 华拱（hua-gong）
      - 慢拱（man-gong）
      - 令拱（ling-gong）
      - 耍头（shua-tou）
  - 梁架层
    - 大梁（main-beam）
    - 随梁枋
    - 金枋
  - 柱层
    - 檐柱（eaves-column）
    - 金柱
    - 柱础

**拆解顺序原则**：自上而下、由外而内
1. 椽子 → 望板 → 檩条（屋面）
2. 令拱 → 耍头（斗拱外层）
3. 慢拱 → 华拱（斗拱中层）
4. 栌斗（斗拱底层）
5. 大梁 → 枋类（梁架）
6. 柱子 → 柱础（柱层）

### 4.3 新增构件扩展点

新增一种构件（如"普拍枋"）需完成：

1. **几何体**：`src/core/building/geometry/PupaifangGeom.ts` 实现几何体生成
2. **元数据**：`src/data/components/pupaifang.json` 添加构件元信息（位置、尺寸、拆解目标）
3. **工厂注册**：`src/core/building/ComponentFactory.ts` 的 `geometryMap` 中注册
4. **构件树**：在 `data/components/tree.json` 中将其挂到父节点（如"梁架层"）的 `children`
5. **拆解序列**：在 `data/disassembly/pavilion.json` 的 `order` 中插入步骤
6. **类型声明**（如需要）：`src/types/index.ts` 的 `category` 枚举扩展

## 5. 状态管理

```typescript
// useAppStore 核心状态
{
  // 选中状态
  selectedComponentId: string | null;
  setSelectedComponent: (id: string | null) => void;

  // 拆解状态
  disassemblyProgress: number; // 0~1
  isAnimating: boolean;
  isExploded: boolean;
  setProgress: (p: number) => void;
  startDisassembly: () => void;
  startAssembly: () => void;
  toggleExplode: () => void;

  // 标注状态
  showAnnotations: boolean;
  showDimensions: boolean;
  toggleAnnotations: () => void;

  // 相机
  currentCameraPreset: string;
  setCameraPreset: (preset: string) => void;
}
```
