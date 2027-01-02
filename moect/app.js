"use strict";

const english = {
  storyChoose: "Choose a little of your everyday",
  storyWeekend: "Weekend escape",
  storyLin: "Lin",
  storyMessage1: "The sunset looks even better in your photos.",
  storyMessage2: "Let's keep these little everyday moments.",
  storySelected: "2 conversations selected",
  storyArchive: "Create archive",
  storyProcessing: "Gathering your memories",
  storyLocal: "On your device · HTML archive",
  storyRead: "Reading conversations",
  storyMedia: "Collecting photos and voice",
  storyBuild: "Building offline archive",
  storyReady: "Kept safe. Ready to revisit.",
  storyExportOptions: "Export format",
  railSearch: "Search",
  railTime: "Date range",
  railApply: "Apply",
  storyCollection: "Lin's Moments",
  storyFriends: "Chen, Mia, River, Yu",
  storyFavorites: "Favorites",
  storyKeep: "Keep the little things you love.",
  skip: "Skip to content",
  navFeatures: "Features",
  navStart: "Get started",
  navOpen: "Open source",
  releaseBadge: "Version 2.2.2 · Open source",
  heroTitle: "Keep the little things",
  heroDescription1: "Export chats, Moments and stickers to browse offline.",
  downloadWindows: "Download for Windows",
  installer: "Windows installer",
  portable: "Windows portable",
  portableDetail: "Extract the complete folder",
  macPreview: "Mac preview · Apple Silicon",
  macDetail: "macOS 14+ · Local backups only",
  macIntelPreview: "Mac preview · Intel",
  linuxInstaller: "Linux installer · .deb",
  linuxPortable: "Linux portable · .tar.gz",
  linuxPortableDetail: "Extract before running · x86_64",
  voicePlugin: "Speech to text · Optional plugin",
  voicePluginDetail: "SenseVoice Small · ZIP · 202.8 MB",
  tryDemo: "Explore the demo",
  systemNote: "Windows 10 1809+ / 11 · x64 | macOS 14+ · Apple Silicon / Intel | Linux · x86_64",
  annual: "Year",
  favorites: "Favorites",
  plugins: "Plugins",
  sessions: "Chats",
  moments: "Moments",
  stickers: "Stickers",
  demoLabel: "Demo · Fictional data",
  demoProfile: "Moect demo",
  localLibrary: "Local library",
  library: "LIBRARY",
  onDevice: "On your device",
  appearance: "Appearance",
  demoHint: "Switch tabs or export a sample chat",
  realScreenshots: "See the real app",
  featuresEyebrow: "FEATURES",
  featuresTitle: "Archive your WeChat records",
  featuresDescription:
    "Save chats, Moments, stickers and favorites. Revisit your year on your own, with a friend or with a group.",
  archiveTitle: "Chat archives and offline reading",
  archiveDescription:
    "Open an HTML archive in your browser. On smaller screens, the sidebar gives way to controls above and below the chat.",
  chat1: "A walk in the mountains this weekend?",
  chat2: "Yes! I’ll bring a camera and hot coffee.",
  searchMemory: "Find a little moment",
  archiveFootnote: "Search · Filter by date · Read offline",
  exportTitle: "Export in eight formats",
  exportDescription:
    "Reading, spreadsheets or analysis? Select a format to see when to use it.",
  exportFootnote: "Optional ZIP archives and AES-256 encryption",
  momentsTitle: "Moments and sticker collections",
  momentsDescription:
    "Photos and videos are numbered from the newest Moment, following the order in each grid. Save your stickers as a separate collection.",
  momentText:
    "Nine moments in the mountains.",
  momentsFootnote: "Organize by account, date, and collection",
  personalTitle: "Themes and reading preferences",
  personalDescription:
    "Eight accent colors, in light and dark. Let the app and your HTML archives feel a little more like you.",
  yourMemories: "Your memories. Your colors.",
  personalFootnote: "Try a color that feels like you",
  pauseMotion: "Pause ambient and demo animations",
  resumeMotion: "Resume ambient and demo animations",
  localEyebrow: "DATA PROCESSING",
  localTitle: "Local data processing",
  localDescription:
    "Moect reads, processes and exports chats on your computer. If you use online AI, your selected content goes to the model provider you configure. You can also use a local model.",
  localPoint1: "Read and process on your device",
  localPoint2: "Choose your archive and cache locations",
  localPoint3: "Read exported archives offline",
  dataDetails: "How your data is handled",
  startEyebrow: "QUICK START",
  startTitle: "Archive your records in three steps",
  step1Title: "Connect or open a backup",
  step1Description:
    "On Windows, sign in to the desktop client and select Connect. On Mac and Linux, select Open Backup. You can also try the demo.",
  step2Title: "Choose what to export",
  step2Description:
    "Choose chats, Moments, stickers or favorites, then set the dates and export options.",
  step3Title: "Open your archive files",
  step3Description:
    "Open your archive from Tasks and keep the folder intact for offline reading. Use Incremental to add missing or newer chat records.",
  guidePrompt: "Looking for more details?",
  guideLink: "Read the full guide",
  openTitle: "Source code and releases",
  openDescription:
    "Moect’s core app, including personal and two-person reports, is open source under GPL-3.0. Group reports, plugin packages and models are maintained separately.",
  sourceTitle: "Build from source",
  sourceDescription:
    "Clone the project and follow the build guide to set up your development environment.",
  buildGuide: "Build guide",
  releaseTitle: "What’s new in version 2.2.2",
  releaseDescription:
    "Look back a year from today and export Moments media in posting order. Plugins can update independently, and model updates reuse unchanged files when possible.",
  releaseLink: "What’s new in this release",
  releaseDate: "Released January 2, 2027",
  viewGithub: "View on GitHub",
  feedback: "Feedback & ideas",
  support: "Support the project",
  faqTitle: "Frequently asked questions",
  moreQuestions: "Ask another question",
  faqUpgradeQ: "What happens to my plugins when I update to 2.2.2?",
  faqUpgradeA: "Keep your settings and use the same account on the same computer to retain activation. After upgrading from 2.2.0, download any missing plugins again from Plugins. Check for model updates there to reuse intact files.",
  faqUpgradeB: "Once you install newer plugins, avoid switching back to an older Moect version on the same account. It may not recognize the new plugins.",
  faqPluginsQ: "What’s free, and how do I activate extra plugins?",
  faqPluginsFree: "Regular and scheduled exports, personal and two-person reports, and SenseVoice transcription are free. Group reports, AI chat assistants, the AI knowledge base and seasonal themes are available with a code.",
  faqPluginsA: "A one-time payment of CNY 6.66 on Zhiyunka covers all current and future plugins and updates for life. Online AI requires your own API key. Provider fees are separate.",
  faqPluginsActivation: "In Moect 2.2.0 or later, enter the code under Plugins → Activate. Activation and downloads require an internet connection. Plugins work offline for 24 hours after verification. One code covers one device at a time. To switch devices, enter the same code on the new device and confirm the transfer.",
  faq1q: "Which systems and backups are supported?",
  faq1a:
    "The Windows app runs on Windows 10 1809+ and Windows 11 x64 with WebView2 and can connect to the 4.x desktop client. The Mac preview runs on Apple Silicon and Intel Macs with macOS 14 or later. Apple has not notarized the app. The Linux app runs on x86_64 desktops. Mac and Linux work with local backups only. Both open decrypted 4.x desktop backups, and Mac also opens unencrypted iPhone backups made in Finder.",
  faq2q: "Can it save every photo, video, and Moment?",
  faq2a:
    "Availability depends on local caches, available credentials, and the original files. Browse the Moments you need in WeChat first, then refresh the snapshot in Moect. Unavailable attachments show their status. Expired remote content may be unrecoverable.",
  faq3q: "How do I read exported HTML offline?",
  faq3a:
    "Keep the HTML, message chunks, and resource folders together. Open the HTML in a browser to search, filter by date, expand forwarded chats, print, or save as PDF.",
  faq4q: "What is the difference between installer and portable?",
  faq4a:
    "The Windows installer offers an installation location and desktop shortcuts, and prepares WebView2 when needed. For the portable version, extract the complete folder, run Moect.exe, and keep the _internal folder alongside it. WebView2 must already be installed. On Ubuntu and Debian, install the .deb package or extract the entire .tar.gz archive and run ./Moect.",
  closingTitle: "Get started with Moect",
  closingDescription: "Installer and portable versions for Windows and Linux, plus a Mac preview for local backups.",
  downloadMoect: "Download Moect",
  closingMeta: "Open source · On-device processing · Windows x64 / Mac (Apple Silicon and Intel) / Linux x86_64",
  footerTagline: "Conversations, moments, and stickers. Yours to keep.",
  license: "License",
  siteSource: "Site source",
  footerNote:
    "Moect is an independent community project. Accounts, messages, landscapes, and interactive previews on this page are fictional demonstrations.",
  screenshotsTitle: "Moect screenshots",
  gallerySessions: "Chats",
  galleryMoments: "Moments",
  galleryArchive: "Offline reader",
  galleryExport: "Batch export",
  galleryAnnual: "Year in review",
  galleryPlugins: "Plugins",
  galleryNote: "Click to zoom in or out. Use the arrow keys to browse. All screenshots use fictional data.",
  supportDescription:
    "Thank you for supporting Moect. The QR codes below are for donations only. Donations do not issue an activation code.",
  supportReadme: "Star Moect on GitHub",
};

