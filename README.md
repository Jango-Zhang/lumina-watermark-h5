<div align="center">

# Lumina Watermark

![Lumina Logo](https://img.shields.io/badge/Lumina-Watermark-blue)
![React](https://img.shields.io/badge/React-19.2.4-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)
![License](https://img.shields.io/badge/License-MIT-green)

一个纯前端、保护隐私的图片水印工具，支持批量处理和丰富的自定义选项

</div>

---

## 📷 预览

![Lumina Watermark Preview](./assets/preview.png)

## ✨ 特性

- 🔒 **隐私优先** - 所有处理在浏览器本地完成，图片不会上传到服务器
- 📦 **批量处理** - 支持一次上传多张图片，快速批量添加水印
- 🎨 **丰富配置** - 文字内容、颜色、大小、透明度、旋转角度等可自定义
- 🔄 **平铺模式** - 支持全图平铺水印，可调整密度和偏移
- 📱 **移动端友好** - 专为移动设备优化的界面设计
- ⚡ **极速导出** - 基于 HTML5 Canvas，渲染速度快，无损导出

## 🚀 快速开始

### 环境要求

- Node.js >= 18

### 安装

```bash
# 克隆项目
git clone https://github.com/your-username/lumina-watermark-h5.git
cd lumina-watermark-h5

# 安装依赖
npm install
```

### 运行

```bash
# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

### 构建

```bash
# 生产环境构建
npm run build

# 预览生产构建
npm run preview
```

## 📖 使用方法

1. **上传图片** - 点击上传区域或滑动条旁的 + 按钮添加图片（支持多选）
2. **调整水印** - 在底部控制面板中配置水印参数
3. **实时预览** - 所有预览实时更新，所见即所得
4. **导出图片** - 点击右上角「导出」按钮保存带水印的图片

## 🎨 水印选项

### 基础设置

| 选项 | 说明 |
|------|------|
| 水印文字 | 自定义水印内容 |
| 颜色 | 选择水印颜色 |
| 字号 | 调整文字大小（相对于图片宽度） |
| 透明度 | 设置水印透明度 |

### 高级设置

| 选项 | 说明 |
|------|------|
| 平铺模式 | 开启后水印将平铺覆盖全图 |
| 旋转角度 | 调整水印旋转角度（-180° ~ 180°） |
| 水印密度 | 控制平铺模式下水印的密集程度 |
| 水平/垂直偏移 | 微调水印位置 |

## 🛠️ 技术栈

- **前端框架** - React 19
- **构建工具** - Vite
- **开发语言** - TypeScript
- **图标库** - Lucide React
- **渲染引擎** - HTML5 Canvas

## 📁 项目结构

```
lumina-watermark-h5/
├── components/          # React 组件
│   ├── Controls.tsx     # 水印配置控制面板
│   └── WatermarkCanvas.tsx  # Canvas 水印渲染器
├── App.tsx              # 主应用组件
├── types.ts             # TypeScript 类型定义
├── index.tsx            # 应用入口
└── vite.config.ts       # Vite 配置
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 开源协议

本项目采用 [MIT](LICENSE) 开源协议。

## 🙏 致谢

感谢所有为本项目做出贡献的开发者。

---

<div align="center">

如果觉得这个项目对你有帮助，请给一个 ⭐️ Star

</div>
