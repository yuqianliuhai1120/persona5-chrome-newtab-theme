# 踩过的坑

修好比较难搞的 bug 之后，把问题和修法写在这里，免得下次再踩。

## 格式

问题：……
修法：……
（若是从现有代码推断的，注明「从现有代码推断，待你确认」）

## 记录

问题：给已经装过的人改「只倒数已中选」的默认值，如果只改代码里的默认判断，旧安装可能还停在以前的设置。
修法：1.2.1 用 onInstalled 加上 migratedOnlyWon121，只迁移一次，把 liveOnlyWon 设为 true。

问题：Notion 同步失败。
修法：401 多半是 token 不对；404 多半是数据库没把这个 integration 接上，或数据库 ID 不对。token 要在 Notion 数据库右上角「⋯ → 连接」里加上。

问题：只按「今天及以后开始」去筛 Notion 日期，已经开演、跨日还没结束的场次会被漏掉。
修法：查询时额外带上 past_week，把还在进行的场次也纳入。

问题：lives-core.js 既给新标签页用，也给后台 service worker 用。
修法：写成 IIFE 挂到 self / globalThis；页面用 script 标签引入，background.js 用 importScripts 引入。不要改成只在一种环境能跑的写法。

问题（红黑 2 变体）：想把「已中选」标签从黄色换成红色，但标签文字是继承来的颜色，直接换底色会变成红底白字或黑字不清楚。
修法：.live-meta .st.won 同时写 background: var(--red-hi) 和 color: var(--black)（黑字 5.63:1）。
