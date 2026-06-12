/* 春曉合奏：小小宮廷樂師 */
"use strict";

/* ============ 注音 ============ */
const ZY = {
  春:"ㄔㄨㄣ", 曉:"ㄒㄧㄠˇ", 合:"ㄏㄜˊ", 奏:"ㄗㄡˋ", 小:"ㄒㄧㄠˇ", 宮:"ㄍㄨㄥ", 廷:"ㄊㄧㄥˊ",
  樂:"ㄩㄝˋ", 師:"ㄕ", 日:"ㄖˋ", 雅:"ㄧㄚˇ", 集:"ㄐㄧˊ", 快:"ㄎㄨㄞˋ", 開:"ㄎㄞ", 始:"ㄕˇ",
  了:"˙ㄌㄜ", 們:"˙ㄇㄣ", 準:"ㄓㄨㄣˇ", 備:"ㄅㄟˋ", 請:"ㄑㄧㄥˇ", 你:"ㄋㄧˇ", 幫:"ㄅㄤ",
  找:"ㄓㄠˇ", 出:"ㄔㄨ", 器:"ㄑㄧˋ", 聽:"ㄊㄧㄥ", 聲:"ㄕㄥ", 音:"ㄧㄣ", 完:"ㄨㄢˊ",
  成:"ㄔㄥˊ", 曲:"ㄑㄩˇ", 遊:"ㄧㄡˊ", 戲:"ㄒㄧˋ", 第:"ㄉㄧˋ", 關:"ㄍㄨㄢ", 吹:"ㄔㄨㄟ",
  打:"ㄉㄚˇ", 的:"˙ㄉㄜ", 敲:"ㄑㄧㄠ", 提:"ㄊㄧˊ", 示:"ㄕˋ", 要:"ㄧㄠˋ", 用:"ㄩㄥˋ",
  嘴:"ㄗㄨㄟˇ", 巴:"˙ㄅㄚ", 氣:"ㄑㄧˋ", 手:"ㄕㄡˇ", 或:"ㄏㄨㄛˋ", 棒:"ㄅㄤˋ", 答:"ㄉㄚˊ",
  對:"ㄉㄨㄟˋ", 真:"ㄓㄣ", 好:"ㄏㄠˇ", 厲:"ㄌㄧˋ", 害:"ㄏㄞˋ", 想:"ㄒㄧㄤˇ", 仔:"ㄗˇ",
  細:"ㄒㄧˋ", 看:"ㄎㄢˋ", 喔:"ㄛ", 這:"ㄓㄜˋ", 是:"ㄕˋ", 哪:"ㄋㄚˇ", 種:"ㄓㄨㄥˇ",
  再:"ㄗㄞˋ", 一:"ㄧ", 次:"ㄘˋ", 沒:"ㄇㄟˊ", 係:"ㄒㄧˋ", 照:"ㄓㄠˋ", 順:"ㄕㄨㄣˋ",
  序:"ㄒㄩˋ", 點:"ㄉㄧㄢˇ", 按:"ㄢˋ", 鈕:"ㄋㄧㄡˇ", 輪:"ㄌㄨㄣˊ", 到:"ㄉㄠˋ", 太:"ㄊㄞˋ",
  恭:"ㄍㄨㄥ", 喜:"ㄒㄧˇ", 獲:"ㄏㄨㄛˋ", 得:"ㄉㄜˊ", 印:"ㄧㄣˋ", 章:"ㄓㄤ", 玩:"ㄨㄢˊ",
  鼓:"ㄍㄨˇ", 笛:"ㄉㄧˊ", 子:"˙ㄗ", 古:"ㄍㄨˇ", 琴:"ㄑㄧㄣˊ", 琵:"ㄆㄧˊ", 琶:"˙ㄆㄚ",
  跟:"ㄍㄣ", 著:"˙ㄓㄜ", 節:"ㄐㄧㄝˊ", 題:"ㄊㄧˊ", 共:"ㄍㄨㄥˋ", 耳:"ㄦˇ", 朵:"˙ㄉㄨㄛ",
  有:"ㄧㄡˇ", 還:"ㄏㄞˊ", 段:"ㄉㄨㄢˋ", 回:"ㄏㄨㄟˊ", 屋:"ㄨ",
  二:"ㄦˋ", 三:"ㄙㄢ", 可:"ㄎㄜˇ", 以:"ㄧˇ", 範:"ㄈㄢˋ"
};

