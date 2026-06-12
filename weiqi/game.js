/* 黑白棋思：小曉的圍棋任務 */
"use strict";

/* ============ 注音 ============ */
const ZY = {
  黑:"ㄏㄟ", 白:"ㄅㄞˊ", 棋:"ㄑㄧˊ", 思:"ㄙ", 小:"ㄒㄧㄠˇ", 曉:"ㄒㄧㄠˇ", 的:"˙ㄉㄜ",
  圍:"ㄨㄟˊ", 任:"ㄖㄣˋ", 務:"ㄨˋ", 宮:"ㄍㄨㄥ", 裡:"ㄌㄧˇ", 姊:"ㄐㄧㄝˇ", 們:"˙ㄇㄣ",
  正:"ㄓㄥˋ", 在:"ㄗㄞˋ", 下:"ㄒㄧㄚˋ", 也:"ㄧㄝˇ", 好:"ㄏㄠˇ", 想:"ㄒㄧㄤˇ",
  學:"ㄒㄩㄝˊ", 請:"ㄑㄧㄥˇ", 你:"ㄋㄧˇ", 陪:"ㄆㄟˊ", 會:"ㄏㄨㄟˋ", 三:"ㄙㄢ",
  個:"˙ㄍㄜ", 祕:"ㄇㄧˋ", 密:"ㄇㄧˋ", 開:"ㄎㄞ", 始:"ㄕˇ", 遊:"ㄧㄡˊ", 戲:"ㄒㄧˋ",
  第:"ㄉㄧˋ", 一:"ㄧ", 二:"ㄦˋ", 關:"ㄍㄨㄢ", 子:"˙ㄗ", 要:"ㄧㄠˋ", 線:"ㄒㄧㄢˋ",
  和:"ㄏㄢˋ", 交:"ㄐㄧㄠ", 叉:"ㄔㄚ", 點:"ㄉㄧㄢˇ", 上:"ㄕㄤˋ", 試:"ㄕˋ", 著:"˙ㄓㄜ",
  顆:"ㄎㄜ", 已:"ㄧˇ", 放:"ㄈㄤˋ", 地:"ㄉㄧˋ", 方:"ㄈㄤ", 喔:"ㄛ", 對:"ㄉㄨㄟˋ",
  了:"˙ㄌㄜ", 太:"ㄊㄞˋ", 厲:"ㄌㄧˋ", 害:"ㄏㄞˋ", 棒:"ㄅㄤˋ", 找:"ㄓㄠˇ", 出:"ㄔㄨ",
  氣:"ㄑㄧˋ", 緊:"ㄐㄧㄣˇ", 貼:"ㄊㄧㄝ", 旁:"ㄆㄤˊ", 邊:"ㄅㄧㄢ", 空:"ㄎㄨㄥˋ",
  就:"ㄐㄧㄡˋ", 是:"ㄕˋ", 它:"ㄊㄚ", 這:"ㄓㄜˋ", 口:"ㄎㄡˇ", 比:"ㄅㄧˇ", 較:"ㄐㄧㄠˋ",
  少:"ㄕㄠˇ", 再:"ㄗㄞˋ", 看:"ㄎㄢˋ", 答:"ㄉㄚˊ", 些:"ㄒㄧㄝ", 位:"ㄨㄟˋ", 只:"ㄓˇ",
  有:"ㄧㄡˇ", 住:"ㄓㄨˋ", 剩:"ㄕㄥˋ", 最:"ㄗㄨㄟˋ", 後:"ㄏㄡˋ", 把:"ㄅㄚˇ",
  完:"ㄨㄢˊ", 全:"ㄑㄩㄢˊ", 哪:"ㄋㄚˇ", 成:"ㄔㄥˊ", 功:"ㄍㄨㄥ", 提:"ㄊㄧˊ",
  被:"ㄅㄟˋ", 走:"ㄗㄡˇ", 恭:"ㄍㄨㄥ", 喜:"ㄒㄧˇ", 獲:"ㄏㄨㄛˋ", 得:"ㄉㄜˊ",
  印:"ㄧㄣˋ", 章:"ㄓㄤ", 玩:"ㄨㄢˊ", 次:"ㄘˋ", 回:"ㄏㄨㄟˊ", 屋:"ㄨ", 到:"ㄉㄠˋ",
  題:"ㄊㄧˊ", 共:"ㄍㄨㄥˋ"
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

/* ============ 音效(Web Audio 合成) ============ */
let AC = null;
let noiseBuf = null;

function ensureAudio() {
  // 音效系統不可用時(舊瀏覽器/受限環境)靜音繼續,不能擋住遊戲
  try {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === "suspended") AC.resume();
  } catch (e) { AC = null; }
}