const chinese = Object.fromEntries(
  [...document.querySelectorAll("[data-i18n]")].map((element) => [
    element.dataset.i18n,
    element.textContent,
  ]),
);
chinese.resumeMotion = "继续背景与演示动效";

const demoText = {
  zh: {
    search: "搜索会话名称…",
    allChats: "全部会话",
    recent: "最近",
    noResults: "没有找到匹配的演示会话",
    group: "群聊 · 演示会话",
    friend: "好友 · 演示会话",
    export: "导出 HTML 示例",
    localNote: "演示界面 · 示例可导出为独立的离线 HTML",
    momentHeading: "我的朋友圈",
    momentSubheading: "把喜欢的风景，留在自己这里。",
    collectionNote: "此处展示虚构内容，实际软件读取本机缓存。",
    stickersHeading: "收藏的小表情",
    stickersSubheading: "有些心情，一个小表情就刚刚好。",
    stickerGroups: ["我收藏的表情", "自定义表情", "快乐充电站"],
    stickerUnit: "张表情",
    downloadReady: "已准备好示例归档，可离线打开",
    copied: "命令已复制",
    copyFailed: "复制未完成，请手动选择命令",
    accent: "当前预览",
    themeDark: "切换为深色演示",
    themeLight: "切换为浅色演示",
  },
  en: {
    search: "Search demo chats…",
    allChats: "All chats",
    recent: "Recent",
    noResults: "No matching demo chats",
    group: "Group · Demo conversation",
    friend: "Friend · Demo conversation",
    export: "Export sample HTML",
    localNote: "Fictional preview · Export a standalone, offline HTML sample",
    momentHeading: "My Moments",
    momentSubheading: "Keeping a few favorite views close.",
    collectionNote:
      "This is fictional content. The desktop app reads your local cache.",
    stickersHeading: "A few favorite expressions",
    stickersSubheading: "Sometimes a little expression says it all.",
    stickerGroups: [
      "Favorite stickers",
      "Custom stickers",
      "A little recharge",
    ],
    stickerUnit: "stickers",
    downloadReady: "Your sample archive is ready to open offline",
    copied: "Command copied",
    copyFailed: "Please select and copy the command manually",
    accent: "Preview color",
    themeDark: "Switch demo to dark mode",
    themeLight: "Switch demo to light mode",
  },
};

const conversations = [
  {
    id: "weekend",
    avatar: 0,
    group: true,
    zh: {
      name: "周末出走计划",
      time: "周五",
      preview: "把这些小小的日常，好好留下来。",
      sender: "林间",
    },
    en: {
      name: "Weekend escape",
      time: "Fri",
      preview: "Let’s keep these little everyday moments.",
      sender: "Lin",
    },
    messages: {
      zh: [
        { text: "周末去山里走走吧，天气正好。" },
        { text: "好呀，带上相机和热咖啡。", me: true },
        { image: true },
        { text: "把这些小小的日常，好好留下来。", me: true },
      ],
      en: [
        { text: "A walk in the mountains this weekend?" },
        { text: "Yes! I’ll bring a camera and hot coffee.", me: true },
        { image: true },
        { text: "Let’s keep these little everyday moments.", me: true },
      ],
    },
  },
  {
    id: "lin",
    avatar: 3,
    group: false,
    zh: {
      name: "林间",
      time: "周四",
      preview: "等你下次来，再一起慢慢走。",
      sender: "林间",
    },
    en: {
      name: "Lin",
      time: "Thu",
      preview: "Another slow walk next time you visit.",
      sender: "Lin",
    },
    messages: {
      zh: [
        { text: "今天回来的路上，晚霞特别好看。" },
        { image: true },
        { text: "收到一份今天的小美好。", me: true },
        { text: "等你下次来，再一起慢慢走。" },
      ],
      en: [
        { text: "The sunset on my way home was lovely." },
        { image: true },
        { text: "A little piece of today. Thank you.", me: true },
        { text: "Another slow walk next time you visit." },
      ],
    },
  },
  {
    id: "coffee",
    avatar: 1,
    group: true,
    zh: {
      name: "咖啡与散步",
      time: "周三",
      preview: "好，那我们周六上午见。",
      sender: "小满",
    },
    en: {
      name: "Coffee & a walk",
      time: "Wed",
      preview: "Saturday morning it is.",
      sender: "Mia",
    },
    messages: {
      zh: [
        { text: "周末那家小店，听说开了新的窗边座位。" },
        { text: "想去。再点一份热乎乎的可颂。", me: true },
        { text: "咖啡、散步，还有一个不用赶时间的下午。" },
        { text: "好，那我们周六上午见。", me: true },
      ],
      en: [
        { text: "The little café has new window seats." },
        { text: "Let’s go. And get a warm croissant.", me: true },
        { text: "Coffee, a walk, and no reason to rush." },
        { text: "Saturday morning it is.", me: true },
      ],
    },
  },
];

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Preferences are optional. */
  }
}