// 單一個字的「字 + 右側直排注音」HTML(台灣課本式:
// 聲調在注音右側、輕聲點在上方)
function zChar(ch, zy) {
  let dot = "", tone = "";
  if (zy.startsWith("˙")) { dot = "˙"; zy = zy.slice(1); }
  const last = zy[zy.length - 1];
  if ("ˊˇˋ".includes(last)) { tone = last; zy = zy.slice(0, -1); }
  return (
    `<span class="zc">${ch}<span class="zb">` +
    (dot ? `<span class="zd">˙</span>` : "") +
    `<span class="zs">${zy}</span>` +
    (tone ? `<span class="zt">${tone}</span>` : "") +
    `</span></span>`
  );
}

// 整段文字轉注音 HTML。標點黏著前一個字、開引號黏著後一個字,
// 避免標點被斷行到行首/行尾(中文排版禁則)
function Z(text) {
  const TRAIL = "、。，！？：；」』!?,.%";
  const LEAD = "「『《(";
  const parts = [];
  let pending = "";
  for (const ch of text) {
    const zy = ZY[ch];
    if (zy) { parts.push(pending + zChar(ch, zy)); pending = ""; }
    else if (LEAD.includes(ch)) { pending += ch; }
    else if (TRAIL.includes(ch) && parts.length) { parts[parts.length - 1] += ch; }
    else { parts.push(pending + ch); pending = ""; }
  }
  if (pending) parts.push(pending);
  return parts.map(p => `<span class="nb">${p}</span>`).join("");
}

/* ============ 樂器資料 ============ */
const INSTRUMENTS = [
  { id: "qin",  name: "古琴", img: "assets/inst-qin.png"  },
  { id: "dizi", name: "笛子", img: "assets/inst-dizi.png" },
  { id: "gu",   name: "鼓",   img: "assets/inst-gu.png"   },
  { id: "pipa", name: "琵琶", img: "assets/inst-pipa.png" },
];
const INST = Object.fromEntries(INSTRUMENTS.map(i => [i.id, i]));

/* ============ 音效(Web Audio 合成) ============ */
let AC = null;
let noiseBuf = null;
const ksCache = {};

function ensureAudio() {
  // 音效系統不可用時(舊瀏覽器/受限環境)靜音繼續,不能擋住遊戲
  try {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === "suspended") AC.resume();
  } catch (e) { AC = null; }
}

function getNoise() {
  if (!noiseBuf) {
    const n = AC.sampleRate * 0.5;
    noiseBuf = AC.createBuffer(1, n, AC.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  }
  return noiseBuf;
}

// Karplus-Strong 撥弦合成(古琴、琵琶用)
function ksBuffer(freq, dur, damp) {
  const key = `${freq}-${dur}-${damp}`;
  if (ksCache[key]) return ksCache[key];
  const sr = AC.sampleRate;
  const N = Math.floor(sr * dur);
  const buf = AC.createBuffer(1, N, sr);
  const d = buf.getChannelData(0);
  const p = Math.round(sr / freq);
  const ring = new Float32Array(p);
  for (let i = 0; i < p; i++) ring[i] = Math.random() * 2 - 1;
  for (let n = 0; n < N; n++) {
    const i = n % p;
    d[n] = ring[i];
    ring[i] = (ring[i] + ring[(i + 1) % p]) * 0.5 * damp;
  }
  // 結尾淡出避免爆音
  const fade = Math.min(N, sr * 0.05);
  for (let n = N - fade; n < N; n++) d[n] *= (N - n) / fade;
  ksCache[key] = buf;
  return buf;
}

function playGu(when = 0) {
  if (!AC) return;
  const t = AC.currentTime + when;
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(150, t);
  o.frequency.exponentialRampToValueAtTime(52, t + 0.22);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.95, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
  o.connect(g).connect(AC.destination);
  o.start(t); o.stop(t + 0.55);

  const s = AC.createBufferSource(); s.buffer = getNoise();
  const f = AC.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 800;
  const ng = AC.createGain();
  ng.gain.setValueAtTime(0.5, t);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
  s.connect(f).connect(ng).connect(AC.destination);
  s.start(t); s.stop(t + 0.1);
}

function playQin(when = 0) {
  if (!AC) return;
  const t = AC.currentTime + when;
  const s = AC.createBufferSource();
  s.buffer = ksBuffer(146.83, 2.0, 0.998);   // D3,餘韻長、柔和
  const f = AC.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 1800;
  const g = AC.createGain(); g.gain.value = 0.8;
  s.connect(f).connect(g).connect(AC.destination);
  s.start(t);
}

function playPipa(when = 0) {
  if (!AC) return;
  const t = AC.currentTime + when;
  const s = AC.createBufferSource();
  s.buffer = ksBuffer(440, 0.8, 0.991);      // A4,短促明亮
  const g = AC.createGain(); g.gain.value = 0.7;
  s.connect(g).connect(AC.destination);
  s.start(t);
}

function playDizi(when = 0) {
  if (!AC) return;
  const t = AC.currentTime + when;
  const dur = 0.75;
  const o = AC.createOscillator(); o.type = "triangle";
  o.frequency.setValueAtTime(880, t);        // A5,高音長音
  const lfo = AC.createOscillator(); lfo.frequency.value = 5.5;
  const lg = AC.createGain(); lg.gain.value = 7;
  lfo.connect(lg).connect(o.frequency);      // 顫音
  const g = AC.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.4, t + 0.07);
  g.gain.setValueAtTime(0.4, t + dur - 0.18);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(AC.destination);
  // 氣音
  const s = AC.createBufferSource(); s.buffer = getNoise(); s.loop = true;
  const f = AC.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1900; f.Q.value = 1.2;
  const ng = AC.createGain();
  ng.gain.setValueAtTime(0.0001, t);
  ng.gain.exponentialRampToValueAtTime(0.05, t + 0.07);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(ng).connect(AC.destination);
  o.start(t); o.stop(t + dur + 0.05);
  lfo.start(t); lfo.stop(t + dur + 0.05);
  s.start(t); s.stop(t + dur + 0.05);
}

