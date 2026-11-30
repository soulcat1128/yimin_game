/* 漢宮春曉：小遊戲屋(選單) */
"use strict";

const ZY = {
  漢:"ㄏㄢˋ", 宮:"ㄍㄨㄥ", 春:"ㄔㄨㄣ", 曉:"ㄒㄧㄠˇ", 小:"ㄒㄧㄠˇ", 遊:"ㄧㄡˊ", 戲:"ㄒㄧˋ",
  屋:"ㄨ", 選:"ㄒㄩㄢˇ", 一:"ㄧ", 個:"˙ㄍㄜ", 開:"ㄎㄞ", 始:"ㄕˇ", 玩:"ㄨㄢˊ", 吧:"˙ㄅㄚ",
  合:"ㄏㄜˊ", 奏:"ㄗㄡˋ", 廷:"ㄊㄧㄥˊ", 樂:"ㄩㄝˋ", 師:"ㄕ", 認:"ㄖㄣˋ", 識:"˙ㄕ",
  器:"ㄑㄧˋ", 聽:"ㄊㄧㄥ", 聲:"ㄕㄥ", 音:"ㄧㄣ", 跟:"ㄍㄣ", 著:"˙ㄓㄜ", 節:"ㄐㄧㄝˊ",
  黑:"ㄏㄟ", 白:"ㄅㄞˊ", 棋:"ㄑㄧˊ", 思:"ㄙ", 的:"˙ㄉㄜ", 圍:"ㄨㄟˊ", 任:"ㄖㄣˋ",
  務:"ㄨˋ", 學:"ㄒㄩㄝˊ", 會:"ㄏㄨㄟˋ", 下:"ㄒㄧㄚˋ", 子:"˙ㄗ", 找:"ㄓㄠˇ", 出:"ㄔㄨ",
  氣:"ㄑㄧˋ", 成:"ㄔㄥˊ", 功:"ㄍㄨㄥ", 提:"ㄊㄧˊ"
};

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

// 標點黏著前一個字、開引號黏著後一個字,避免標點落在行首/行尾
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

document.getElementById("title-main").innerHTML = Z("漢宮春曉");
document.getElementById("title-sub").innerHTML = Z("小遊戲屋");
document.getElementById("prompt").innerHTML = Z("選一個遊戲開始玩吧！");
// 卡片文字以「詞」為單位斷行(頓號黏著前一個詞),不會從詞中間切斷
document.querySelectorAll("[data-z]").forEach(el => {
  const words = el.dataset.z.split("、");
  el.innerHTML = words
    .map((w, i) => `<span class="nb">${Z(w + (i < words.length - 1 ? "、" : ""))}</span>`)
    .join("");
});
