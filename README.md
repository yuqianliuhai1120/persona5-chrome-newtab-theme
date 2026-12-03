# 紅黒 新しいタブ（p5-newtab）

Persona 5–style Chrome new tab: clock, search, shortcuts, and a live countdown.

红黑风格的 Chrome 新标签页。打开新标签会看到时钟、搜索框、常用网站快捷方式，以及 live 倒计时（1.2.1 起默认只倒数「已中选」）。当前版本 1.2.1。

## 安装

1. Chrome 地址栏打开 `chrome://extensions`
2. 打开右上角的「开发者模式」
3. 点「加载已解压的扩展程序」，选本仓库这个文件夹
4. 打开一个新标签页即可

## 功能

- 时钟和搜索
- 常用网站快捷方式（Chrome 常访问）
- Live 倒计时：不填 Notion 也能用，用的是自带的示例 `lives.json`；在设置页填自己的 Notion token 和数据库 ID 后，每 30 分钟同步一次

## 版权说明（发布前请先决定）

`img/background.jpg` 是 ATLUS 的官方《Persona 5 The Royal》（ペルソナ５ ザ・ロイヤル）主视觉，来源见 `SOURCE.txt`。公开放到 GitHub 可能有版权问题。

可选做法：

- **先不要公开这张图**：从仓库里去掉 `img/background.jpg`，在 README 里说明自行从[ATLUS 官网新闻](https://www.atlus.co.jp/news/26468)下载，放到 `img/background.jpg`。
- **仍然公开**：自行承担版权风险。本仓库不会替你做这个决定。

扩展图标 `icons/icon128.png` 是红白斜条，不是官方标志。字体 `fonts/BebasNeue-Regular.ttf` 是 Dharma Type 的 Bebas Neue，SIL Open Font License 1.1（许可证全文在 `fonts/OFL.txt`），可以随项目分发。


## 许可证

MIT License。全文见 `LICENSE`。

