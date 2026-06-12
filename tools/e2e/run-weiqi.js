const puppeteer = require("puppeteer-core");

const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    headless: "new",
    args: ["--autoplay-policy=no-user-gesture-required", "--mute-audio"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

  const errors = [];
  page.on("console", m => { if (m.type() === "error") errors.push("console: " + m.text()); });
  page.on("pageerror", e => errors.push("pageerror: " + e.message));

  // 1) 選單頁
  await page.goto("http://localhost:8123/", { waitUntil: "networkidle0" });
  await page.screenshot({ path: "wq-0-lobby.png" });
  const cardCount = await page.evaluate(() => document.querySelectorAll(".game-card").length);

  // 2) 點選圍棋遊戲卡片
  await Promise.all([
    page.waitForNavigation({ waitUntil: "networkidle0" }),
    page.click('.game-card[href="weiqi/"]'),
  ]);
  await page.screenshot({ path: "wq-1-start.png" });

  // 3) 開始 → 第一關:點 1 次格子中央(錯誤示範)再下 3 顆
  await page.click("#btn-start");
  await sleep(400);
  // 點格子中央:交叉點 (0,0)-(0,1) 中間 → board 座標約 x=20%, y=10%
  const board = await page.$("#board");
  const bb = await board.boundingBox();
  await page.mouse.click(bb.x + bb.width * 0.2, bb.y + bb.height * 0.2); // 格子中央
  await sleep(300);
  await page.screenshot({ path: "wq-2-level1-wrong.png" });
  const pts = [[1, 1], [2, 3], [3, 1]];
  for (const [r, c] of pts) {
    await page.click(`.pt[data-r="${r}"][data-c="${c}"]`);
    await sleep(350);
  }
  await page.screenshot({ path: "wq-3-level1-done.png" });
  await sleep(2000);

  // 4) 第二關:兩題,點出所有氣(從遊戲狀態讀正解)
  for (let round = 0; round < 2; round++) {
    const libs = await page.evaluate("L2_ROUNDS[l2i].libs");
    if (round === 0) await page.screenshot({ path: "wq-4-level2.png" });
    for (const [r, c] of libs) {
      await page.click(`.pt[data-r="${r}"][data-c="${c}"]`);
      await sleep(300);
    }
    await sleep(2300);
  }

  // 5) 第三關:兩題提子
  for (let round = 0; round < 2; round++) {
    const ans = await page.evaluate("L3_ROUNDS[l3i].answer");
    if (round === 0) await page.screenshot({ path: "wq-5-level3.png" });
    await page.click(`.pt[data-r="${ans[0]}"][data-c="${ans[1]}"]`);
    await sleep(1200);
    if (round === 0) await page.screenshot({ path: "wq-6-capture.png" });
    await sleep(1500);
  }

  // 6) 結束畫面
  await sleep(1200);
  const endVisible = await page.evaluate(
    () => document.querySelector("#screen-end").classList.contains("active")
  );
  await page.screenshot({ path: "wq-7-end.png" });

  console.log("lobby cards:", cardCount);
  console.log("end screen reached:", endVisible);
  console.log(errors.length ? "ERRORS:\n" + errors.join("\n") : "no errors");
  await browser.close();
  process.exit(endVisible && cardCount === 2 && errors.length === 0 ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
