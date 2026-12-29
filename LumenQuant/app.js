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
  return "assets/" + tabs[index].dataset.page + (isLight ? "-light" : "-dark") + ".png?v=100";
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

// Closing equity in fen from the bundled development replays. No live prices.
const closes = [["2025-10-14",10000000,10000000,10000000,10000000],["2025-10-15",10004321,10004321,10003440,10003440],["2025-10-16",9991121,9991121,9990240,9990240],["2025-10-17",9964721,9964721,9963840,9963840],["2025-10-20",9981921,9981921,9981040,9981040],["2025-10-21",9996121,9996121,9995240,9995240],["2025-10-22",10000521,10000521,9999640,9999640],["2025-10-23",10008521,10008521,10007640,10007640],["2025-10-24",10029721,10029721,10028840,10028840],["2025-10-27",10023370,10027731,10021487,10025857],["2025-10-28",10010267,10050271,10006252,10047109],["2025-10-29",9996843,10058736,9991844,10054584],["2025-10-30",9931623,10014602,9926624,10010450],["2025-10-31",9942589,10028328,9936482,10024176],["2025-11-03",9923623,10017582,9916629,10013430],["2025-11-04",9857701,9959890,9850707,9955738],["2025-11-05",9862303,9951539,9855309,9945974],["2025-11-06",9877208,9958102,9868815,9951597],["2025-11-07",9898606,9983798,9887770,9977293],["2025-11-10",9887158,9982878,9876322,9976373],["2025-11-11",9876481,9971136,9865645,9963154],["2025-11-12",9844189,9948086,9833353,9939116],["2025-11-13",9902797,9954420,9890952,9945450],["2025-11-14",9859737,9932398,9846639,9923428],["2025-11-17",9857768,9931784,9844679,9922814],["2025-11-18",9859573,9923786,9845480,9914816],["2025-11-19",9799562,9896216,9785675,9885907],["2025-11-20",9779165,9882156,9763926,9871051],["2025-11-21",9692378,9846500,9677396,9835395],["2025-11-24",9706950,9845723,9689192,9832148],["2025-11-25",9713183,9846768,9694661,9832539],["2025-11-26",9698033,9858888,9678576,9843778],["2025-11-27",9717179,9885080,9697672,9869017],["2025-11-28",9744248,9915128,9724704,9898993],["2025-12-01",9766534,9980244,9747024,9963985],["2025-12-02",9791074,10001580,9770705,9985117],["2025-12-03",9759766,9975020,9739425,9958647],["2025-12-04",9718710,9938011,9698385,9920950],["2025-12-05",9730907,9947986,9707603,9929506],["2025-12-08",9799540,9976965,9774471,9957564],["2025-12-09",9764407,9958467,9738357,9937766],["2025-12-10",9763477,9962667,9736274,9941966],["2025-12-11",9743743,9953093,9716540,9931444],["2025-12-12",9757198,9948511,9729995,9925438],["2025-12-15",9742547,9926611,9715344,9903538],["2025-12-16",9712049,9921811,9684846,9898738],["2025-12-17",9716046,9918811,9687458,9895738],["2025-12-18",9721539,9921211,9692189,9898138],["2025-12-19",9725544,9924403,9696176,9899014],["2025-12-22",9707634,9931955,9677255,9905558],["2025-12-23",9702069,9932385,9671724,9906022],["2025-12-24",9732584,9999141,9702185,9972724],["2025-12-25",9775044,10068539,9744589,10042066],["2025-12-26",9746227,10035745,9714918,10009296],["2025-12-29",9778807,10011651,9747490,9985194],["2025-12-30",9778297,10011923,9746976,9983936],["2025-12-31",9746995,10009808,9714699,9980839],["2026-01-05",9747295,10074669,9714999,10045511],["2026-01-06",9766546,10084947,9732800,10054210],["2026-01-07",9782459,10082010,9747826,10050274],["2026-01-08",9794285,10073354,9758776,10041133],["2026-01-09",9824785,10111582,9789276,10079309],["2026-01-12",9848965,10119358,9812136,10087101],["2026-01-13",9851111,10088098,9813329,10055881],["2026-01-14",9872611,10100925,9834829,10068665],["2026-01-15",9883711,10089022,9845929,10055297],["2026-01-16",9890611,10109622,9852829,10075897],["2026-01-19",9929911,10116086,9892129,10081427],["2026-01-20",9928519,10121196,9889445,10085047],["2026-01-21",9907497,10100669,9866200,10063191],["2026-01-22",9959918,10085492,9916240,10047236],["2026-01-23",9961356,10082992,9916716,10044736],["2026-01-26",9916356,10052992,9871716,10014736],["2026-01-27",9884956,10014692,9840316,9976436],["2026-01-28",9827156,10041984,9782516,10002422],["2026-01-29",9794702,10016164,9748709,9974784],["2026-01-30",9840139,10043998,9793184,10000850],["2026-02-02",9823439,10006298,9776484,9963150],["2026-02-03",9869920,10023498,9821546,9980350],["2026-02-04",9866602,10012849,9816910,9968752],["2026-02-05",9847160,10014349,9796627,9970252],["2026-02-06",9863760,10040349,9813227,9996252],["2026-02-09",9899760,10042549,9849227,9998452],["2026-02-10",9904990,10044149,9853487,10000052],["2026-02-11",9886090,10043155,9834587,9997966],["2026-02-12",9886488,10026009,9833485,9979871],["2026-02-13",9884443,10031009,9830496,9984871],["2026-02-24",9897543,10054009,9843596,10007871],["2026-02-25",9924343,10063989,9870396,10015434],["2026-02-26",9937668,10046432,9882547,9996920],["2026-02-27",9973502,10054766,9917414,10004686],["2026-03-02",10025102,10007666,9969014,9957586],["2026-03-03",10003365,9968066,9945839,9917986],["2026-03-04",9980839,9947210,9921787,9895073],["2026-03-05",10013739,9956454,9954687,9902960],["2026-03-06",10070855,9988468,10010819,9932533],["2026-03-09",10082664,9954888,10021113,9899272],["2026-03-10",10167664,10013650,10103613,9956845],["2026-03-11",10135064,9984250,10072313,9928845],["2026-03-12",10091698,9968750,10028880,9912745],["2026-03-13",10081110,9997550,10017504,9939445],["2026-03-16",10111819,10091750,10045522,10030245],["2026-03-17",10089120,10016350,10022525,9956845],["2026-03-18",10192720,10044800,10124925,9984939],["2026-03-19",10142220,10002755,10076325,9939949],["2026-03-20",10204068,9987545,10135376,9922630],["2026-03-23",10197168,9978503,10128476,9912643],["2026-03-24",10222141,9978503,10152020,9912643],["2026-03-25",10222398,9976458,10151634,9909952],["2026-03-26",10227598,9975258,10156834,9908752],["2026-03-27",10224498,9973658,10153734,9907152],["2026-03-30",10213098,9971458,10142334,9904952],["2026-03-31",10203698,9966558,10132934,9900052],["2026-04-01",10207129,9979358,10135597,9912852],["2026-04-02",10200832,9976958,10128602,9910452],["2026-04-03",10198948,9971458,10125834,9904952],["2026-04-07",10240554,9965958,10166333,9899452],["2026-04-08",10272378,9970177,10197885,9902890],["2026-04-09",10264422,9970177,10189997,9902890],["2026-04-10",10260210,9970177,10185821,9902890],["2026-04-13",10272612,9970177,10198117,9902890],["2026-04-14",10279398,9961038,10204845,9893013],["2026-04-15",10288290,9951438,10213661,9883413],["2026-04-16",10297900,9996438,10222298,9928413],["2026-04-17",10328641,9990474,10252091,9921485],["2026-04-20",10353671,10000374,10276081,9931385],["2026-04-21",10268368,10012537,10189675,9942813],["2026-04-22",10226176,10015437,10146493,9945713],["2026-04-23",10140984,9975637,10060369,9905913],["2026-04-24",10159877,9969837,10076596,9900113],["2026-04-27",10310882,10000634,10226157,9929907],["2026-04-28",10272160,9989234,10187583,9918507],["2026-04-29",10204796,10008434,10115827,9937707],["2026-04-30",10273631,10034381,10183296,9962200],["2026-05-06",10302131,10042811,10211796,9969660],["2026-05-07",10334931,10115444,10244596,10011221],["2026-05-08",10484930,10120617,10393493,10017213],["2026-05-11",10562330,10236117,10470893,10128013],["2026-05-12",10524306,10268817,10429742,10124813],["2026-05-13",10531323,10305217,10433975,10171213],["2026-05-14",10540223,10313229,10442875,10170237],["2026-05-15",10474940,10338446,10376609,10192871],["2026-05-18",10423365,10276246,10323958,10133171],["2026-05-19",10474265,10319146,10374858,10173071],["2026-05-20",10470665,10380638,10371258,10261463],["2026-05-21",10311553,10324438,10209134,10227564],["2026-05-22",10448135,10386283,10344000,10265530],["2026-05-25",10361370,10337783,10256228,10220683],["2026-05-26",10254373,10271383,10149537,10142083],["2026-05-27",10247368,10269309,10140902,10145938],["2026-05-28",10341605,10278851,10232000,10166565],["2026-05-29",10173442,10201279,10063206,10088519],["2026-06-01",10200747,10184443,10087724,10068105],["2026-06-02",10355547,10156306,10242524,10056805],["2026-06-03",10369647,10223407,10256624,10057242],["2026-06-04",10343847,10219807,10230824,10065742],["2026-06-05",10320447,10238407,10207424,10053642],["2026-06-08",10272117,10221907,10157564,10035942],["2026-06-09",10278883,10222620,10163597,10046190],["2026-06-10",10275583,10223048,10160297,10046190],["2026-06-11",10268683,10221007,10153397,10046190],["2026-06-12",10268083,10209903,10152797,10046190],["2026-06-15",10280883,10213103,10165597,10049593],["2026-06-16",10286883,10214603,10171597,10051093],["2026-06-17",10278683,10219503,10163397,10055993],["2026-06-18",10260283,10214503,10144997,10050993],["2026-06-22",10230083,10234303,10114797,10070793],["2026-06-23",10229163,10221103,10112955,10057593],["2026-06-24",10240583,10230903,10123696,10067393],["2026-06-25",10243683,10201003,10126796,10037493],["2026-06-26",10217663,10200121,10100776,10046493],["2026-06-29",10186663,10183628,10069776,10044013],["2026-06-30",10185052,10219828,10067352,10044013],["2026-07-01",10170504,10259728,10067352,10044013],["2026-07-02",10150004,10307092,10067352,10044013],["2026-07-03",10147649,10266592,10067352,10013142],["2026-07-06",10130125,10150151,10049103,9877381],["2026-07-07",10125025,10133495,10044003,9870492],["2026-07-08",10099225,10073067,10018203,9867692],["2026-07-09",10089637,10085763,10007727,9867692],["2026-07-10",10089637,10040045,9951740,9867692],["2026-07-13",10089637,9895935,9920291,9867692],["2026-07-14",10089637,9888489,9927891,9844544],["2026-07-15",10074938,9888489,9923491,9841504],["2026-07-16",10084038,9888489,9883791,9841504],["2026-07-17",10078952,9888489,9867498,9841504],["2026-07-20",10078952,9888489,9867498,9841504],["2026-07-21",10078952,9906006,9867498,9858340],["2026-07-22",10078952,9947806,9867498,9900140],["2026-07-23",10078952,9933006,9867498,9885340],["2026-07-24",10072790,9925306,9860674,9876740],["2026-07-27",10074890,9932617,9862774,9883364],["2026-07-28",10076090,9928491,9863974,9878311],["2026-07-29",10085690,9919849,9873574,9868326],["2026-07-30",10086790,9880329,9874674,9827886],["2026-07-31",10128447,9991086,9915489,9936823],["2026-08-03",10133957,9867885,9920110,9814165],["2026-08-04",10108257,9922431,9894410,9866912],["2026-08-05",10185257,9954067,9971410,9898500],["2026-08-06",10214924,9934758,10000243,9879278],["2026-08-07",10242124,9958626,10027443,9901960],["2026-08-10",10301166,9951829,10085527,9894501],["2026-08-11",10204966,9959423,9989327,9902053],["2026-08-12",10223252,10001618,10006299,9943663],["2026-08-13",10197227,9991373,9978250,9932157],["2026-08-14",10161581,9993448,9941659,9933507],["2026-08-17",10182702,9990848,9961800,9930907],["2026-08-18",10158938,9987648,9937073,9927707],["2026-08-19",10041938,9990048,9820073,9930107],["2026-08-20",10065224,10000048,9842045,9940107],["2026-08-21",10051341,9990750,9826782,9929909],["2026-08-24",10039841,9986004,9815282,9924966],["2026-08-25",10055841,10006004,9813051,9943966],["2026-08-26",10061341,10007504,9813051,9945166],["2026-08-27",10063841,10012543,9813051,9948547],["2026-08-28",10064341,10005638,9813051,9940837],["2026-08-31",10061452,10007038,9878645,9941237],["2026-09-01",10061452,10006838,9856857,9940237],["2026-09-02",10061452,10000758,9833817,9933479],["2026-09-03",10061452,9990325,9824117,9923313],["2026-09-04",9996883,9978712,9734017,9910390],["2026-09-07",9967575,9981312,9772088,9912990],["2026-09-08",9959775,9999724,9788889,9930715],["2026-09-09",9958231,9981024,9777789,9912015],["2026-09-10",9958231,9967924,9772589,9898915],["2026-09-11",9958231,9935789,9741289,9865942],["2026-09-14",9958231,9973471,9738789,9902904],["2026-09-15",9958231,9961471,9732789,9890904],["2026-09-16",9965040,9957672,9734165,9885206],["2026-09-17",9961998,9954210,9734165,9881082],["2026-09-18",9982398,9957863,9739190,9883989],["2026-09-21",10011498,9969163,9736090,9895289],["2026-09-22",10064398,9954063,9732590,9880189],["2026-09-23",10081498,9988863,9728690,9914989],["2026-09-24",10102898,9996863,9713502,9922989],["2026-09-28",10090398,9924863,9692102,9850989],["2026-09-29",10099594,9914395,9691164,9838752],["2026-09-30",10099594,9910825,9691164,9834511],["2026-10-08",10099594,9896025,9691164,9819711],["2026-10-09",10099594,9868225,9691164,9791911],["2026-10-12",10099594,9882897,9691164,9805054],["2026-10-13",10099594,9871722,9691164,9792905],["2026-10-14",10098599,9847979,9689474,9768420],["2026-10-15",10088999,9792779,9679874,9713220],["2026-10-16",10084499,9801269,9675374,9720798],["2026-10-19",10080999,9806628,9671874,9725516],["2026-10-20",10085799,9816528,9676674,9735416],["2026-10-21",10073399,9812228,9664274,9731116],["2026-10-22",10073337,9799828,9663353,9718716],["2026-10-23",10139518,9808428,9663353,9727316],["2026-10-26",10108318,9797328,9663353,9716216],["2026-10-27",10111343,9787428,9663353,9706316],["2026-10-28",10111343,9794728,9663353,9713616],["2026-10-29",10111343,9786028,9663353,9704916],["2026-10-30",10103820,9784365,9655206,9702491],["2026-11-02",10110620,9789944,9662006,9707349],["2026-11-03",10092320,9797644,9643706,9715049],["2026-11-04",10091494,9805344,9642154,9722749],["2026-11-05",10081761,9809544,9642154,9726949],["2026-11-06",10067761,9810944,9642154,9728349],["2026-11-09",10078761,9805344,9642154,9722749],["2026-11-10",10123261,9799744,9637419,9717149],["2026-11-11",10132761,9796244,9634019,9713649],["2026-11-12",10122716,9791970,9640784,9700601],["2026-11-13",10145116,9787372,9650384,9702506],["2026-11-16",10177916,9806472,9662584,9722550],["2026-11-17",10121727,9805224,9663869,9715330],["2026-11-18",10091266,9803311,9662669,9712704],["2026-11-19",10090322,9803311,9666869,9712704],["2026-11-20",10088122,9796111,9668869,9705504],["2026-11-23",10087141,9790711,9666998,9700104],["2026-11-24",10080800,9776311,9662957,9685704],["2026-11-25",10088600,9773019,9666857,9681522],["2026-11-26",10077200,9761088,9661157,9668861],["2026-11-27",10088200,9768088,9666657,9675861],["2026-11-30",10085400,9775088,9665257,9682861],["2026-12-01",10081655,9781955,9662808,9688996],["2026-12-02",10080455,9758855,9661208,9665896],["2026-12-03",10083272,9754315,9661221,9660415],["2026-12-04",10083072,9751615,9661121,9657715],["2026-12-07",10080297,9763315,9658746,9669415],["2026-12-08",10080297,9762415,9655614,9668515],["2026-12-09",10080297,9766015,9658514,9672115],["2026-12-10",10080297,9767815,9657614,9673915],["2026-12-11",10081757,9768715,9658014,9674815],["2026-12-14",10083957,9763244,9661414,9668376],["2026-12-15",10084689,9762147,9654578,9666581],["2026-12-16",10070279,9757627,9641759,9661339],["2026-12-17",10053479,9755027,9626259,9658739],["2026-12-18",10064579,9756227,9640559,9659939],["2026-12-21",10044879,9749227,9620894,9652939],["2026-12-22",10063779,9762027,9640453,9665739],["2026-12-23",10073779,9767927,9666253,9671639],["2026-12-24",10071198,9762527,9663753,9666239],["2026-12-25",10085131,9764927,9696953,9668639]];
const fees = byId("fees");
const ruler = byId("session");
const plot = byId("comparison");
const cash = n => (n/100).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const low = Math.min(...closes.flatMap(row => row.slice(1))) - 45000;
const high = Math.max(...closes.flatMap(row => row.slice(1))) + 45000;
const xPosition = i => i * 600 / (closes.length - 1);
const yPosition = v => (high - v) * 196 / (high - low) + 10;
const reference = yPosition(10000000);
byId("origin").setAttribute("d","M0 "+reference+"H600");
function updateReadout() {
  const start = fees.getAttribute("aria-pressed") === "true" ? 3 : 1;
  const i = Number(ruler.value);
  const row = closes[i];
  const x = xPosition(i);
  byId("day").textContent = row[0];
  byId("cursor").setAttribute("d","M"+x+" 0V216");
  const a = row[start], b = row[start+1];
  const labelA = translate("按披露日","Disclosure");
  const labelB = translate("仅已收资料","Received");
  byId("equityA").textContent = "¥"+cash(a);
  byId("equityB").textContent = "¥"+cash(b);
  ruler.setAttribute("aria-valuetext",row[0]+" · "+labelA+" "+cash(a)+" · "+labelB+" "+cash(b));
  ["A","B"].forEach((key,j) => {
    const dot = byId("point"+key);
    dot.setAttribute("cx",x);
    dot.setAttribute("cy",yPosition(row[start+j]));
  });
}
function renderTest(){
  const start = fees.getAttribute("aria-pressed") === "true" ? 3 : 1;
  ["A","B"].forEach((key,j) => {
    byId("curve"+key).setAttribute("d",closes.map((v,k) =>
      (k ? "L" : "M")+xPosition(k).toFixed(2)+" "+yPosition(v[start+j]).toFixed(2)).join(""));
  });
  updateReadout();
}
fees.addEventListener("click",() => {
  fees.setAttribute("aria-pressed", String(fees.getAttribute("aria-pressed") !== "true"));
  renderTest();
});
ruler.addEventListener("input",updateReadout);
function inspectDay(event) {
  const box = plot.getBoundingClientRect();
  ruler.value = String(Math.round((event.clientX - box.left)/box.width*(closes.length-1)));
  updateReadout();
}
plot.addEventListener("pointerdown",event => {
  plot.setPointerCapture(event.pointerId);
  inspectDay(event);
});
plot.addEventListener("pointermove",event => {
  if (plot.hasPointerCapture(event.pointerId)) inspectDay(event);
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
