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
  page.on("requestfailed", r => {
    // bg-room.png / xiaoxiao.png 是可選資源,載入失敗屬預期
    if (!/bg-room|xiaoxiao/.test(r.url())) errors.push("requestfailed: " + r.url());
  });

  await page.goto("http://localhost:8123/spring-ensemble/", { waitUntil: "networkidle0" });
  await page.screenshot({ path: "shot-1-start.png" });

  // 開始遊戲 → 第一關
  await page.click("#btn-start");
  await sleep(400);
  await page.screenshot({ path: "shot-2-level1.png" });

  // 第一關 Q1:先故意點錯(古琴),再點對(笛子)
  await page.click('.card[data-id="qin"]');
  await sleep(300);
  await page.screenshot({ path: "shot-3-level1-wrong.png" });
  await page.click('.card[data-id="dizi"]');
  await sleep(1800);
  // Q2:點鼓
  await page.click('.card[data-id="gu"]');
  await sleep(1800);

  // 第二關:讀取答案直接作答 3 題
  for (let i = 0; i < 3; i++) {
    await sleep(900);
    const target = await page.evaluate("l2rounds[l2i]");
    if (i === 0) await page.screenshot({ path: "shot-4-level2.png" });
    await page.click(`.card[data-id="${target}"]`);
    await sleep(1800);
  }

  // 第三關:兩段節奏
  for (let round = 0; round < 2; round++) {
    // 等示範播完進入 input 狀態
    await page.waitForFunction("l3state === 'input'", { timeout: 15000 });
    if (round === 0) await page.screenshot({ path: "shot-5-level3.png" });
    const seq = await page.evaluate("L3_SEQS[l3round]");
    for (const id of seq) {
      await page.click(`.rbtn[data-id="${id}"]`);
      await sleep(250);
    }
    await sleep(2000);
  }

  // 結束畫面
  await sleep(1500);
  const endVisible = await page.evaluate(
    () => document.querySelector("#screen-end").classList.contains("active")
  );
  await page.screenshot({ path: "shot-6-end.png" });

  console.log("end screen reached:", endVisible);
  console.log(errors.length ? "ERRORS:\n" + errors.join("\n") : "no errors");
  await browser.close();
  process.exit(endVisible && errors.length === 0 ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
