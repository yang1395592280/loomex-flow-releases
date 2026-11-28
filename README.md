<p align="center">
  <img src="docs/assets/icon-256.png" width="96" height="96" alt="Loomex Flow" />
</p>

<h1 align="center">Loomex Flow</h1>

<p align="center">
  <strong>一个原生 Swift 应用，按需替代 10+ 个常驻菜单栏的 macOS 效率插件</strong><br/>
  经典启动台 · ⌥Tab 窗口预览 · 超级右键 · 鼠标平滑 · 截图贴图 · 剪贴板 · 存储清理 · 日历黄历
</p>

<p align="center">
  <a href="https://github.com/yang1395592280/loomex-flow-releases/releases/latest"><strong>⬇️ 下载最新版 macOS 安装包 (.dmg)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://yang1395592280.github.io/loomex-flow-releases/"><strong>🌐 访问产品官网</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/yang1395592280/loomex-flow-releases/issues"><strong>💬 反馈 Bug / 提建议</strong></a>
</p>

---

## 系统要求

- **芯片**：Apple Silicon（M1 / M2 / M3 / M4，`arm64`）
- **系统**：macOS 13.0 Ventura 及以上
- **特点**：原生 Swift / AppKit / SwiftUI、**100% 本地运行**、无广告无账号强登、支持应用内一键检查更新

## 核心模块（全部可在「模块中心」按需开关）

| 分类 | 模块 | 核心亮点 |
| --- | --- | --- |
| **桌面交互** | **经典启动台** | 经典网格/文件夹回归，支持中文、拼音全拼与首字母秒搜（如 `wx` 找微信）、排序撤销与旧布局无损导入 |
| **桌面交互** | **窗口切换** | `⌥Tab` 窗口级实时预览与 MRU 排序，支持鼠标直点；也支持局部映射系统原生 `⌘Tab` |
| **桌面交互** | **Dock 增强** | 再次单击前台应用 Dock 图标即可一键隐藏或最小化，支持会话恢复与应用排除 |
| **桌面交互** | **鼠标增强** | 外接鼠标丝滑平滑滚轮、垂直/水平方向独立反转、侧键映射与按应用独立规则 |
| **效率工具** | **超级右键** | 原生访达扩展 + 系统快速操作：新建 TXT（重名自动编号）、拷贝目录/文件路径、此处打开终端 |
| **效率工具** | **截图录屏与贴图** | 区域截图、桌面贴图置顶、滚动长截图与轻量录屏 |
| **效率工具** | **剪贴板历史** | `⌥V` 快速呼出文本与图片历史，纯本地保存 |
| **效率工具** | **输入法自动切换 / 划词 / 图片工坊** | 按应用自动切换中英文输入法、划词快捷浮条、本地轻量图片处理 |
| **系统与日常** | **存储分析与清理 / 状态监控** | 大文件与缓存安全清理（防误删 `.app` 护栏）、菜单栏 CPU/内存/网速轻量监控 |
| **系统与日常** | **日历黄历 / 久坐护眼 / 进阶模块** | 农历节气节假日同步、定时休息提醒、远控防误触等 |

> 未开启的模块不会启动后台事件监听，也不申请多余系统权限。

## 安装与首次打开说明

1. 前往 [**Releases 页面**](https://github.com/yang1395592280/loomex-flow-releases/releases/latest) 下载最新的 `.dmg` 文件，将 **Loomex Flow.app** 拖入「应用程序（`/Applications`）」文件夹。
2. **首次打开若提示“已损坏 / 无法验证开发者”**：由于目前为个人独立分发、尚未购买 Apple 商业公证证书，macOS 会默认拦截。打开「终端」执行以下一行命令解除隔离即可：
   ```sh
   xattr -cr "/Applications/Loomex Flow.app"
   ```
   （也可前往「系统设置 → 隐私与安全性」底部点击「仍要打开」，安装包均附带 `SHA256SUMS.txt` 供核验。）
3. 首次打开会弹出 **3 步快速上手引导**，勾选常用模块并按需授予「辅助功能 / 输入监控 / 屏幕录制」权限即可。
4. 后续有新版时，点击顶部菜单栏图标 → 右键「检查更新…」即可在应用内自动校验升级。

## 隐私承诺与致谢

- Loomex Flow 纯本地运行，**绝不上传**个人应用列表、窗口标题、屏幕截图、按键记录或剪贴板历史。
- 项目遵循 GPL-3.0 开源理念，部分模块参考了 AltTab、Mos、LunarSwift 等优秀开源社区设计；与 Apple 及相关项目无官方隶属关系。
