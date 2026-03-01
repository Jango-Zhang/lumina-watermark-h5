# CLAUDE.md

此文件为 Claude Code (claude.ai/code) 在此代码库中工作时提供指导。

## 项目概述

Lumina Watermark Mobile 是一个客户端 React 应用，用于为图片添加水印。使用 HTML5 Canvas 进行水印渲染，所有处理均在浏览器本地完成（无需服务器上传）。

## 开发命令

- `npm install` - 安装依赖
- `npm run dev` - 启动开发服务器（运行在 3000 端口，host 为 0.0.0.0）
- `npm run build` - 生产环境构建
- `npm run preview` - 预览生产构建

## 架构

应用采用简单的组件结构，在 `App.tsx` 中集中管理状态：

- **App.tsx** - 主容器，管理：
  - 图片上传状态 (`UploadedImage[]`)
  - 全局水印配置 (`WatermarkConfig`)
  - 当前选中的图片状态（用于多图处理）
  - UI 状态（删除确认弹窗）

- **components/WatermarkCanvas.tsx** - Canvas 渲染器：
  - 使用 `forwardRef` 和 imperative handle 供父组件控制
  - 以图片原始分辨率渲染水印（不降采样）
  - 支持单水印和重复平铺两种模式
  - 坐标变换：平移到中心+偏移位置，然后旋转

- **components/Controls.tsx** - 配置界面：
  - 双标签页布局：基础设置（文字、颜色、大小、透明度）和高级设置（旋转角度、密度、偏移量、模式切换）
  - 使用基于比例的配置值（0.0-1.0，相对于图片宽度）

- **types.ts** - 共享类型和默认值：
  - `WatermarkConfig` - 所有水印参数均为比例值（非绝对像素值）
  - `DEFAULT_CONFIG` - 针对移动端预览 4K 图片调优的默认值

## 关键设计模式

**比例配置**：所有尺寸/位置值均为相对于图片宽度的比例（例如 `fontSizeRatio: 0.05` = 图片宽度的 5%）。这样可使水印在不同分辨率图片上保持一致的缩放效果。

**命令式 Canvas 控制**：`WatermarkCanvas` 通过 `useImperativeHandle` 暴露 `download()` 方法，供父组件触发导出操作。

**多图工作流**：图片以 `UploadedImage` 对象存储，包含预加载的尺寸信息。应用维护 `selectedId` 状态以切换图片，同时共享全局水印配置。

**坐标系统**：渲染水印时的变换流程：
1. Canvas 原点在左上角 (0,0)
2. 平移到 `(width/2 + offsetX, height/2 + offsetY)` 实现中心定位
3. 围绕该点旋转
4. 重复模式下，以平移后的原点为中心绘制网格