function getNoise() {
  if (!noiseBuf) {
    const n = AC.sampleRate * 0.3;
    noiseBuf = AC.createBuffer(1, n, AC.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  }
  return noiseBuf;
}

// 落子「喀」聲
function playClack() {
  if (!AC) return;
  const t = AC.currentTime;
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = "triangle";
  o.frequency.setValueAtTime(620, t);
  o.frequency.exponentialRampToValueAtTime(320, t + 0.06);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.5, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
  o.connect(g).connect(AC.destination);
  o.start(t); o.stop(t + 0.1);

  const s = AC.createBufferSource(); s.buffer = getNoise();
  const f = AC.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 2500;
  const ng = AC.createGain();
  ng.gain.setValueAtTime(0.25, t);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
  s.connect(f).connect(ng).connect(AC.destination);
  s.start(t); s.stop(t + 0.05);
}

// 找到氣的「叮」聲
function playDing() {
  if (!AC) return;
  const t = AC.currentTime;
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = "sine"; o.frequency.value = 987.77;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.28, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
  o.connect(g).connect(AC.destination);
  o.start(t); o.stop(t + 0.45);
}

// 提子音效：上揚兩音 + 「咻」
function playCapture() {
  if (!AC) return;
  [659.25, 880].forEach((f, i) => {
    const t = AC.currentTime + i * 0.1;
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = "triangle"; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.3, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g).connect(AC.destination);
    o.start(t); o.stop(t + 0.35);
  });
}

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

/* ============ 棋盤 ============ */
const N = 5, PAD = 10, STEP = 20;   // SVG viewBox 百分比座標
const stones = new Map();           // "r,c" -> {color, el}
const qiMarks = new Map();          // "r,c" -> el
const key = (r, c) => `${r},${c}`;

function buildBoard() {
  const svg = $("#board-lines");
  let s = "";
  for (let i = 0; i < N; i++) {
    const p = PAD + STEP * i;
    s += `<line x1="${PAD}" y1="${p}" x2="${100 - PAD}" y2="${p}" stroke="#7a5a32" stroke-width="1.1"/>`;
    s += `<line x1="${p}" y1="${PAD}" x2="${p}" y2="${100 - PAD}" stroke="#7a5a32" stroke-width="1.1"/>`;
  }
  s += `<circle cx="50" cy="50" r="2" fill="#7a5a32"/>`;   // 天元
  svg.innerHTML = s;

  const board = $("#board");
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const b = document.createElement("button");
      b.className = "pt";
      b.dataset.r = r; b.dataset.c = c;
      b.style.left = PAD + STEP * c + "%";
      b.style.top  = PAD + STEP * r + "%";
      b.setAttribute("aria-label", `交叉點 ${r + 1}-${c + 1}`);
      b.addEventListener("click", e => {
        e.stopPropagation();
        onPoint(r, c, b);
      });
      board.appendChild(b);
    }
  }
  // 點到交叉點以外的棋盤區域(格子中央)
  board.addEventListener("click", () => onMiss());
}

function placeStone(r, c, color) {
  const pt = document.querySelector(`.pt[data-r="${r}"][data-c="${c}"]`);
  const s = document.createElement("span");
  s.className = `stone ${color} appear`;
  pt.appendChild(s);
  stones.set(key(r, c), { color, el: s });
}