const state = {
  language: readPreference("moect-site-language") === "en" ? "en" : "zh",
  tab: "sessions",
  conversation: "weekend",
  annualEnabled: true,
  reportMode: 0,
  reportRange: 0,
  favoriteType: 0,
  query: "",
  demoTheme: readPreference("moect-demo-theme") === "light" ? "light" : "dark",
  motionPaused: readPreference("moect-motion-paused") === "true",
};
const panel = document.querySelector("#demo-panel");
const appWindow = document.querySelector(".app-window");
const downloadToggle = document.querySelector("#download-toggle");
const downloadMenu = document.querySelector("#download-menu");
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const narrowScreen = matchMedia("(max-width: 760px)");
let toastTimeout;

function translation(key) {
  return (
    (state.language === "en" ? english : chinese)[key] || chinese[key] || key
  );
}

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
}

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("is-visible"), 3500);
}

function setDownloadMenu(open, restoreFocus = false) {
  downloadToggle.setAttribute("aria-expanded", String(open));
  downloadMenu.hidden = !open;
  if (restoreFocus) downloadToggle.focus();
}

downloadToggle.addEventListener("click", () =>
  setDownloadMenu(downloadMenu.hidden),
);
downloadToggle.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    setDownloadMenu(true);
    downloadMenu.querySelector("a").focus();
  }
});
downloadMenu.addEventListener("keydown", (event) => {
  const links = [...downloadMenu.querySelectorAll("a")];
  const index = links.indexOf(document.activeElement);
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const offset = event.key === "ArrowDown" ? 1 : -1;
    links[(index + offset + links.length) % links.length].focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".download-wrap")) setDownloadMenu(false);
  if (!event.target.closest(".site-header")) closeMobileMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!downloadMenu.hidden) setDownloadMenu(false, true);
    if (!mobileNav.hidden) {
      closeMobileMenu();
      mobileMenuToggle.focus();
    }
  }
});
downloadMenu.addEventListener("focusout", (event) => {
  if (
    event.relatedTarget &&
    !document.querySelector(".download-wrap").contains(event.relatedTarget)
  ) {
    setDownloadMenu(false);
  }
});

function closeMobileMenu() {
  mobileNav.hidden = true;
  mobileMenuToggle.setAttribute("aria-expanded", "false");
}

mobileMenuToggle.addEventListener("click", () => {
  const open = mobileNav.hidden;
  mobileNav.hidden = !open;
  mobileMenuToggle.setAttribute("aria-expanded", String(open));
});
mobileNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMobileMenu();
});
function renderSessions() {
  const copy = demoText[state.language];
  panel.innerHTML = `<div class="session-view">
    <button type="button" class="demo-find" aria-label="${copy.search}" aria-expanded="false" aria-controls="demo-chat-list">${icon("search")}</button>
    <div class="session-list" id="demo-chat-list">
      <label class="session-search">${icon("search")}<input id="session-search" type="search" aria-label="${copy.search}" placeholder="${copy.search}" value="${escapeHtml(state.query)}" autocomplete="off"></label>
      <div class="session-list-caption"><span>${copy.allChats}</span><span>${copy.recent}</span></div>
      <div id="session-items"></div>
    </div>
    <div id="conversation" class="conversation"></div>
  </div>`;
  const find = panel.querySelector(".demo-find");
  const closeSearch = () => {
    find.setAttribute("aria-expanded", "false");
    find.innerHTML = icon("search");
    find.setAttribute("aria-label", copy.search);
    find.focus({preventScroll: true});
  };
  find.onclick = () => {
    if (find.getAttribute("aria-expanded") === "true") return closeSearch();
    find.setAttribute("aria-expanded", "true");
    find.innerHTML = icon("close");
    find.setAttribute("aria-label", state.language === "en" ? "Back to chat" : "返回会话");
    panel.querySelector("#session-search").focus({preventScroll: true});
  };
  const list = panel.querySelector("#demo-chat-list");
  list.onclick = (event) => {
    if (narrowScreen.matches && event.target.closest("[data-conversation]")) closeSearch();
  };
  list.onkeydown = (event) => {
    if (narrowScreen.matches && event.key === "Escape") closeSearch();
  };
  renderSessionItems();
  renderConversation();
  document
    .querySelector("#session-search")
    .addEventListener("input", (event) => {
      state.query = event.target.value;
      renderSessionItems();
    });
}

function renderSessionItems() {
  const query = state.query.trim().toLocaleLowerCase();
  const filtered = conversations.filter((chat) =>
    `${chat.zh.name} ${chat.en.name}`.toLocaleLowerCase().includes(query),
  );
  const list = document.querySelector("#session-items");
  list.innerHTML =
    filtered
      .map((chat) => {
        const detail = chat[state.language];
        return `<button class="session-item" type="button" data-conversation="${chat.id}" aria-pressed="${state.conversation === chat.id}">
      <span class="avatar demo-print" style="${photoPosition(chat.avatar)}" aria-hidden="true"></span>
      <span><span class="session-name">${detail.name}<small>${detail.time}</small></span><span class="session-last">${detail.preview}</span></span>
    </button>`;
      })
      .join("") ||
    `<p class="session-empty">${demoText[state.language].noResults}</p>`;
  list.querySelectorAll("[data-conversation]").forEach((button) => {
    button.addEventListener("click", () => {
      state.conversation = button.dataset.conversation;
      list.querySelectorAll("[data-conversation]").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      renderConversation();
    });
  });
}

function renderConversation() {
  const chat = conversations.find((item) => item.id === state.conversation);
  const detail = chat[state.language];
  const copy = demoText[state.language];
  document.querySelector("#conversation").innerHTML = `
    <div class="conversation-head"><div><strong>${detail.name}</strong><small>${chat.group ? copy.group : copy.friend}</small></div><button type="button" class="demo-export" data-export>${icon("download")}<span>${copy.export}</span></button></div>
    <div class="messages"><div class="chat-date">2026 / 10 / 30</div>${chat.messages[
      state.language
    ]
      .map(
        (message) => `
      <div class="chat-row${message.me ? " is-me" : ""}">
        <span class="avatar demo-print" style="${photoPosition(message.me ? 6 : chat.id === "coffee" ? 2 : 3)}" aria-hidden="true"></span>
        <div class="chat-content">${message.me ? "" : `<small>${detail.sender}</small>`}${message.image ? `<img class="chat-photo" src="assets/dusk.webp" width="276" height="130" alt="${state.language === "en" ? "Illustrated mountain sunset" : "虚构的山间日落插画"}">` : `<span class="chat-bubble">${message.text}</span>`}</div>
      </div>`,
      )
      .join("")}</div>
    <div class="conversation-footer">${icon("shield")}<span>${copy.localNote}</span></div>`;
  document
    .querySelector("[data-export]")
    .addEventListener("click", exportSample);
}

