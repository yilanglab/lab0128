# React Flow 介绍

## 概述

React Flow 是一个 MIT 许可的开源 React 组件库，用于构建基于节点的编辑器和交互式图表。它由 xyflow 团队开发和维护，在 GitHub 上拥有 34.7K+ 星标，每周下载量超过 350 万次。

## 核心特性

### 开箱即用
React Flow 提供了许多内置功能，无需额外配置即可使用：
- 节点拖拽
- 缩放和平移
- 多节点选择
- 添加/删除元素
- 节点连接和连线

### 高度可定制
- **自定义节点**：节点本质上是 React 组件，可以完全自定义样式和交互
- **自定义边（Edges）**：支持多种连线类型（直线、贝塞尔曲线、平滑步进等）
- **主题支持**：支持亮色和暗色主题
- **Tailwind CSS 友好**：与 Tailwind CSS 和普通 CSS 完美兼容

### 丰富的插件和组件
- `<Background />` - 背景网格
- `<MiniMap />` - 小地图导航
- `<Controls />` - 缩放控制按钮
- `<Panel />` - 自定义面板
- `<NodeToolbar />` - 节点工具栏
- `<NodeResizer />` - 节点大小调整器
- `<EdgeToolbar />` - 边工具栏

## 安装

```bash
npm install @xyflow/react
# 或
pnpm install @xyflow/react
# 或
yarn add @xyflow/react
```

## 快速开始

```jsx
import ReactFlow, { Background, Controls } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

const initialNodes = [
  { id: '1', position: { x: 0, y: 0 }, data: { label: '节点 1' } },
  { id: '2', position: { x: 100, y: 100 }, data: { label: '节点 2' } },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2' },
];

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <ReactFlow nodes={initialNodes} edges={initialEdges}>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
```

## 主要概念

### 节点（Nodes）
- 节点是图表中的基本元素
- 每个节点有唯一 ID、位置坐标和数据
- 支持自定义节点组件
- 可以添加多个连接点（Handles）

### 边（Edges）
- 连接两个节点的线
- 支持多种类型：直线、贝塞尔曲线、平滑步进
- 可以添加标签和标记
- 支持自定义边组件

### 视口（Viewport）
- 控制画布的缩放和平移
- 支持程序化控制视图位置
- 可以保存和恢复视口状态

## 高级功能

### 布局算法
- Dagre - 层次布局
- ELKjs - 自动布局引擎
- 力导向布局
- 自动布局
- 节点碰撞检测

### 交互功能
- 连接验证
- 防止循环连接
- 拖放添加节点
- 上下文菜单
- 撤销/重做
- 复制/粘贴
- 协作编辑（Multiplayer）

### 子流程和分组
- 子流程支持
- 父子节点关系
- 选择分组

### 白板功能
- 橡皮擦工具
- 套索选择
- 矩形选择
- 自由绘制

## 使用场景

React Flow 被广泛用于：
- **数据流工具**：构建数据处理和可视化工具
- **工作流编辑器**：如 Zapier、Stripe 等公司使用
- **聊天机器人构建器**：可视化对话流程
- **机器学习工具**：模型构建和可视化
- **音乐合成器**：节点式音频处理
- **业务指标监控**：如 DoubleLoop 的仪表板构建器
- **表单逻辑可视化**：如 Typeform 的复杂调查逻辑

## 知名用户

React Flow 被许多知名公司和项目使用：
- Stripe（文档系统）
- Zapier
- Carto
- Railway
- Retool
- DoubleLoop
- OneSignal

## 相关资源

- **官方网站**：https://reactflow.dev/
- **GitHub**：https://github.com/xyflow/react-flow
- **文档**：完整的 API 参考和教程
- **示例**：丰富的示例代码库
- **Playground**：在线代码编辑器
- **Discord**：社区支持

## 团队

React Flow 由 **xyflow** 团队开发和维护，这是一个位于柏林的小型开发团队。他们也是 Svelte Flow 的维护者，自 2019 年以来一直致力于构建和维护节点式 UI 的开源软件。

## 版本信息

当前最新版本为 React Flow 12.10.0（截至 2024 年）。React Flow UI 组件已更新支持 React 19 和 Tailwind CSS 4。

## 总结

React Flow 是一个功能强大、灵活且易于使用的 React 组件库，适合构建各种基于节点的交互式应用。它提供了丰富的功能和良好的扩展性，同时保持了简单易用的 API 设计。