function captureStone(r, c) {
  const st = stones.get(key(r, c));
  if (!st) return;
  st.el.classList.remove("appear");
  st.el.classList.add("captured");
  setTimeout(() => st.el.remove(), 700);
  stones.delete(key(r, c));
}

function markQi(r, c) {
  const pt = document.querySelector(`.pt[data-r="${r}"][data-c="${c}"]`);
  const m = document.createElement("span");
  m.className = "qi-mark";
  pt.appendChild(m);
  qiMarks.set(key(r, c), m);
}

function clearBoard() {
  stones.forEach(s => s.el.remove());
  stones.clear();
  qiMarks.forEach(m => m.remove());
  qiMarks.clear();
}

/* ============ 關卡狀態 ============ */
let level = 0;          // 1 | 2 | 3
let onPoint = () => {};
let onMiss = () => {};

/* ===== 第一關：下棋子 ===== */
let l1count = 0;
const L1_PRAISE = ["下對了！", "好棒！", "太厲害了！"];

function startLevel1() {
  level = 1;
  setHud(1, "第一關 下棋子");
  show("screen-level");
  clearBoard();
  l1count = 0;
  setQuestion("圍棋的棋子要下在線和線交會的「交叉點」上！請試著下 3 顆黑棋！");
  setRoundL1();
  setFeedback("");

  onPoint = (r, c) => {
    if (busy || stones.has(key(r, c))) return;
    ensureAudio(); playClack();
    placeStone(r, c, "black");
    l1count++;
    setRoundL1();
    if (l1count < 3) {
      setFeedback(L1_PRAISE[l1count - 1]);
    } else {
      busy = true;
      setFeedback("太棒了！你會下棋子了！");
      playWin();
      setTimeout(() => { busy = false; startLevel2(); }, 1800);
    }
  };
  onMiss = () => {
    if (busy) return;
    ensureAudio(); playBoop();
    setFeedback("棋子要放在線和線交會的地方喔！", true);
  };
}

function setRoundL1() {
  setRound(Z("已下") + ` ${l1count}/3 ` + Z("顆"));
}

/* ===== 第二關：找棋子的氣 ===== */
const L2_ROUNDS = [
  {
    white: [2, 2],
    libs: [[1, 2], [3, 2], [2, 1], [2, 3]],
    q: "緊貼著白棋旁邊的空點，就是它的「氣」。請點出這顆白棋的 4 口氣！",
    done: "答對了！這些空位就是白棋的「氣」！",
  },
  {
    white: [0, 2],
    libs: [[0, 1], [0, 3], [1, 2]],
    q: "在邊邊的棋子，氣比較少喔！請點出這顆白棋的 3 口氣！",
    done: "答對了！邊邊的棋子只有 3 口氣！",
  },
];
let l2i = 0, l2found = 0;

function startLevel2() {
  level = 2;
  setHud(2, "第二關 找氣");
  show("screen-level");
  l2i = 0;
  setupL2Round();

  onPoint = (r, c) => {
    if (busy) return;
    const round = L2_ROUNDS[l2i];
    if (stones.has(key(r, c))) {
      ensureAudio(); playBoop();
      setFeedback("這是棋子，氣是旁邊的空點喔！", true);
      return;
    }
    const isLib = round.libs.some(([lr, lc]) => lr === r && lc === c);
    if (!isLib) {
      ensureAudio(); playBoop();
      setFeedback("氣要緊緊貼著棋子喔！再找找看！", true);
      return;
    }
    if (qiMarks.has(key(r, c))) return;   // 已點過
    ensureAudio(); playDing();
    markQi(r, c);
    l2found++;
    setRoundL2();
    if (l2found < round.libs.length) {
      setFeedback("找到一口氣了！");
    } else {
      busy = true;
      setFeedback(round.done);
      playWin();
      setTimeout(() => {
        busy = false;
        l2i++;
        if (l2i < L2_ROUNDS.length) setupL2Round();
        else startLevel3();
      }, 2000);
    }
  };
  onMiss = () => {
    if (busy) return;
    ensureAudio(); playBoop();
    setFeedback("氣要緊緊貼著棋子喔！再找找看！", true);
  };
}

