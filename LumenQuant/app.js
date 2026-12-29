/* LumenQuant • December 2026. Adapted from the Moect website by mofan6, GPL-3.0. See CREDITS.md. */
"use strict";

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

const downloadToggle = document.querySelector("#download-toggle");
const downloadMenu = document.querySelector("#download-menu");
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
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

const byId = id => document.getElementById(id);
const tabs = [...document.querySelectorAll('[role="tab"]')];
const product = byId("product");
const viewer = byId("viewer");
const zoom = byId("zoom");
const themeButton = byId("demo-theme-toggle");
const motionButton = byId("motion");
let english = readPreference("lq-language") === "en";
let paused = readPreference("lq-pause") === "yes";
let light = readPreference("lq-theme") === "light";
let page = 0;
const canAnimate = () => !reducedMotion.matches && !paused;
const translate = (zh, en) => english ? en : zh;
const icon = (button, name) => button.querySelector("use").setAttribute("href", "#i-" + name);
function label(button, text) {
  button.title = text;
  button.setAttribute("aria-label", text);
}

downloadMenu.addEventListener("click", () => setDownloadMenu(false));
document.addEventListener("focusin", event => {
  if (!event.target.closest(".download-wrap")) setDownloadMenu(false);
  if (!event.target.closest(".site-header")) closeMobileMenu();
});
matchMedia("(max-width: 850px)").addEventListener("change", closeMobileMenu);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, {rootMargin: "0px 0px 30px"});
document.querySelectorAll(".reveal").forEach(section => observer.observe(section));

function setMotion() {
  document.body.classList.toggle("motion-paused", !canAnimate());
  document.body.classList.toggle("js-motion", canAnimate());
  motionButton.hidden = reducedMotion.matches;
  motionButton.setAttribute("aria-pressed", String(paused));
  icon(motionButton, paused ? "play" : "pause");
  label(motionButton, paused ? translate("继续动效","Resume motion") : translate("暂停动效","Pause motion"));
}
motionButton.addEventListener("click", () => {
  paused = !paused;
  savePreference("lq-pause", paused ? "yes" : "no");
  setMotion();
});
reducedMotion.addEventListener("change", setMotion);

function picture(index, isLight) {
  return "assets/" + tabs[index].dataset.page + (isLight ? "-light" : "-dark") + ".png";
}
function renderPreview() {
  const tab = tabs[page];
  const name = tab.textContent.trim();
  const src = picture(page, light);
  tabs.forEach((button,index) => {
    button.setAttribute("aria-selected", String(index === page));
    button.tabIndex = index === page ? 0 : -1;
  });
  byId("screen").setAttribute("aria-labelledby", tab.id);
  byId("caption").textContent = english ? tab.dataset.captionEn : tab.dataset.caption;
  if (product.getAttribute("src") !== src) product.src = src;
  product.alt = name + translate(" · 历史界面截图"," · Historical screenshot");
  icon(themeButton, light ? "moon" : "sun");
  label(themeButton, light ? translate("预览深色界面","Preview dark mode") : translate("预览浅色界面","Preview light mode"));
  themeButton.setAttribute("aria-pressed", String(light));
  if (viewer.open) {
    byId("viewer-title").textContent = name + "   " + (page+1) + " / " + tabs.length;
    zoom.firstElementChild.src = src;
    zoom.firstElementChild.alt = product.alt;
    zoom.setAttribute("aria-pressed","false");
    zoom.parentElement.scrollTo(0,0);
  }
}
function selectPage(index, focus = false) {
  const previous = page;
  page = (index + tabs.length) % tabs.length;
  renderPreview();
  if (focus) tabs[page].focus({preventScroll: true});
  if (canAnimate() && page !== previous && !viewer.open) {
    product.animate([{opacity:.65,transform:"scale(.993)"},{opacity:1,transform:"none"}],
                    {duration:350,easing:"cubic-bezier(.22,.72,.23,1)"});
  }
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectPage(index));
  tab.addEventListener("keydown", event => {
    const destinations = {ArrowRight:index+1, ArrowLeft:index-1, Home:0, End:tabs.length-1};
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    selectPage(destinations[event.key], true);
  });
});
document.querySelectorAll("[data-jump]").forEach(link => {
  link.addEventListener("click", () => selectPage(tabs.findIndex(tab => tab.dataset.page === link.dataset.jump)));
});

