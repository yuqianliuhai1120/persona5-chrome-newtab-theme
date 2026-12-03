# Persona 5 风格新标签页（高对比红黑）

功能和原版相同，配色对比度更高，去掉了黄色。可以和原版并排加载。当前版本 1.3.0。

![高对比红黑变体 / Higher-contrast variant](../docs/screenshots/newtab-redblack.webp)

*Live 倒计时显示的是自带的示例数据。 / The countdown shows bundled sample data.*

[中文](#中文) · [English](#english)

## 中文

### 安装

1. Chrome 地址栏打开 `chrome://extensions`
2. 打开右上角的「开发者模式」
3. 点「加载已解压的扩展程序」，选这个文件夹（不要选仓库根目录）
4. 打开一个新标签页即可

### 功能

- 时钟和搜索
- 常用网站快捷方式
- Live 倒计时：不填 Notion 也能用（自带示例 `lives.json`）；在设置页填自己的 Notion token 和数据库 ID 后可同步
- 对比度：红底白字、黑底红字和设置页输入框都按 WCAG AA 做了调整

### 版权说明（发布前请先决定）

`img/background.jpg` 是 ATLUS 的官方《Persona 5 The Royal》（ペルソナ５ ザ・ロイヤル）主视觉，来源见 `SOURCE.txt`。公开放到 GitHub 可能有版权问题。

可选做法：

- **先不要公开这张图**：从仓库里去掉 `img/background.jpg`，在 README 里说明自行从[ATLUS 官网新闻](https://www.atlus.co.jp/news/26468)下载，放到 `img/background.jpg`。
- **仍然公开**：自行承担版权风险。本仓库不会替你做这个决定。

扩展图标 `icons/icon128.png` 是红白斜条，不是官方标志。字体 `fonts/BebasNeue-Regular.ttf` 是 Dharma Type 的 Bebas Neue，SIL Open Font License 1.1（许可证全文在 `fonts/OFL.txt`），可以随项目分发。

### 许可证

MIT License。全文见仓库根目录的 `LICENSE`。

## English

Same features as the original new tab, with higher-contrast colors and no yellow. You can load it alongside the original. Current version 1.3.0.

### Install

1. Open `chrome://extensions`
2. Turn on Developer mode at the top right
3. Click "Load unpacked" and pick this folder (not the repo root)
4. Open a new tab

### Features

- Clock and search
- Site shortcuts
- Live countdown: works without Notion (bundled sample `lives.json`). You can sync from your own Notion token and database ID on the options page.
- Contrast: red-on-white, black-on-red, and the options-page inputs were adjusted to meet WCAG AA.

### Copyright

`img/background.jpg` is the official ATLUS key art for Persona 5 The Royal (ペルソナ５ ザ・ロイヤル). Source: `SOURCE.txt`. Putting it on a public GitHub repo may be a copyright issue.

You can:

- Remove `img/background.jpg` from the repo and tell people to download it themselves from the [ATLUS news post](https://www.atlus.co.jp/news/26468) and place it at `img/background.jpg`.
- Leave it in and accept the copyright risk. This repo does not make that choice for you.

The extension icon `icons/icon128.png` is a red-and-white diagonal stripe, not an official logo. The font `fonts/BebasNeue-Regular.ttf` is Bebas Neue by Dharma Type, under SIL Open Font License 1.1 (full text in `fonts/OFL.txt`). It can be redistributed with the project.

### License

MIT License. See `LICENSE` in the repo root.
