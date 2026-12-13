# 体素世界 · 10cm 方块

一个用 **Godot 4.7** 写的 Minecraft 风格 3D 体素原型，方块边长只有 **10 厘米**（Minecraft 的 1/10），
角色身高 1.8 米 = 18 格。这份仓库是它的 **Web / WebGL 构建**，直接用浏览器打开 `index.html` 就能玩。

## 玩法

| 操作 | 说明 |
| --- | --- |
| `W A S D` | 走动（Shift 疾跑） |
| `Space` / `Ctrl` | 跳 / 下降（飞行时） |
| `F` | 切换飞行 |
| `R` | 回到出生点 |
| `鼠标左键` / `右键` | 挖掉方块 / 放置方块 |
| `1`–`8` / 滚轮 | 选择方块 |
| `F5` / `F9` / `F6` | 存档 / 读档 / 切换槽位（桌面版） |
| `Esc` | 释放鼠标 |

> 网页版：**第一次点击画面**才会捕获鼠标指针（浏览器要求手势才能锁定指针）。
> 网页版不读写存档（浏览器里没有持久文件系统），每次刷新都会重新生成同一个世界。

## 技术要点

- **世界** 25.6m × 25.6m × 4.8m = 256 × 48 × 256 格，共 3,328,200 个体素。
- **贪心网格化**：按 16 格区块合并共面四边形，渲染网格与碰撞体（`ConcavePolygonShape3D`）共用同一份三角面。
  整个世界约 90K 三角面、565 个非空区块。
- **UV = 世界坐标 / 0.1**，表面细节由着色器里按 `floor(wpos / 0.1)` 做的哈希明暗提供，
  所以相邻同种方块也能一眼看出「一格一格」。
- **原生版**用 `WorkerThreadPool` 多线程网格化；**Web 版**是单线程 wasm，改成按帧时间预算（18ms/帧）渐进式流式上传，
  进游戏约 5 秒把 768 个区块铺完，期间每个区块按离玩家的远近排序，近处先出现。
- 渲染：桌面 Forward+，Web/Mobile 自动切 GL Compatibility（WebGL 2.0）。

## 目录 / 重新构建

游戏源码不在这份仓库里（这里只放导出的构建产物）。源码项目结构大致是：

```
scripts/voxel_world.gd   世界存储、地形生成、区块流式加载、存档
scripts/voxel_mesher.gd  贪心网格化
scripts/vc.gd            方块颜色/纹理/表面着色器
scripts/player.gd        第一人称控制器
scripts/save_game.gd     gzip + JSON header + SHA-256 校验的存档格式
tools/patch_html.py      导出后加工 Web 外壳（标题/背景/加载文案/SW 清理）
```

重新导出（Godot 4.7 + Web 导出模板，无多线程版）：

```bash
godot --headless --path . --export-release "Web" build/web/index.html
python tools/patch_html.py build/web
```

## 部署

整份仓库就是 GitHub Pages 的站点根目录：`index.html` 是 Godot 的 Web 外壳，
`index.wasm` 是引擎（约 38MB，首次加载需要点时间），`index.pck` 是游戏资源（约 4MB）。
`sw.js` 只做一件事：把旧站（ELM TOWN）遗留的 Service Worker 缓存清掉并注销自己。

字体：UI 用的中文字体是 Noto Sans SC 的子集（SIL OFL 1.1），见源码项目的 `ui/FONT_LICENSE.txt`。