function photoPosition(index) {
  return `background-position:${(index % 3) * 50}% ${Math.floor(index / 3) * 50}%`;
}

function landscapeGrid() {
  const title = state.language === "en" ? "Nine illustrations from the weekend" : "周末的九张插画";
  return `<div class="demo-photos" role="img" aria-label="${title}">${Array.from({ length: 9 }, (_, i) =>
    `<i class="demo-print" style="${photoPosition(i)}"></i>`).join("")}</div>`;
}

function renderMoments() {
  const copy = demoText[state.language];
  panel.innerHTML = `<div class="collection-view">
    <div class="collection-heading"><div><h3>${copy.momentHeading}</h3><p>${copy.momentSubheading}</p></div>${icon("grid")}</div>
    <div class="demo-moment-card"><div class="moment-author"><span class="avatar demo-print" style="${photoPosition(3)}" aria-hidden="true"></span><div><strong>${state.language === "en" ? "Lin" : "林间"}</strong><small>2026.11.01</small></div></div>
    <p>${translation("momentText")}</p>${landscapeGrid()}<div class="moment-likes">${icon("heart")}<span>${state.language === "en" ? "Chen, Mia, River, Yu" : "陈一、小满、沈河、阿柚"}</span></div></div>
    <p class="collection-note">${copy.collectionNote}</p>
  </div>`;
}

function stickerFace(index) {
  const shapes = [
    // Cat, rabbit and bear.
    "M19 33Q10 17 18 15L36 23Q48 20 60 23L78 15Q86 17 77 33C98 59 82 80 48 80S-2 59 19 33Z",
    "M25 34C2 2 31-11 42 28H54C65-11 94 2 71 34C98 58 80 80 48 80S-2 58 25 34Z",
    "M16 37C1 15 22 6 33 22Q48 18 63 22C74 6 95 15 80 37C95 57 82 80 48 80S1 57 16 37Z",
  ];
  const faces = [
    "M33 44v4m30-4v4M39 53q4 7 9 0 5 7 9 0",
    "M29 47q4-7 8 0m22 0q4-7 8 0M44 53q4 13 8 0Z",
    "M27 44q5 7 10 0m22 0q5 7 10 0M46 51h4m-2 0v4",
  ];
  return `<svg class="sticker-face" viewBox="0 0 96 86" aria-hidden="true" style="color:${["#cfbaf5","#ffddbb","#99d3bf"][index]}">
    <path d="${shapes[index]}" fill="currentColor" stroke="#fff" stroke-width="4"/>
    <path d="${faces[index]}" fill="none" stroke="#3c2c40" stroke-width="4" stroke-linecap="round"/>
    <path d="M21 54h7m40 0h7" stroke="#f16c83" stroke-opacity=".65" stroke-width="6" stroke-linecap="round"/>
  </svg>`;
}

function renderStickers() {
  const copy = demoText[state.language];
  const counts = [86, 42, 32];
  panel.innerHTML = `<div class="collection-view">
    <div class="collection-heading"><div><h3>${copy.stickersHeading}</h3><p>${copy.stickersSubheading}</p></div>${icon("smile")}</div>
    <div class="sticker-collections">${copy.stickerGroups.map((name, index) => `<article class="sticker-set">${stickerFace(index)}<strong>${name}</strong><small>${counts[index]} ${copy.stickerUnit}</small></article>`).join("")}</div>
    <p class="collection-note">${copy.collectionNote}</p>
  </div>`;
}

function choiceRow(labels, value, label) {
  return `<div class="demo-choices" role="group" aria-label="${label}">
    ${labels.map((name, i) => `<button type="button" aria-pressed="${i === value}">${name}</button>`).join("")}
  </div>`;
}

function onChoice(callback, group = panel.querySelector(".demo-choices")) {
  const choices = group.querySelectorAll("button");
  choices.forEach((button, index) => {
    button.onclick = () => {
      if (button.getAttribute("aria-pressed") === "true") return;
      choices.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      callback(index);
    };
  });
}

function renderFavorites() {
  const en = state.language === "en";
  const kinds = en ? ["All", "Photos", "Notes", "Links"] : ["全部", "图片", "笔记", "链接"];
  const items = [
    [1, en ? "Sunset on the ridge" : "山脊上的日落", "", 1, "11 / 01"],
    [2, en ? "Day hike checklist" : "出发前的清单", en ? "Camera, film, thermos and two croissants. Meet at the trailhead at nine." : "相机、胶卷、保温杯，再去面包店买两只可颂。九点在山脚下见。", 0, "10 / 30"],
    [3, en ? "A walk along the river" : "沿着河岸散步", en ? "A pocket guide to three cafés along the old canal." : "沿着旧运河往北走，藏在街角的三间咖啡店。", 2, "10 / 24"],
    [2, en ? "The last train home" : "回程的末班车", en ? "Take the last train at 19:20. Sit on the left to catch the sunset." : "末班车 19:20 发车，记得坐在靠左的窗边，能一路看到晚霞。", 1, "10 / 22"],
  ];
  panel.innerHTML = `<div class="collection-view demo-favorites">
    <div class="collection-heading"><h3>${en ? "My favorites" : "我的收藏"}</h3>
    ${choiceRow(kinds, state.favoriteType, en ? "Favorite type" : "收藏类型")}</div>
    <div class="demo-favorite-grid">${items.map(([type, title, body, chat, date]) => `
      <article data-kind="${type}"${state.favoriteType && state.favoriteType !== type ? " hidden" : ""}>
        <header><span>${kinds[type]}</span><time>${date}</time></header>
        <strong>${title}</strong>
        ${type === 1 ? '<img src="assets/dusk.webp" alt="">' : `<p>${body}</p>`}
        <footer>${icon(type === 3 ? "up-right" : "chat")}${conversations[chat][state.language].name}</footer>
      </article>`).join("")}
    </div>
  </div>`;
  onChoice((index) => {
    state.favoriteType = index;
    panel.querySelectorAll("[data-kind]").forEach((card) => {
      card.hidden = index !== 0 && Number(card.dataset.kind) !== index;
    });
  });
}