function setupL2Round() {
  clearBoard();
  const round = L2_ROUNDS[l2i];
  placeStone(round.white[0], round.white[1], "white");
  l2found = 0;
  setQuestion(round.q);
  setRoundL2();
  setFeedback("");
}

function setRoundL2() {
  const total = L2_ROUNDS[l2i].libs.length;
  setRound(
    Z("第") + ` ${l2i + 1} ` + Z("題") + "/" + Z("共") + ` ${L2_ROUNDS.length} ` + Z("題") +
    `  ・  ` + Z("找到") + ` ${l2found}/${total} ` + Z("口氣")
  );
}

/* ===== 第三關：圍住白棋 ===== */
const L3_ROUNDS = [
  { white: [2, 2], black: [[1, 2], [3, 2], [2, 1]], answer: [2, 3] },
  { white: [0, 2], black: [[0, 1], [0, 3]],          answer: [1, 2] },
];
let l3i = 0;

function startLevel3() {
  level = 3;
  setHud(3, "第三關 圍住白棋");
  show("screen-level");
  l3i = 0;
  setupL3Round();

  onPoint = (r, c) => {
    if (busy || stones.has(key(r, c))) return;
    const round = L3_ROUNDS[l3i];
    const [ar, ac] = round.answer;
    if (r === ar && c === ac) {
      busy = true;
      ensureAudio(); playClack();
      placeStone(r, c, "black");
      setTimeout(() => {
        playCapture();
        captureStone(round.white[0], round.white[1]);
        setFeedback("成功提子！白棋被提走了！");
      }, 500);
      setTimeout(() => {
        busy = false;
        l3i++;
        if (l3i < L3_ROUNDS.length) setupL3Round();
        else showEnd();
      }, 2300);
    } else {
      ensureAudio(); playBoop();
      setFeedback("再想一想：哪裡是白棋最後的一口氣？", true);
    }
  };
  onMiss = () => {
    if (busy) return;
    ensureAudio(); playBoop();
    setFeedback("再想一想：哪裡是白棋最後的一口氣？", true);
  };
}

function setupL3Round() {
  clearBoard();
  const round = L3_ROUNDS[l3i];
  placeStone(round.white[0], round.white[1], "white");
  round.black.forEach(([r, c]) => placeStone(r, c, "black"));
  setQuestion("白棋只剩最後一口氣了！請下黑棋，把白棋完全圍住！");
  setRound(Z("第") + ` ${l3i + 1} ` + Z("題") + "/" + Z("共") + ` ${L3_ROUNDS.length} ` + Z("題"));
  setFeedback("");
}

/* ============ 結束畫面 ============ */
function showEnd() {
  setHud(4, "完成！");
  show("screen-end");
  $("#end-title").innerHTML = Z("恭喜！");
  $("#end-msg").innerHTML =
    Z("你學會了圍棋的小祕密！") + "<br>" + Z("獲得「棋思印章」！");
  const stamp = $("#stamp");
  stamp.classList.remove("show");
  void stamp.offsetWidth;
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
  $("#title-main").innerHTML = Z("黑白棋思");
  $("#title-sub").innerHTML = Z("小曉的圍棋任務");
  $("#intro").innerHTML = Z(
    "宮裡的姊姊們正在下圍棋，小曉也好想學！請你陪小曉學會圍棋的三個小祕密！"
  );
  $("#btn-start").innerHTML = Z("開始遊戲");
  $("#btn-restart").innerHTML = Z("再玩一次");
  $("#btn-home").innerHTML = Z("回遊戲屋");
  $("#btn-home-start").innerHTML = "← " + Z("回遊戲屋");
}

$("#btn-start").addEventListener("click", () => {
  ensureAudio();
  startLevel1();
});

$("#btn-restart").addEventListener("click", () => {
  $("#petals").innerHTML = "";
  $("#hud").classList.add("hidden");
  clearBoard();
  show("screen-start");
});

initStartScreen();
buildBoard();
