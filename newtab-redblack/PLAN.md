# 计划

大改（会动多个文件、加新功能、或重构）时，先在这里写计划，等我点头后再改代码。小修补不用走这步。

## 这次想做什么



## 打算怎么改



## 可能影响到的文件



## 怎么验收

---

## 这次想做什么（红黑 2 变体 1.3.0）

在原 P5 红黑之外，做一套颜色统一、对比度过 AA 的红黑变体，并存。复制 p5-newtab 成 p5-newtab-redblack（原文件夹不动），只改颜色（CSS 变量集中），不改功能、布局、背景图。

## 可能影响到的文件

newtab.css、options.css、options.html（标题）、manifest.json、CHANGELOG.md、CLAUDE.md、GOTCHAS.md、PLAN.md

## 怎么验收

manifest 合法、JS 过 node --check（在 box 上跑的）、无头 Chrome 1280×800 / 1512×982 截图并和原版对比，对比度用公式算。