// A miniature version of the app's annual landscape with its etched ridgelines.
function demoHills() {
  const ridge = (d) => Array.from({length: 13}, (_, i) =>
    `<path d="${d}" transform="translate(0 ${i * 4})" stroke="currentColor" stroke-opacity="${0.47 - i * .032}"/>`).join("");
  return `<svg class="demo-hills" viewBox="0 0 440 208" fill="none" aria-hidden="true">
    <circle cx="301" cy="112" r="90" stroke="currentColor" opacity=".17" stroke-dasharray="1 6" stroke-linecap="round" stroke-width="3"/>
    <circle cx="301" cy="112" r="78" stroke="currentColor" opacity=".2"/>
    <circle cx="301" cy="112" r="61" stroke="currentColor" opacity=".22"/>
    <circle cx="301" cy="112" r="43" fill="#f9bf80"/>
    ${ridge("M0 145 Q80 81 175 135T340 111 Q370 80 440 97")}
    ${ridge("M0 177 Q75 175 147 155T274 152 Q366 182 440 125")}
  </svg>`;
}

function renderAnnual() {
  const en = state.language === "en";
  const now = new Date(Date.now() + 8 * 3600000);
  const year = now.getUTCFullYear() - 1;
  panel.innerHTML = `<div class="collection-view demo-report">
    <div class="collection-heading">
      ${choiceRow(en ? [year, "Past year"] : [year + " 年", "最近一年"], state.reportRange, en ? "Period" : "时间范围")}
      ${choiceRow(en ? ["Personal", "With Lin", "Group"] : ["个人年报", "双人年报", "群聊年报"], state.reportMode, translation("annual"))}
    </div>
    <div class="demo-report-body"></div>
  </div>`;
  function renderReport() {
    const mode = state.reportMode;
    const data = [
      [1346, 978, 1210, 1545, 2280, 1348, 1554, 2055, 1872, 2643, 1316, 1531],
      [245, 358, 485, 293, 257, 418, 602, 537, 354, 456, 316, 512],
      [910, 271, 386, 416, 576, 912, 327, 515, 986, 1302, 762, 330],
    ][mode];
    const first = state.reportRange ? now.getUTCMonth() : 0;
    const monthNumber = (i) => (first + i) % 12;
    const months = data.slice();
    if (state.reportRange) {
      // Split the current month into two partial months in this fictional sample.
      const days = new Date(Date.UTC(year + 1, first + 1, 0)).getUTCDate();
      const elapsed = (now.getUTCDate() - 1 + now.getUTCHours() / 24) / days;
      const thisYear = data.map((n,i) => Math.round(n * [1.18, .84, 1.29][i % 3]));
      months.splice(0, first);
      months[0] = Math.round(data[first] * (1 - elapsed));
      months.push(...thisYear.slice(0, first), Math.round(thisYear[first] * elapsed));
    }
    const count = (n) => n.toLocaleString("en-US");
    const peak = Math.max(...months);
    const label = (i) => {
      const m = monthNumber(i);
      const y = year + Math.floor((first + i) / 12);
      const name = en ? "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[m] + " " + y : `${y} 年 ${m + 1} 月`;
      return `${name} · ${count(months[i])} ${en ? "messages" : "条消息"}`;
    };
    const period = en
      ? ["You chatted on 328 days", "You and Lin chatted on 182 days", "26 friends joined the conversation"][mode]
      : ["这一年，聊了 328 天", "你和林间聊了 182 天", "群里有 26 位朋友发过言"][mode];
    panel.querySelector(".demo-report-body").innerHTML = `
      <div class="demo-report-cover">
        ${demoHills()}<span>${period}</span>
        <strong>${count(months.reduce((sum, n) => sum + n, 0))}</strong>
        <small>${en ? "messages exchanged" : "条往来消息"}</small>
      </div>
      <div class="demo-months">
        <div><strong>${en ? "Monthly messages" : "每月消息量"}</strong><output></output></div>
        <div class="demo-bars">${months.map((total, i) => `
          <button type="button" aria-label="${label(i)}" style="--amount:${total / peak}">
            <i></i><span>${monthNumber(i) + 1}</span>
          </button>`).join("")}
        </div>
      </div>`;
    const bars = panel.querySelectorAll(".demo-bars button");
    const selectMonth = (i) => {
      panel.querySelector("output").textContent = label(i);
      bars.forEach((item, k) => item.setAttribute("aria-pressed", String(i === k)));
    };
    bars.forEach((item, i) => { item.onclick = () => selectMonth(i); });
    selectMonth(months.indexOf(peak));
  }
  const [ranges, modes] = panel.querySelectorAll(".demo-choices");
  onChoice((i) => { state.reportRange = i; renderReport(); }, ranges);
  onChoice((i) => { state.reportMode = i; renderReport(); }, modes);
  renderReport();
}

