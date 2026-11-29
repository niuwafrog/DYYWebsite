# ELM TOWN / 榆树镇 — 网页版

Godot 4.7 第一人称短篇：在榆树街投递三封信。小镇、阴雨、几条不太对劲的街坊。

- 打开：<https://niuwafrog.github.io/DYYWebsite/>
- 这是 `weird/` 项目的 Godot Web（WebGL2）导出，纯静态文件，托管在 GitHub Pages。
- 浏览器要求：支持 WebGL2 的桌面或移动浏览器。首次加载实际下载约 28 MB（`index.wasm` 37.7 MB 经 GitHub Pages gzip 后约 10 MB，`index.pck` 18.2 MB），网络一般时 15~20 秒，进度条走完即进入游戏。
- `sw.js` 会把 `index.wasm` / `index.pck` 存进浏览器 Cache Storage：同一版本再次打开基本是秒开，换新构建后缓存名（构建哈希）自动更新。
- 首次点击画面才会启用指针锁定与音频（浏览器限制）。存档存在浏览器 IndexedDB 里，换域名或清理站点数据会丢档。
- 操作：`WASD` 移动、鼠标看、`E` 交互 / 推进对话、`Q` 跳过、`TAB` 地图、`B` 背包、`ESC` 暂停。

## 目录

```
index.html                  Godot 导出的启动页（生成物，不要手改）
index.js / index.wasm       Godot 引擎运行时（单线程模板）
index.pck                   游戏资源包
index.*.png / *.worklet.js  图标与音频 worklet
sw.js                       缓存 index.wasm / index.pck，让重复访问秒开
.nojekyll                   关闭 GitHub Pages 的 Jekyll 处理
memorial/                   原来的「奶奶的房间」站点，原样保留，仍在 /memorial/ 下可访问
```

## 更新这个页面

游戏源码在另一个目录（`weird/`）。改完之后：

```powershell
# 1. 在游戏工程里重新导出
powershell -ExecutionPolicy Bypass -File tools\build_web.ps1

# 2. 复制新的构建到这里（index.* 全部覆盖，memorial/ 不受影响）
Copy-Item <游戏工程>\build\web\* . -Force

# 3. 提交并推送
git add -A; git commit -m "web build: <说明>"; git push
```

## 关于「奶奶的房间」

原站点（客厅 / 厨房、旧照片、和奶奶说话）的内容没有丢：文件搬到 `memorial/`，
线上仍可访问 <https://niuwafrog.github.io/DYYWebsite/memorial/>；
仓库里另有 `memorial-site` 分支和 `memorial-v1` 标签保存了替换前的完整快照。