const PLAY = { gu: playGu, qin: playQin, dizi: playDizi, pipa: playPipa };
function playInst(id, when = 0) { PLAY[id](when); }

// 答錯時的溫和提示音
function playBoop() {
  if (!AC) return;
  const t = AC.currentTime;
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(280, t);
  o.frequency.linearRampToValueAtTime(210, t + 0.18);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
  o.connect(g).connect(AC.destination);
  o.start(t); o.stop(t + 0.22);
}

// 過關小樂句
function playWin() {
  if (!AC) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    const t = AC.currentTime + i * 0.13;
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = "triangle"; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.3, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o.connect(g).connect(AC.destination);
    o.start(t); o.stop(t + 0.4);
  });
}

/* ============ 小工具 ============ */
const $ = sel => document.querySelector(sel);
let busy = false;

function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $("#" + id).classList.add("active");
}

function setHud(level, title) {
  $("#hud").classList.remove("hidden");
  $("#hud-title").innerHTML = Z(title);
  document.querySelectorAll(".dot").forEach(d => {
    const n = +d.dataset.l;
    d.classList.toggle("active", n === level);
    d.classList.toggle("done", n < level);
  });
}

function setQuestion(text) { $("#question").innerHTML = Z(text); }
function setRound(html)    { $("#round-indicator").innerHTML = html; }

function setFeedback(text, bad = false) {
  const fb = $("#feedback");
  fb.classList.toggle("bad", bad);
  fb.innerHTML = text ? `<span class="msg">${Z(text)}</span>` : "";
}

function buildCards(onPick) {
  const wrap = $("#cards");
  wrap.innerHTML = "";
  INSTRUMENTS.forEach(inst => {
    const b = document.createElement("button");
    b.className = "card";
    b.dataset.id = inst.id;
    b.innerHTML = `<img src="${inst.img}" alt="${inst.name}"><span>${Z(inst.name)}</span>`;
    b.addEventListener("click", () => onPick(inst, b));
    wrap.appendChild(b);
  });
}