function renderPlugins() {
  const en = state.language === "en";
  const wave = [6,10,7,14,20,11,8,13,24,38,22,12,13,19,28,42,62,47,27,36,22,13,8,10,26,44,34,21,15,19,29,46,70,54,30,20,34,24,12,9,14,21,13,7,10,6];
  const annualTitle = en ? "Year in review" : "个人与双人年报";
  const voiceTitle = en ? "Speech to text" : "语音转文字";
  const toggleLabel = () => state.annualEnabled ? (en ? "Enabled" : "已启用") : (en ? "Disabled" : "已停用");
  panel.innerHTML = `<div class="collection-view demo-plugins">
    <div class="collection-heading"><h3>${translation("plugins")}</h3></div>
    <div class="demo-plugin-list">
      <article>
        <header><span>${document.querySelector("#tab-annual svg").outerHTML}</span>
          <div><strong>${annualTitle}</strong><small>${en ? "Built in · Updated with Moect" : "内置 · 随软件更新"}</small></div>
          <svg class="demo-plugin-wave" viewBox="0 0 246 84" aria-hidden="true">
            <g fill="none" stroke="currentColor" stroke-linecap="round">
              <path d="M23 69H223" stroke-dasharray="1 9" stroke-width="3" opacity=".55"/>
              <path d="M0 52C36 54 43 27 68 27S102 58 128 58S165 34 191 34S220 52 246 50" stroke-width="3" opacity=".54"/>
              <path d="M0 67C31 66 40 46 65 46S96 53 115 39S137 14 158 14S188 57 246 27" stroke-width="4"/>
            </g>
            <circle cx="68" cy="27" r="5" opacity=".72"/><circle cx="128" cy="58" r="4" opacity=".72"/>
            <circle cx="158" cy="14" r="12" opacity=".2"/><circle cx="158" cy="14" r="6"/>
          </svg>
        </header>
        <p>${en ? "Enable the Year tab to see last year or the past year, on your own or with a friend." : "开启后，侧栏会出现「年报」。你可以回顾上一年，也可以从今天往前看最近一年。"}</p>
        <button type="button" class="demo-toggle" role="switch" aria-checked="${state.annualEnabled}" aria-label="${annualTitle}"><i></i><span>${toggleLabel()}</span></button>
      </article>
      <article>
        <header><span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4"/></svg></span>
          <div><strong>${voiceTitle}</strong><small>${en ? "Optional · SenseVoice Small" : "可选安装 · SenseVoice Small"}</small></div>
          <svg class="demo-plugin-wave" viewBox="0 0 276 80" aria-hidden="true">
            ${wave.map((h,i) => `<rect x="${i*6}" y="${40-h/2}" width="3" height="${h}" rx="1.5"/>`).join("")}
          </svg>
        </header>
        <p>${en ? "Transcribe voice messages in chats and favorites on your computer. Exports with many voice messages may take longer." : "在本机将会话和收藏中的语音转成文字。语音较多时，导出时间会相应增加。"}</p>
        <details><summary>${en ? "See a transcript" : "查看转写示例"}${icon("chevron")}</summary>
          <p>${en ? "4 s · Let’s take the last train home. We can watch the sunset on the way." : "4″ · 我们坐末班车回去吧，路上正好能看晚霞。"}</p>
        </details>
      </article>
    </div>
    <p class="collection-note">${en ? "Preview only. Nothing is downloaded or installed." : "这里只是演示，不会下载或安装插件。"}</p>
  </div>`;
  const transcript = panel.querySelector("details");
  transcript.ontoggle = () => {
    if (transcript.open) transcript.scrollIntoView({block: "nearest"});
  };
  const toggle = panel.querySelector(".demo-toggle");
  toggle.onclick = () => {
    state.annualEnabled = !state.annualEnabled;
    const annual = document.querySelector("#tab-annual");
    annual.hidden = !state.annualEnabled;
    if (!state.motionPaused && !reducedMotion.matches && !narrowScreen.matches) {
      const offset = annual.hidden ? 46 : -46;
      for (const tab of appWindow.querySelectorAll("[data-tab]:not([hidden])")) {
        tab.animate?.(
          tab === annual
            ? [{opacity: 0, transform: "scale(.88)"}, {opacity: 1, transform: "scale(1)"}]
            : [{transform: `translateY(${offset}px)`}, {transform: "none"}],
          {duration: 310, easing: "cubic-bezier(.2,.83,.3,1.15)"}
        );
      }
    }
    toggle.setAttribute("aria-checked", String(state.annualEnabled));
    toggle.querySelector("span").textContent = toggleLabel();
  };
}

function renderDemo() {
  document.querySelector("#app-page-title").textContent = translation(
    state.tab,
  );
  panel.setAttribute("aria-labelledby", `tab-${state.tab}`);
  appWindow.querySelectorAll("[data-tab]").forEach((button) => {
    const selected = button.dataset.tab === state.tab;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  const views = {
    sessions: renderSessions,
    moments: renderMoments,
    stickers: renderStickers,
    favorites: renderFavorites,
    annual: renderAnnual,
    plugins: renderPlugins,
  };
  views[state.tab]();
  if (!state.motionPaused && !reducedMotion.matches) {
    panel.firstElementChild.animate?.(
      [{opacity: .6, transform:"translateY(6px)"}, {opacity: 1, transform:"none"}],
      {duration: 280, easing:"cubic-bezier(.2,.85,.25,1)"}
    );
  }
}

appWindow.querySelectorAll("[data-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    state.tab = button.dataset.tab;
    renderDemo();
  });
  button.addEventListener("keydown", (event) => {
    const previousKeys = ["ArrowLeft", "ArrowUp"];
    const nextKeys = ["ArrowRight", "ArrowDown"];
    if (![...previousKeys, ...nextKeys, "Home", "End"].includes(event.key))
      return;
    event.preventDefault();
    const tabs = [...appWindow.querySelectorAll("[data-tab]:not([hidden])")];
    const index = tabs.indexOf(button);
    let destination =
      (index + (previousKeys.includes(event.key) ? -1 : 1) + tabs.length) %
      tabs.length;
    if (event.key === "Home") destination = 0;
    if (event.key === "End") destination = tabs.length - 1;
    state.tab = tabs[destination].dataset.tab;
    renderDemo();
    tabs[destination].focus();
  });
});

function updateTabOrientation() {
  document
    .querySelector(".app-tabs")
    .setAttribute(
      "aria-orientation",
      narrowScreen.matches ? "horizontal" : "vertical",
    );
  if (!narrowScreen.matches) {
    const search = panel.querySelector('.demo-find[aria-expanded="true"]');
    if (search) search.click();
    closeMobileMenu();
  }
}
narrowScreen.addEventListener("change", updateTabOrientation);
updateTabOrientation();

function setDemoTheme(theme) {
  state.demoTheme = theme;
  appWindow.dataset.demoTheme = theme;
  const toggle = document.querySelector("#demo-theme-toggle");
  toggle.setAttribute(
    "aria-label",
    demoText[state.language][theme === "dark" ? "themeLight" : "themeDark"],
  );
  toggle.innerHTML = icon(theme === "dark" ? "sun" : "moon");
  savePreference("moect-demo-theme", theme);
}
let themeTransitionRunning = false;
document
  .querySelector("#demo-theme-toggle")
  .addEventListener("click", (event) => {
    if (themeTransitionRunning) return;
    const theme = state.demoTheme === "dark" ? "light" : "dark";
    if (
      !document.startViewTransition ||
      reducedMotion.matches ||
      state.motionPaused
    ) {
      setDemoTheme(theme);
      return;
    }
    themeTransitionRunning = true;
    appWindow.classList.add("theme-revealing");
    const bounds = appWindow.getBoundingClientRect();
    const button = event.currentTarget.getBoundingClientRect();
    const x = button.left + button.width / 2 - bounds.left;
    const y = button.top + button.height / 2 - bounds.top;
    const radius = Math.hypot(
      Math.max(x, bounds.width - x),
      Math.max(y, bounds.height - y),
    );
    const transition = document.startViewTransition(() => setDemoTheme(theme));
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 1080,
            easing: "cubic-bezier(.65,0,.35,1)",
            pseudoElement: "::view-transition-new(moect-app)",
            fill: "both",
          },
        );
      })
      .catch(() => setDemoTheme(theme));
    transition.finished
      .catch(() => {})
      .finally(() => {
        themeTransitionRunning = false;
        appWindow.classList.remove("theme-revealing");
      });
  });

const accentNamesEnglish = [
  "Iris", "Sky", "Celadon", "Pine", "Chestnut", "Rose", "Vermilion", "Slate",
];
const isPressed = (button) => button.getAttribute("aria-pressed") === "true";
const swatches = [...document.querySelectorAll("[data-accent]")];
function selectAccent(button) {
  const { accent, light } = button.dataset;
  document.documentElement.style.setProperty("--accent", accent);
  document.documentElement.style.setProperty("--accent-light", light);
  swatches.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  document.querySelector("#accent-label").textContent =
    `${demoText[state.language].accent} · ${button.getAttribute("aria-label")}`;
}
swatches.forEach((button) => button.addEventListener("click", () => selectAccent(button)));

