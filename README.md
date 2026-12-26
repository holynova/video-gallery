<p align="right"><a href="README.en.md">English</a></p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="光影集 Video Gallery — 代码渲染的短视频作品展：深色影院风标题，右侧一条胶片">
</p>

<p align="center">
  <a href="https://xiaosang.cc/video-gallery/">▶ 在线观看</a>
  ·
  <a href="https://github.com/holynova/video-gallery">GitHub 仓库</a>
</p>

光影集收录九部短片。新作《不可能的空间》由三支 15 秒的 Blender 短片组成。从版画进入白模和线框，看台阶、拱廊与穹顶逐层分开。点击封面播放，在播放器内切换三支短片。另有六部代码动画，题材涵盖国庆节、机器学习和游戏神话。

<p align="center"><a href="https://xiaosang.cc/video-gallery/"><img src="./assets/qr.png" width="144" alt="扫码看短片"></a></p>

## 截图

<p align="center">
  <img src="./assets/readme/screenshot-home.png" width="100%" alt="光影集首页与三支 Blender 短片">
</p>

<p align="center">
  <img src="./assets/readme/screenshot-grid.png" width="100%" alt="更多短片：6 张卡片排成两行，每张带海报、播放按钮、时长与引擎标签">
</p>

## 作品

| 作品 | 时长 | 引擎 | 内容 |
|------|------|------|------|
| [无尽阶梯](https://xiaosang.cc/video-gallery/#escher-ascent) | 15 秒 | Blender | 转到侧面，找出阶梯首尾之间的高差 |
| [三重引力](https://xiaosang.cc/video-gallery/#escher-gravities) | 15 秒 | Blender | 三个重力方向上的建筑各自展开 |
| [镜中人](https://xiaosang.cc/video-gallery/#escher-witness) | 15 秒 | Blender | 从镜球表面退到回廊剖面 |
| 世界各国的国庆节（旁白版）⭐ | 60 秒 | Remotion | 中文女声旁白全程讲解，120BPM 电子节拍，每国主题粒子动效；中韩日美英法六国巡礼 |
| 世界各国的国庆节（Remotion 版） | 60 秒 | Remotion | React 组件逐帧渲染：插画推拉方向每段交替，底部进度条，段落切换风铃音 |
| 世界各国的国庆节（Motion Canvas 版） | 60 秒 | Motion Canvas | 同结构同文案的另一实现：TypeScript 生成器函数驱动的 Canvas 程序化动画 |
| Transformer 原理讲解 | 89 秒 | Motion Canvas | 数据流水线 → 自注意力 Q/K/V → 多头注意力 → 自回归生成，中文男声旁白 |
| Karpathy 思想介绍 | 92 秒 | Remotion | Software 2.0、LLM 即操作系统、vibe coding，以及 Zero to Hero 的教育理想 |
| 艾尔登法环 · 主线剧情与人物 | 118 秒 | Remotion | 交界地的神话：代码绘制的动态家族关系图谱，黑刀之夜，碎片战争，褪色者的旅途 |

三版国庆节是同一题材的三种实现，放在一起正好对比两套引擎的画风与节奏。

## 这些视频是怎么做的

- **Blender** · 三组场景均为原创建模。前两支开场使用版画渲染图推拉和旋转，第三支逐帧渲染镜面反射。线框取自动画模型的网格边。
- **Remotion**：用 React 写视频，组件描述每一帧的内容，逐帧渲染成 MP4。4 部作品用它制作，擅长图片排版、金句与关系图谱。
- **Motion Canvas**：TypeScript + Canvas 的程序化动画库，生成器函数写法，自带实时预览。Transformer 讲解用它绘制了动态的注意力连线与概率条形图。
- **AI 配图**：部分早期作品的插画由图像模型生成：旅行海报风、深色科技风、黑暗奇幻油画风。图内不放文字，字幕由视频代码后期叠加，保证中文清晰。

## 本地运行

零构建，静态文件直接打开即可：

```bash
open index.html
# 或起一个静态服务器：python3 -m http.server 8000
```

## 技术

- 单页应用：一个 `index.html`（样式 + 交互全在页内），零构建、零依赖。
- 9 支 MP4 在 `videos/`，9 张海报在 `posters/`；卡片网格由 JS 数据驱动渲染，点击打开灯箱（Esc / 点击空白处关闭）。
- 深色影院主题：墨底 + 金色点缀，移动端自适应（主打作品区小屏自动上下排布）。

```
index.html          入口：首页 hero、主打作品、更多短片网格、制作说明、灯箱
videos/             9 支 MP4（Blender ×3、国庆 ×3、Transformer、Karpathy、艾尔登法环）
posters/            9 张海报（视频封面）
assets/             截图与二维码
```
