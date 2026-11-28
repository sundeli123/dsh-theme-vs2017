# dsh-theme-vs2017

把 **DeepSeek Harness** 的深色主题换成 **Visual Studio 2017 Dark（C/C++）** 的灰调。
配色取自 CodeBuddy 的「2017 Dark (Visual Studio - C/C++)」。

![palette](https://img.shields.io/badge/palette-%23252526-252526) ![license](https://img.shields.io/badge/license-MIT-blue)

## 效果

整个窗口是一块统一的 `#252526` 灰板 —— 左侧栏、对话区、右侧面板、底部状态栏同色，
不再是「左边灰、中间黑」的两块：

| 用途 | 颜色 |
|---|---|
| 窗口底色（侧栏 / 对话区 / 面板 / 状态栏） | `#252526` |
| 输入框 / 气泡 / 登录框 | `#2d2d30` |
| 悬浮态 / 选中态 / 行内代码 | `#37373d` |
| 浮层 / toast / tooltip | `#3c3c3c` / `#4e4e4e` |
| 阅读面（代码块 / 文档预览） | `#1e1e1e`（VS 编辑器黑） |
| 正文 / 次级文字 / 三级文字 | `#d4d4d4` / `#a6a6a6` / `#8e8e8e` |

正文对底色的对比度 **10.3:1**，次级 6.3:1，三级 4.7:1，均满足 WCAG AA。

**浅色主题完全不受影响** —— 所有覆盖都带一组 light 值，直接复用 Harness 自己的浅色。

## 安装

这个插件是标准的 DSH bundle（`dsh.bundle.patch` + Client 半区），任何 DSH 0.2.x 都能装：

```powershell
# 装到当前 profile，然后重启 DSH
dsh plugin add https://github.com/sundeli123/dsh-theme-vs2017
```

装完在 **设置 → 通用 → 外观** 里保持 `深色`（`dark`）即可看到效果。
卸载：`dsh plugin remove dsh-theme-vs2017`，源码和配色都不动你的其他配置。

## 它覆盖了什么

Harness 的深色里所有灰面都从同一套 token 派生，所以本插件按两层覆盖：

**第一层 · 语义表面**（`--dsw-alias-*` / `--dsw-specific-*`）
窗口真正被这些 token 上色，而它们又是主题服务对外公布的稳定契约（有描述、有 CSS 变量名）。
把它们钉死成字面灰值，是「DSH 升级后颜色不会自己飘走」的关键。

**第二层 · 灰阶**（`--dsw-static-neutral-bluish-*`）
第一层没点名的表面跟着这套灰阶走，避免与新页面撞色。

两层的完整清单见 [`index.js`](index.js) 的 `SURFACE` / `PALETTE` 与
[`client.js`](client.js) 的同名常量；两边数值必须一致（Host 侧的 head CSS 负责首帧，
Client 侧负责主题服务里的实际覆盖）。

## 为什么代码块还是黑的

统一成一块灰之后，原本比页面亮一档的表面会消失。几个**阅读面**因此单独保留 VS 编辑器黑：

- `--dsw-alias-markdown-code-block` —— 代码块
- `--dsw-alias-bg-document-preview` —— 右侧文档预览
- `--dsw-alias-markdown-inline-code` —— 行内代码（原本挂在 `neutral-800`，比新页面还暗）
- `--dsw-alias-card-fill` —— 卡片（同上，不钉会像凹进去的洞）

## 想微调

改 `client.js` 的 `SURFACE` 与 `index.js` 的 `SURFACE`，两处保持一致，然后：

```powershell
# 本机开发时：改完刷新页面即可（Host 半区会被 HMR 的 stat 轮询抓到）
# 发布时：
node prepare-publish.mjs      # 重新生成可发布副本
node publish.js update . --repo dsh-theme-vs2017
```

常见微调：

- 觉得太「平」，想让侧栏比中间亮一档 → `--dsw-specific-sidebar-fill` 改 `#2d2d30`
- 想回到「中间深、侧栏浅」的老观感 → `--dsw-alias-bg-base` 改 `#1e1e1e`
- 文字想更亮 → `--dsw-alias-label-primary` 改 `#e8e8e8`

## 已知行为

- **Windows 标题栏模式**下，中间区域左上角那个 16px 圆角是靠
  `bg-base` 与 `sidebar-fill` 的色差显出来的。两块同色后圆角看不见，中间区域与标题栏连成一片。
  这是「整窗一块灰」的必然结果，不是 bug。
- 只影响深色主题；浅色下保持 Harness 原样。
- 需要 DSH `>= 0.2.0`（`engines.dsh`）。

## License

MIT