const formatGuide = {
  HTML: ["index.html", "像翻聊天窗口一样离线阅读，能搜索、按时间筛选和打印。", "Read offline in a browser. Search, filter by date or print."],
  JSON: ["messages.json", "保留每条消息的字段，便于导入其他工具分析。", "Keep structured message fields for use in other tools."],
  TXT: ["messages.txt", "用记事本就能打开，方便复制和查找文字。", "Open in a text editor to find and copy messages."],
  CSV: ["messages.csv", "把消息按行排列，方便导入表格软件。", "Import one message per row into a spreadsheet."],
  JSONL: ["messages.jsonl", "每行一条消息，适合用脚本分批处理长会话。", "Process long chats one record at a time with a script."],
  MD: ["messages.md", "把对话和附件链接放进 Markdown 笔记。", "Keep conversations and attachment links in Markdown notes."],
  XLSX: ["messages.xlsx", "在 Excel 里按时间、发送人或消息类型筛选。", "Filter by date, sender or message type in Excel."],
  SQLite: ["chatlog.db", "把会话保存为本地数据库，也可导入 Chatlog Web。", "Query a local database or import it into Chatlog Web."],
};
const formats = [...document.querySelectorAll("#format-options button")];
function selectFormat(button) {
  const [name, zh, en] = formatGuide[button.textContent];
  formats.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  const result = document.querySelector(".format-result");
  result.querySelector("strong").textContent = name;
  result.querySelector("p").textContent = state.language === "en" ? en : zh;
  if (!reducedMotion.matches && !state.motionPaused)
    result.animate?.([{ opacity: 0.4, transform: "translateY(5px)" }, {opacity: 1, transform: "none"}], {duration: 230, easing: "ease-out"});
}
formats.forEach((button) => button.addEventListener("click", () => selectFormat(button)));

function updateMotion() {
  document.body.classList.toggle(
    "motion-paused",
    state.motionPaused || reducedMotion.matches,
  );
  const button = document.querySelector("#motion-toggle");
  button.setAttribute("aria-pressed", String(state.motionPaused));
  button.querySelector("span").textContent = translation(
    state.motionPaused ? "resumeMotion" : "pauseMotion",
  );
  button
    .querySelector("use")
    .setAttribute("href", state.motionPaused ? "#i-play" : "#i-pause");
  button.hidden = reducedMotion.matches;
}
document.querySelector("#motion-toggle").addEventListener("click", () => {
  state.motionPaused = !state.motionPaused;
  savePreference("moect-motion-paused", String(state.motionPaused));
  updateMotion();
});
reducedMotion.addEventListener("change", updateMotion);

function setLanguage(language) {
  state.language = language;
  document.documentElement.lang = language === "en" ? "en" : "zh-CN";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translation(element.dataset.i18n);
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.language === language),
    );
  });
  document.title =
    language === "en"
      ? "Moect · Keep the little things"
      : "Moect · 把日常，好好留下来";
  const labels =
    language === "en"
      ? {
          ".mobile-menu-toggle": "Toggle navigation",
          "#download-toggle": "More download options",
          "#demo-panel": "Interactive demo panel",
          ".app-window": "Interactive Moect preview with fictional data",
          ".desktop-nav": "Primary navigation",
          "#mobile-nav": "Mobile navigation",
          ".app-tabs": "Demo categories",
          ".accent-picker": "Preview accent colors",
          ".gallery-tabs": "App screenshots",
          "[data-copy]": "Copy Git clone command",
          "#gallery-dialog .dialog-close": "Close screenshot preview",
          "#support-dialog .dialog-close": "Close support dialog",
        }
      : {
          ".mobile-menu-toggle": "展开或收起导航",
          "#download-toggle": "其他下载选项",
          "#demo-panel": "交互演示面板",
          ".app-window": "Moect 交互演示，所有数据均为虚构",
          ".desktop-nav": "主导航",
          "#mobile-nav": "手机导航",
          ".app-tabs": "演示分类",
          ".accent-picker": "预览主题色",
          ".gallery-tabs": "软件截图",
          "[data-copy]": "复制 Git 克隆命令",
          "#gallery-dialog .dialog-close": "关闭截图预览",
          "#support-dialog .dialog-close": "关闭支持窗口",
        };
  Object.entries(labels).forEach(([selector, label]) =>
    document.querySelector(selector).setAttribute("aria-label", label),
  );
  swatches.forEach((button, index) => {
    button.setAttribute(
      "aria-label",
      language === "en" ? accentNamesEnglish[index] : button.dataset.accentName,
    );
  });
  selectAccent(swatches.find(isPressed));
  selectFormat(formats.find(isPressed));
  renderDemo();
  setDemoTheme(state.demoTheme);
  updateMotion();
  savePreference("moect-site-language", language);
}
document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      showToast(demoText[state.language].copied);
    } catch {
      showToast(demoText[state.language].copyFailed);
    }
  });
});

const gallery = document.querySelector("#gallery-dialog");
document
  .querySelector("#show-screenshots")
  .addEventListener("click", () => {
    const current = { sessions: 1, moments: 4, annual: 5, plugins: 6 };
    showScreen(galleryTabs[(current[state.tab] || 1) - 1]);
    gallery.showModal();
  });
document
  .querySelector("#support-button")
  .addEventListener("click", () =>
    document.querySelector("#support-dialog").showModal(),
  );
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog
    .querySelector(".dialog-close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    const outside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;
    if (event.target === dialog && outside) dialog.close();
  });
});
const galleryTabs = [...gallery.querySelectorAll("[data-gallery]")];
const galleryImage = gallery.querySelector("img");
const zoom = gallery.querySelector("#gallery-zoom");
const frame = gallery.querySelector(".gallery-frame");
function setZoom(open) {
  zoom.setAttribute("aria-pressed", String(open));
  zoom.setAttribute("aria-label", state.language === "en"
    ? (open ? "Fit screenshot" : "Enlarge screenshot")
    : (open ? "还原截图" : "放大截图"));
  if (!open) frame.scrollTo(0, 0);
}
function showScreen(button) {
  setZoom(false);
  const number = button.dataset.gallery;
  galleryImage.src = `assets/features-${number}.webp?v=220`;
  galleryImage.alt = `${translation("screenshotsTitle")} · ${button.textContent}`;
  galleryTabs.forEach((tab) => tab.setAttribute("aria-pressed", String(tab === button)));
}
galleryTabs.forEach((tab) => tab.addEventListener("click", () => showScreen(tab)));
gallery.addEventListener("keydown", (event) => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key) || isPressed(zoom)) return;
  event.preventDefault();
  const index = galleryTabs.findIndex(isPressed);
  const step = event.key === "ArrowRight" ? 1 : -1;
  const tab = galleryTabs[(index + step + galleryTabs.length) % galleryTabs.length];
  showScreen(tab);
  tab.focus({preventScroll: true});
});
zoom.addEventListener("click", (event) => {
  const rect = galleryImage.getBoundingClientRect();
  const x = event.detail ? (event.clientX - rect.left) / rect.width : 0.5;
  const y = event.detail ? (event.clientY - rect.top) / rect.height : 0.5;
  const open = !isPressed(zoom);
  setZoom(open);
  if (open) frame.scrollTo(x * zoom.offsetWidth - frame.clientWidth / 2, y * zoom.offsetHeight - frame.clientHeight / 2);
});

