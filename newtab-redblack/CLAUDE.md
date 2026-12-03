# P5 紅黒 新しいタブ（Red-Black 2 变体）

Persona 5 风格的 Chrome 新标签页：有时钟、搜索框、最多 10 个 Chrome 常访问网站快捷方式，以及 live 倒计时。背景是官方图，原样使用，不改图。时钟、搜索和快捷方式放在右边，快捷方式在 logo 下方，避开人脸。

倒计时默认只倒数「已中选」的场次。不填 Notion 也能用，显示插件自带的 lives.json（2026-11-27 从 Notion 导出）。填了 token 就大约每 30 分钟从 Notion 读一次，读不到时退回 lives.json。token 只存在本机 chrome.storage.local。

## 这是红黑 2 变体（2026-12-02 起）

从 `~/Downloads/p5-newtab`（1.2.1）复制出来，功能、布局、背景图、JS 都没动，**原文件夹 p5-newtab 不要动。** P5 本来就是红黑，这一版是把颜色整理成一套统一的、对比度过关的红黑，并去掉原来混进来的黄色。

- manifest 名字：「P5 紅黒 新しいタブ (Red-Black 2)」，版本 1.3.0，和原版（名字也是「紅黒 新しいタブ」）可以并排装在 chrome://extensions 里（Chrome 只让一个扩展接管新标签页，要用哪个就只开哪个）。
- 配色集中在 newtab.css / options.css 顶部的 `:root` 变量：`--black #0a0a0a`、`--black-2 #1a0a0d`、`--red #c8102e`（带白字的红色底：日期、标签、按钮，白字 5.44:1）、`--red-hi #ff3b47`（黑底上当文字/线用的红：冒号、悬停、焦点，5.63:1）、`--red-deep #6e0a16`（只装饰）、`--white`、`--muted #ffb3b6`、`--err #ff8a90`。**改颜色只改这里，别在规则里再写十六进制。**
- 和原版的差别：原来的 #d5161e 换成更深的 #c8102e（白字对比 4.90→5.44）；冒号原来是 #d5161e 在黑底上 3.71:1，现在用 --red-hi 5.63:1；「已中选」小标签原来是黄色 #ffd400，现在红 #ff3b47 + 黑字（去掉黄色）；设置按钮原来是半透明白字，现在是实心黑底 + 浅粉字 + 红边（不再受背景影响）；写死的 rgba(11,11,11,.9) 等改成变量；键盘焦点（搜索框、快捷方式、倒计时）统一用 --red-hi 高亮，倒计时链接原来没有焦点框，现在有。

## 主要文件

manifest.json：扩展清单（Manifest V3），覆盖新标签页，并申请 search、topSites、favicon、storage，以及访问 Notion API
newtab.html / newtab.css / newtab.js：新标签页的时钟、搜索和常访问快捷方式
live.js：新标签页上的 live 倒计时界面
lives-core.js：倒计时的共用计算（新标签页和后台都会用）
lives.json：自带的场次列表
background.js：可选的 Notion 同步（service worker）
options.html / options.css / options.js：倒计时开关、只倒数已中选、填写或清除 Notion token
img/background.jpg：官方背景图
SOURCE.txt：官方图的来源说明
fonts/：时钟用的 Bebas Neue 字体
icons/：扩展图标

## 本地加载和测试

打开 chrome://extensions，打开右上角开发者模式，点「加载已解压的扩展程序」，选本文件夹。以后改了文件，到同一页点这个扩展上的刷新，再新开一个标签页查看。

测的时候：看时钟、搜索、快捷方式是否正常，人脸和 logo 有没有被挡住；看倒计时是否出现；设置页（新标签页倒计时旁的按钮，或扩展的选项）里开关和同步是否生效。live.js 还支持用查询参数测试：`?now=YYYY-MM-DD` 固定「今天」，`?lives=none` 模拟没有场次。

# 工作约定

开工前先读：RULES.md、CLAUDE.md、GOTCHAS.md、CHANGELOG.md。遵守 RULES.md。

大改（会动多个文件、加新功能、或重构）：先把计划写进 PLAN.md，等我点头后再改代码。小修补不用写计划。

我每次纠正你时，把这条按「规则 + 为什么」追加到 RULES.md 末尾，并告诉我加了什么。

每次改完后，先做自检，通过了再跟我说做完了：
1. 用 python3 检查 manifest.json 是不是合法 JSON。
2. 若有 node，对改过的 JS 跑 `node --check 文件.js`。这台 Mac 上目前没有 node。没有 node 时不要假装查过语法，要说清楚；并请到 chrome://extensions 刷新这个扩展，看有没有报错。
3. 在 CHANGELOG.md 追加一行：日期、改了什么、为什么。

遇到难搞的 bug 并修好后，把问题和修法追加到 GOTCHAS.md。