function resetCardStates() {
  document.querySelectorAll(".card").forEach(c => c.classList.remove("correct", "wrong"));
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ============ 第一關：找樂器 ============ */
const L1 = [
  { q: "請找出可以「吹奏」的樂器。", a: "dizi", hint: "提示：吹奏要用嘴巴吹氣喔！", praise: "答對了！你真棒！" },
  { q: "請找出可以「敲打」的樂器。", a: "gu",   hint: "提示：敲打要用手或鼓棒喔！", praise: "答對了！好厲害！" },
];
let l1i = 0;

function startLevel1() {
  setHud(1, "第一關 找樂器");
  show("screen-level");
  $("#cards").classList.remove("hidden");
  $("#rhythm-area").classList.add("hidden");
  $("#btn-replay").classList.add("hidden");
  setRound("");
  l1i = 0;
  buildCards(pickL1);
  askL1();
}

function askL1() {
  resetCardStates();
  setQuestion(L1[l1i].q);
  setFeedback("");
}

function pickL1(inst, btn) {
  if (busy) return;
  const cur = L1[l1i];
  if (inst.id === cur.a) {
    busy = true;
    playInst(inst.id);
    btn.classList.add("correct");
    setFeedback(cur.praise);
    setTimeout(() => {
      busy = false;
      l1i++;
      if (l1i < L1.length) askL1();
      else startLevel2();
    }, 1600);
  } else {
    playBoop();
    btn.classList.add("wrong");
    setTimeout(() => btn.classList.remove("wrong"), 450);
    setFeedback(cur.hint, true);
  }
}

/* ============ 第二關：聽聲音選樂器 ============ */
let l2rounds = [], l2i = 0;

function startLevel2() {
  setHud(2, "第二關 聽聲音");
  show("screen-level");
  $("#cards").classList.remove("hidden");
  $("#rhythm-area").classList.add("hidden");
  const replay = $("#btn-replay");
  replay.classList.remove("hidden");
  replay.innerHTML = Z("再聽一次") + " 🔊";
  l2rounds = shuffle(INSTRUMENTS.map(i => i.id)).slice(0, 3);
  l2i = 0;
  buildCards(pickL2);
  askL2();
}

function askL2() {
  resetCardStates();
  setQuestion("聽聽看，這是哪一種樂器的聲音？");
  setRound(Z("第") + ` ${l2i + 1} ` + Z("題") + "/" + Z("共") + " 3 " + Z("題"));
  setFeedback("");
  setTimeout(() => playInst(l2rounds[l2i]), 700);
}

function pickL2(inst, btn) {
  if (busy) return;
  const target = l2rounds[l2i];
  if (inst.id === target) {
    busy = true;
    playInst(inst.id);
    btn.classList.add("correct");
    setFeedback("答對了！你的耳朵真厲害！");
    setTimeout(() => {
      busy = false;
      l2i++;
      if (l2i < l2rounds.length) askL2();
      else startLevel3();
    }, 1600);
  } else {
    playBoop();
    btn.classList.add("wrong");
    setTimeout(() => btn.classList.remove("wrong"), 450);
    setFeedback("沒關係，再聽一次喔！", true);
    setTimeout(() => playInst(target), 900);
  }
}

/* ============ 第三關：跟著節奏合奏 ============ */
const L3_SEQS = [
  ["gu", "gu", "qin"],
  ["gu", "qin", "dizi", "qin"],
];
const BEAT = 650;            // 每拍毫秒
let l3round = 0, l3idx = 0, l3state = "wait"; // wait | demo | input

function startLevel3() {
  setHud(3, "第三關 跟著節奏");
  show("screen-level");
  $("#cards").classList.add("hidden");
  $("#rhythm-area").classList.remove("hidden");
  $("#btn-replay").classList.add("hidden");
  setQuestion("看小曉示範，再照順序點按鈕！");
  buildRhythmButtons();
  l3round = 0;
  startL3Round();
}

function buildRhythmButtons() {
  const wrap = $("#rhythm-buttons");
  wrap.innerHTML = "";
  ["gu", "qin", "dizi"].forEach(id => {
    const inst = INST[id];
    const b = document.createElement("button");
    b.className = "rbtn";
    b.dataset.id = id;
    b.innerHTML = `<img src="${inst.img}" alt="${inst.name}"><span>${Z(inst.name)}</span>`;
    b.addEventListener("pointerdown", () => pressRhythm(id, b));
    wrap.appendChild(b);
  });
}

function startL3Round() {
  setRound(Z("第") + ` ${l3round + 1} ` + Z("段") + "/" + Z("共") + ` ${L3_SEQS.length} ` + Z("段"));
  buildSeqSlots();
  setTimeout(playDemo, 900);
}

function buildSeqSlots() {
  const wrap = $("#seq-display");
  wrap.innerHTML = "";
  L3_SEQS[l3round].forEach(id => {
    const s = document.createElement("div");
    s.className = "slot";
    s.innerHTML = `<img src="${INST[id].img}" alt="${INST[id].name}">`;
    wrap.appendChild(s);
  });
}

function playDemo() {
  l3state = "demo";
  l3idx = 0;
  setFeedback("仔細聽⋯⋯");
  const seq = L3_SEQS[l3round];
  const slots = document.querySelectorAll(".slot");
  slots.forEach(s => s.classList.remove("done", "lit"));
  seq.forEach((id, i) => {
    setTimeout(() => {
      playInst(id);
      slots[i].classList.add("lit");
      lightButton(id);
      setTimeout(() => slots[i].classList.remove("lit"), BEAT * 0.7);
    }, i * BEAT);
  });
  setTimeout(() => {
    l3state = "input";
    setFeedback("輪到你了！");
  }, seq.length * BEAT + 250);
}

function lightButton(id) {
  const b = document.querySelector(`.rbtn[data-id="${id}"]`);
  if (!b) return;
  b.classList.add("lit");
  setTimeout(() => b.classList.remove("lit"), BEAT * 0.6);
}

function pressRhythm(id, btn) {
  if (l3state !== "input") return;
  playInst(id);
  btn.classList.add("lit");
  setTimeout(() => btn.classList.remove("lit"), 200);

  const seq = L3_SEQS[l3round];
  const slots = document.querySelectorAll(".slot");
  if (id === seq[l3idx]) {
    slots[l3idx].classList.add("done");
    l3idx++;
    if (l3idx >= seq.length) {
      l3state = "wait";
      l3round++;
      if (l3round < L3_SEQS.length) {
        setFeedback("太棒了！還有一段喔！");
        playWin();
        setTimeout(startL3Round, 1700);
      } else {
        setFeedback("太棒了！");
        setTimeout(showEnd, 1100);
      }
    }
  } else {
    l3state = "wait";
    playBoop();
    setFeedback("沒關係，再看一次示範！", true);
    setTimeout(playDemo, 1400);
  }
}

/* ============ 結束畫面 ============ */
function showEnd() {
  setHud(4, "完成！");
  show("screen-end");
  $("#end-title").innerHTML = Z("恭喜！");
  $("#end-msg").innerHTML =
    Z("你幫小曉完成春日合奏！") + "<br>" + Z("獲得「樂音印章」！");
  const stamp = $("#stamp");
  stamp.classList.remove("show");
  void stamp.offsetWidth;            // 重新觸發動畫
  setTimeout(() => {
    stamp.classList.add("show");
    playWin();
  }, 500);
  spawnPetals();
}

function spawnPetals() {
  const wrap = $("#petals");
  wrap.innerHTML = "";
  for (let i = 0; i < 16; i++) {
    const p = document.createElement("div");
    p.className = "petal";
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = 4 + Math.random() * 4 + "s";
    p.style.animationDelay = Math.random() * 3 + "s";
    p.style.transform = `scale(${0.7 + Math.random() * 0.7})`;
    wrap.appendChild(p);
  }
  setTimeout(() => { wrap.innerHTML = ""; }, 12000);
}

/* ============ 初始化 ============ */
function initStartScreen() {
  $("#title-main").innerHTML = Z("春曉合奏");
  $("#title-sub").innerHTML = Z("小小宮廷樂師");
  $("#intro").innerHTML = Z(
    "春日雅集快開始了！宮廷樂師們準備合奏，請你幫小曉找出樂器、聽出聲音、完成春日樂曲！"
  );
  $("#btn-start").innerHTML = Z("開始遊戲");
  $("#btn-restart").innerHTML = Z("再玩一次");
  $("#btn-home").innerHTML = Z("回遊戲屋");
}

// 若之後提供了背景圖或角色圖，自動採用
function tryOptionalImages() {
  const bg = new Image();
  bg.onload = () => document.body.classList.add("has-bg");
  bg.src = "assets/bg-room.png";

  const xiao = new Image();
  xiao.onload = () => {
    const av = $("#avatar");
    av.innerHTML = "";
    xiao.alt = "小曉";
    av.appendChild(xiao);
  };
  xiao.src = "assets/xiaoxiao.png";
}

$("#btn-start").addEventListener("click", () => {
  ensureAudio();
  startLevel1();
});

$("#btn-replay").addEventListener("click", () => {
  if (!busy && l2rounds.length) playInst(l2rounds[l2i]);
});

$("#btn-restart").addEventListener("click", () => {
  $("#petals").innerHTML = "";
  $("#hud").classList.add("hidden");
  show("screen-start");
});

initStartScreen();
tryOptionalImages();
