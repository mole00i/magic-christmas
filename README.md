# ✦ Magic Christmas — Interactive 3D Gesture Experience

[中文说明](#中文说明) | [English](#english)

**Live Demo / 在线体验**: https://mole00i.github.io/magic-christmas/

---

## 中文说明

基于 **Three.js** 与 **MediaPipe HandLandmarker** 构建的本地化 3D 手势圣诞树交互网页，支持电脑摄像头手势控制、手机触控缩放、本地相册上传与中英双语圣诞祝福模式。

### 核心特性
- **3D 圣诞树与星系展开动画**：由数千颗松针粒子、闪烁串灯、金色与绯红缎带、丝绒蝴蝶结、礼盒与雪花构成的 3D 圣诞树，支持从紧凑模式平滑展开为环绕星系（`GALAXY MODE`）。
- **6 种本地手势识别（MediaPipe WebAssembly）**：所有手势模型与推理均在本地浏览器运行，视频流不会上传至任何服务器。
- **隐私相册（空初始状态）**：默认不内置任何照片；用户上传或拖入自己的照片后，照片仅保存在当前设备的浏览器 IndexedDB 中，并自动挂上 3D 圣诞树与拍立得查看器。
- **双语节日祝福模式（Greeting Mode）**：支持中/英文切换与 3 套祝福语预设。
- **程序化圣诞音乐（Web Audio API）**：内置纯代码合成的温馨节日和弦与铃音，无需外部音频文件。
- **跨设备支持**：支持桌面鼠标拖拽/滚轮缩放、手机单指旋转/双指捏合缩放，并提供局域网 HTTPS 本地启动脚本。

### 手势与快捷键对照

| 手势 Gesture | 快捷键 Shortcut | 功能 Action |
| --- | --- | --- |
| 张开手掌（掌心朝向镜头） / Open your hand | `Space` | 展开圣诞树（进入星系模式） |
| 握拳 / Make a fist | `Space` | 收拢回圣诞树（退出弹窗） |
| 手背朝向镜头 / Back of hand | `T` | 极速旋转（Turbo Spin） |
| 比出 V 字手势 / Show a V sign | `V` / `G` | 开启 / 退出圣诞祝福模式 |
| 捏合手指 / Pinch | `M` | 打开拍立得照片查看器 |
| 左右挥手 / Swipe | `←` / `→` | 切换上 / 下一张照片或祝福语 |
| — | `B` / `F` / `Esc` | 开关音乐 / 全屏 / 关闭弹窗 |

### 本地与局域网运行

```bash
npm install
npm run build
node server.mjs
```

Windows 用户也可直接双击 `start.bat` 启动：
- 本机访问：`http://localhost:5173`
- 同 Wi-Fi 手机 / 其他电脑访问：使用终端输出的 `https://<局域网IP>:5443`（内置自动生成的自签名证书，确保移动端摄像头权限可用）。

---

## English

An interactive 3D gesture-controlled Christmas web application built with **Three.js** and **MediaPipe HandLandmarker**, featuring real-time local webcam hand tracking, mobile touch & pinch-to-zoom support, private local photo memories, and a bilingual Holiday Greeting Mode.

### Features
- **3D Christmas Tree & Galaxy Morph**: Layered particle pine tree, twinkling fairy lights, gold satin & crimson velvet spiral ribbons, 3D bows, gift boxes, and crystalline snowflakes that morph smoothly between Compact Mode and Galaxy Mode.
- **6 Local Hand Gestures (MediaPipe WASM)**: 100% client-side hand tracking — your webcam feed never leaves your browser.
- **Private User-Uploaded Memories**: Starts empty (`0 memories`) with no bundled photos. Upload or drag-and-drop your own images to place Polaroid frames onto the 3D tree; photos are resized and stored locally in IndexedDB only.
- **Bilingual Greeting Mode**: Switch between English and Chinese holiday wishes with 3 presets.
- **Procedural Holiday Audio**: Built-in Web Audio API celesta & Rhodes pad soundtrack plus subtle gesture chimes.
- **Mobile & Desktop Ready**: Supports mouse orbit/zoom, touch drag + two-finger pinch-to-zoom, and local LAN HTTPS serving.

### Gesture & Keyboard Controls

| Gesture | Shortcut | Action |
| --- | --- | --- |
| **Open your hand** (palm facing camera) | `Space` | Expand tree into Galaxy Mode |
| **Make a fist** | `Space` | Gather back to Compact Mode |
| **Back of hand** | `T` | Turbo spin |
| **Show a V sign** | `V` / `G` | Toggle Greeting Mode |
| **Pinch** | `M` | Open Memory Polaroid viewer |
| **Swipe** | `←` / `→` | Next / previous photo or greeting preset |
| — | `B` / `F` / `Esc` | Music / Fullscreen / Close overlay |

### Run Locally

```bash
npm install
npm run build
node server.mjs
```

Or double-click `start.bat` on Windows:
- Local PC: `http://localhost:5173`
- Phones & other PCs on the same Wi-Fi: open the `https://<LAN-IP>:5443` URL printed in the terminal (uses an auto-generated local self-signed certificate so webcam access works on mobile browsers).

### Privacy
All camera processing and uploaded photos remain strictly on your device. Nothing is transmitted to any external server.
