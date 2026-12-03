const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];
const MAX_SHORTCUTS = 10;

function pad(n) {
  return String(n).padStart(2, "0");
}

function render(now) {
  const hours = pad(now.getHours());
  const minutes = pad(now.getMinutes());
  const stamp = `${hours}:${minutes}`;
  const timeEl = document.getElementById("time");
  if (timeEl.dataset.hm !== stamp) {
    timeEl.dataset.hm = stamp;
    timeEl.replaceChildren();
    const h = document.createElement("span");
    h.className = "h";
    h.textContent = hours;
    const colon = document.createElement("span");
    colon.className = "colon";
    colon.setAttribute("aria-hidden", "true");
    colon.textContent = ":";
    const m = document.createElement("span");
    m.className = "m";
    m.textContent = minutes;
    timeEl.append(h, colon, m);
  }

  const dateText = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日（${WEEKDAYS[now.getDay()]}）`;
  const dateEl = document.getElementById("date");
  if (dateEl.textContent !== dateText) {
    dateEl.textContent = dateText;
  }
}

function tick() {
  render(new Date());
}

tick();
setInterval(tick, 1000);

if (!(globalThis.chrome && chrome.search && typeof chrome.search.query === "function")) {
  globalThis.chrome = globalThis.chrome || {};
  chrome.search = chrome.search || {};
  chrome.search.query = function query() {};
}

const form = document.getElementById("search");
const input = document.getElementById("q");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  chrome.search.query({ text, disposition: "CURRENT_TAB" });
});

input.focus();

function faviconUrl(pageUrl) {
  if (globalThis.chrome && chrome.runtime && typeof chrome.runtime.getURL === "function") {
    return chrome.runtime.getURL("/_favicon/?pageUrl=" + encodeURIComponent(pageUrl) + "&size=32");
  }
  try {
    const host = new URL(pageUrl).hostname;
    return "https://www.google.com/s2/favicons?domain=" + encodeURIComponent(host) + "&sz=32";
  } catch {
    return "";
  }
}

function shortTitle(site) {
  let title = (site.title || "").trim();
  if (!title) {
    try {
      title = new URL(site.url).hostname.replace(/^www\./, "");
    } catch {
      title = site.url || "";
    }
  }
  return title.split(/\s+[|\-–—•]\s+/)[0].trim() || title;
}

function initialOf(title) {
  const ch = Array.from(title || "")[0];
  return ch ? ch.toUpperCase() : "#";
}

function renderShortcuts(sites) {
  const nav = document.getElementById("shortcuts");
  nav.replaceChildren();
  const list = (sites || []).filter((site) => site && site.url).slice(0, MAX_SHORTCUTS);
  if (!list.length) {
    nav.hidden = true;
    return;
  }

  for (const site of list) {
    const title = shortTitle(site);
    const link = document.createElement("a");
    link.className = "shortcut";
    link.href = site.url;
    link.title = title;

    const icon = document.createElement("span");
    icon.className = "icon";
    const src = faviconUrl(site.url);
    if (src) {
      const img = document.createElement("img");
      img.width = 32;
      img.height = 32;
      img.alt = "";
      img.src = src;
      img.addEventListener("error", () => {
        img.remove();
        const letter = document.createElement("span");
        letter.className = "letter";
        letter.textContent = initialOf(title);
        icon.append(letter);
      });
      icon.append(img);
    } else {
      const letter = document.createElement("span");
      letter.className = "letter";
      letter.textContent = initialOf(title);
      icon.append(letter);
    }

    const label = document.createElement("span");
    label.className = "label";
    label.textContent = title;
    link.append(icon, label);
    nav.append(link);
  }

  nav.hidden = false;
}

const STUB_SITES = [
  { title: "YouTube", url: "https://www.youtube.com/" },
  { title: "X", url: "https://x.com/" },
  { title: "Google", url: "https://www.google.com/" },
  { title: "Gmail", url: "https://mail.google.com/" },
  { title: "YouTube Music", url: "https://music.youtube.com/" },
  { title: "Instagram", url: "https://www.instagram.com/" },
  { title: "Amazon", url: "https://www.amazon.co.jp/" },
  { title: "Wikipedia", url: "https://ja.wikipedia.org/" },
  { title: "Netflix", url: "https://www.netflix.com/" },
  { title: "GitHub", url: "https://github.com/" }
];

function loadShortcuts() {
  if (globalThis.chrome && chrome.topSites && typeof chrome.topSites.get === "function") {
    chrome.topSites.get((sites) => renderShortcuts(sites));
    return;
  }
  if (new URLSearchParams(location.search).has("stub")) {
    renderShortcuts(STUB_SITES);
  }
}

loadShortcuts();
