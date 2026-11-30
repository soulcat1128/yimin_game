// 用 WebKit(與 iOS Safari 同核心)驗證手機排版:泡泡換行、無橫向溢出
const { webkit } = require("playwright");
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const browser = await webkit.launch();
  const errors = [];
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  page.on("pageerror", e => errors.push("pageerror: " + e.message));

  async function checkOverflow(tag) {
    const ov = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    if (ov > 1) errors.push(`${tag}: horizontal overflow ${ov}px`);
  }

  // 選單
  await page.goto("http://localhost:8123/", { waitUntil: "networkidle" });
  await page.screenshot({ path: "wk-lobby.png" });
  await checkOverflow("lobby");

  // 音樂遊戲:第一關(使用者回報的畫面)
  await page.goto("http://localhost:8123/spring-ensemble/", { waitUntil: "networkidle" });
  await checkOverflow("music-start");
  await page.click("#btn-start");
  await sleep(400);
  await page.screenshot({ path: "wk-music-l1.png" });
  await checkOverflow("music-L1");
  // 泡泡本身不能凸出版面
  const bubbleRight = await page.evaluate(() => {
    const b = document.getElementById("question").getBoundingClientRect();
    return b.right - document.documentElement.clientWidth;
  });
  if (bubbleRight > 0) errors.push(`music-L1: bubble exceeds viewport by ${bubbleRight}px`);

  // 音樂遊戲:第三關
  await page.evaluate("startLevel3()");
  await sleep(600);
  await page.screenshot({ path: "wk-music-l3.png" });
  await checkOverflow("music-L3");

  // 圍棋:第一關 + 棋盤高度(aspect-ratio 備援)
  await page.goto("http://localhost:8123/weiqi/", { waitUntil: "networkidle" });
  await page.click("#btn-start");
  await sleep(400);
  await page.screenshot({ path: "wk-weiqi-l1.png" });
  await checkOverflow("weiqi-L1");
  const boardH = await page.evaluate(
    () => document.getElementById("board").getBoundingClientRect().height
  );
  if (boardH < 100) errors.push(`weiqi: board height collapsed (${boardH}px)`);

  console.log(errors.length ? "ISSUES:\n" + errors.join("\n") : "WebKit all OK");
  await browser.close();
  process.exit(errors.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