async function exportSample() {
  const { conversation, language, demoTheme } = state;
  const chat = conversations.find((item) => item.id === conversation);
  const detail = chat[language];
  const rows = chat.messages[language];
  const en = language === "en";
  const dark = demoTheme === "dark";
  const swatch = document.querySelector('[data-accent][aria-pressed="true"]')?.dataset;
  const color = dark ? swatch?.accent : swatch?.light;
  const accent = /^#[\da-f]{6}$/i.test(color) ? color : dark ? "#cdbbff" : "#7056c4";
  const title = escapeHtml(detail.name);
  const alt = en ? "Sunset in the mountains" : "山间日落";
  let image = "";
  if (rows.some((row) => row.image)) {
    // Embed the same local illustration so the download never needs a connection.
    try {
      const response = await fetch("assets/dusk.webp", { mode: "same-origin", cache: "force-cache" });
      const blob = await response.blob();
      if (response.ok) {
        const reader = new FileReader();
        image = await new Promise((resolve) => {
          reader.onloadend = () => resolve(reader.result || "");
          reader.readAsDataURL(blob.slice(0, blob.size, "image/webp"));
        });
      }
    } catch { /* Keep the image description if the local asset is unavailable. */ }
  }

  const messages = rows.map((message) => {
    const sender = message.me ? (en ? "Me" : "我") : detail.sender;
    const content = message.image && image
      ? `<img src="${image}" alt="${alt}">`
      : `<p>${message.image ? "[" + alt + "]" : escapeHtml(message.text)}</p>`;
    return `<article${message.me ? ' class="me"' : ""}><b aria-hidden="true">${escapeHtml(sender[0])}</b>
      <div><small>${escapeHtml(sender)}</small>${content}</div></article>`;
  }).join("");
  const html = `<!doctype html>
<html lang="${en ? "en" : "zh-CN"}">
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none';img-src data:;style-src 'unsafe-inline';script-src 'unsafe-inline';base-uri 'none'">
<title>${title} · Moect</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.65 system-ui,sans-serif;
 color-scheme:${dark ? "dark" : "light"};--accent:${accent};--bg:${dark ? "#141218" : "#f7f5fb"};--ink:${dark ? "#e9e0ef" : "#1d1b20"};
 --card:color-mix(in srgb,var(--bg),var(--accent) 5%);--line:color-mix(in srgb,var(--accent) 20%,transparent)}
details,main{border:1px solid var(--line);background:var(--card);border-radius:22px;padding:20px}
details{position:sticky;top:0;z-index:1;border-radius:0 0 22px 22px;max-height:60vh;overflow:auto;box-shadow:0 6px 28px #1710290a}
summary{display:flex;align-items:center;gap:12px;cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}
summary:before{content:"Moect";font-weight:700;color:var(--accent)}
summary:after{content:"";width:7px;height:7px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);margin-left:auto}
details[open] summary:after{transform:rotate(225deg)}
nav{display:flex;flex-wrap:wrap;gap:10px;padding-top:12px}
input,button{border:1px solid var(--line);background:var(--bg);color:inherit;accent-color:var(--accent);border-radius:30px;padding:10px 14px;font:inherit;font-size:13px}
button{cursor:pointer;color:var(--accent)}input:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
input{min-width:0;flex:1 0 160px}
output,small,footer{font-size:12px;color:color-mix(in srgb,var(--ink) 72%,transparent)}
main{max-width:704px;margin:18px auto;overflow-wrap:anywhere}
footer{text-align:center;margin:15px auto}
article{display:flex;gap:10px;margin:0 0 24px;break-inside:avoid}
article[hidden],h1{display:none}
article>div{max-width:80%}
b{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--line)}
p,img{display:block;margin:4px 0 0;background:var(--bg);border:1px solid var(--line);border-radius:5px 16px 16px;padding:10px 15px;white-space:pre-wrap}
img{width:390px;max-width:100%;padding:0}
.me{flex-direction:row-reverse;text-align:right}
.me p{background:var(--line);border-radius:16px 5px 16px 16px;text-align:left}
@media screen and (min-width:1240px){
 body{max-width:1040px;margin:clamp(16px,5vh,48px) auto}
 details{position:fixed;width:312px;border-radius:22px;top:clamp(16px,5vh,48px);max-height:90vh}
 details:not([open]){width:146px}
 details:not([open]) summary strong{display:none}
 nav{display:grid} main{margin:0 auto}
 details[open]+main{margin-right:0}
}
@media print{
 details{display:none}h1{display:block;font-size:18px}body{color:#111;--card:white;--ink:#111;--bg:white;--line:#ccc}
 main{border:none;margin:0 auto;padding:0}
}
</style>
<details open><summary><strong>${title}</strong></summary>
<nav><input type="search" aria-label="${en ? "Search messages or senders" : "搜索消息或发送者"}" placeholder="${en ? "Search messages or senders" : "搜索消息或发送者"}">
<button type="button">${en ? "Print / Save PDF" : "打印 / 保存 PDF"}</button></nav>
<output></output></details>
<main><h1>${title}</h1>${messages}
<footer>Moect · ${en ? "Fictional demo conversation" : "虚构会话示例"} · 2026 / 10 / 30</footer></main>
<script>
const input=document.querySelector("input"),rows=document.querySelectorAll("article");
function search(){
  const query=input.value.trim().toLowerCase();
  let count=0;
  for(const row of rows){
    const text=row.querySelector("div").textContent+(row.querySelector("img")?.alt||"");
    row.hidden=!text.toLowerCase().includes(query);
    if(!row.hidden)count++;
  }
  document.querySelector("output").textContent=${en ? '"Messages · "' : '"消息 · "'}+count+" / "+rows.length;
}
input.oninput=search;
document.querySelector("button").onclick=()=>window.print();
search();
</script></html>`;

  const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = en ? "Moect-sample-archive.html" : "Moect-示例归档.html";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  showToast(demoText[language].downloadReady);
}

if ("IntersectionObserver" in window && !reducedMotion.matches && !state.motionPaused) {
  document.documentElement.classList.add("js-motion");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  document
    .querySelectorAll(".reveal")
    .forEach((element) => observer.observe(element));
}

setLanguage(state.language);