// Decode first so the circular transition reveals the new image even on a slow connection.
let switching = false;
themeButton.addEventListener("click", async () => {
  if (switching) return;
  switching = true;
  const next = !light;
  const target = page;
  const buffer = new Image();
  buffer.src = picture(target,next);
  const apply = () => {
    light = next;
    savePreference("lq-theme",light ? "light" : "dark");
    renderPreview();
  };
  try {
    await buffer.decode();
    if (page !== target || viewer.open) return;
    if (!document.startViewTransition || !canAnimate()) return apply();
    const screen = byId("screen").getBoundingClientRect();
    const button = themeButton.getBoundingClientRect();
    const x = button.left + button.width/2 - screen.left;
    const y = button.top + button.height/2 - screen.top;
    const radius = Math.hypot(Math.max(x,screen.width-x),Math.max(y,screen.height-y));
    const transition = document.startViewTransition(apply);
    await transition.ready;
    document.documentElement.animate({
      clipPath:["circle(0px at "+x+"px "+y+"px)", "circle("+radius+"px at "+x+"px "+y+"px)"]
    },{duration:920,easing:"cubic-bezier(.65,0,.35,1)",pseudoElement:"::view-transition-new(lumen-app)",fill:"both"});
    await transition.finished;
  } catch {
    if (buffer.naturalWidth) apply();
    else byId("caption").textContent = translate("图片未能载入，请重试。","Image unavailable. Please try again.");
  } finally {
    switching = false;
  }
});
function expand() {
  viewer.showModal();
  renderPreview();
}
byId("expand").addEventListener("click",expand);
byId("preview").addEventListener("click",expand);
byId("close").addEventListener("click", () => viewer.close());
byId("prev").addEventListener("click", () => selectPage(page-1));
byId("next").addEventListener("click", () => selectPage(page+1));
viewer.addEventListener("keydown", event => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  selectPage(page + (event.key === "ArrowLeft" ? -1 : 1));
});
viewer.addEventListener("click",event => {
  if (event.target === viewer) viewer.close();
});
zoom.addEventListener("click",event => {
  const box = zoom.getBoundingClientRect();
  const x = event.detail ? (event.clientX-box.left)/box.width : .5;
  const y = event.detail ? (event.clientY-box.top)/box.height : .5;
  const full = zoom.getAttribute("aria-pressed") !== "true";
  zoom.setAttribute("aria-pressed", String(full));
  const area = zoom.parentElement;
  if (full) area.scrollTo(zoom.offsetWidth*x-area.clientWidth/2,zoom.offsetHeight*y-area.clientHeight/2);
  else area.scrollTo(0,0);
});

// Held-out shortlist means after delayed exits, matching validation.html.
const periods = [
  ["08-24",.02237901], ["09-01",.036049], ["09-09",-.00499474], ["09-17",-.02203361],
  ["09-28",-.03758927], ["10-13",-.05281235], ["10-21",-.02717622], ["10-29",.04234455],
  ["11-06",-.05246491], ["11-16",.01533523], ["11-24",.20024666], ["12-02",-.09090703]
];
const best = Math.max(...periods.map(p => p[1]));
const percent = value => (value < 0 ? "−" : "+") + (Math.abs(value)*100).toFixed(2) + "%";
const omit = byId("omit");
let omitted = false;
let selected = periods.findIndex(p => p[1] === best);
const bars = periods.map(([date, value],index) => {
  const button = document.createElement("button");
  button.classList.toggle("negative", value < 0);
  button.style.setProperty("--h", Math.abs(value)/best*63+"%");
  label(button, "2026-"+date+" · "+percent(value));
  const select = () => {
    selected = index;
    renderTest();
  };
  button.addEventListener("click", select);
  button.addEventListener("focus", select);
  button.addEventListener("mouseenter", select);
  byId("bars").append(button);
  return button;
});
function renderTest() {
  const values = periods.map(item => item[1]).filter(value => !omitted || value !== best);
  const mean = values.reduce((s,v) => s+v,0)/values.length;
  const [date,value] = periods[selected];
  omit.setAttribute("aria-pressed", String(omitted));
  byId("mean").textContent = percent(mean);
  byId("mean").classList.toggle("negative", mean < 0);
  const wins = values.filter(v => v > 0).length;
  byId("count").textContent = wins+" / "+values.length+translate(" 期盈利"," positive");
  byId("period-label").textContent = date + "  ·  " + percent(value) +
    (omitted && value === best ? translate("（已剔除）"," (excluded)") : "");
  bars.forEach((item,index) => {
    item.setAttribute("aria-pressed", String(index===selected));
    item.classList.toggle("omitted",omitted && periods[index][1]===best);
  });
}
omit.addEventListener("click", () => {
  omitted = !omitted;
  selected = periods.findIndex(p => p[1] === best);
  renderTest();
});

const strings = [...document.querySelectorAll("[data-en]")].map(node => [node,node.textContent]);
const labels = [...document.querySelectorAll("[data-label]")].map(node => [node,node.getAttribute("aria-label")]);
const languages = [...document.querySelectorAll("[data-language]")];
function renderLanguage() {
  document.documentElement.lang = english ? "en" : "zh-CN";
  document.title = translate("澄明量化 LumenQuant · 看清行情，验证想法","LumenQuant · Research China’s A-share market");
  strings.forEach(([node,text]) => node.textContent = translate(text,node.dataset.en));
  labels.forEach(([node,text]) => label(node,translate(text,node.dataset.label)));
  languages.forEach(node => node.setAttribute("aria-pressed", String(node.dataset.language === (english ? "en" : "zh"))));
  setMotion();
  renderPreview();
  renderTest();
}
languages.forEach(node => node.addEventListener("click", () => {
  english = node.dataset.language === "en";
  savePreference("lq-language",node.dataset.language);
  renderLanguage();
}));
renderLanguage();
