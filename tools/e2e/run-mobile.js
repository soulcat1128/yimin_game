const puppeteer = require("puppeteer-core");
const sleep = ms => new Promise(r => setTimeout(r, ms));

const SIZES = [
  [320, 568, "320"],
  [360, 640, "360"],
  [390, 844, "390"],
];

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    headless: "new",
    args: ["--autoplay-policy=no-user-gesture-required", "--mute-audio"],
  });
  const errors = [];

  for (const [w, h, tag] of SIZES) {
    const page = await browser.newPage();
    page.on("pageerror", e => errors.push(`${tag} pageerror: ` + e.message));
    await page.setViewport({ width: w, height: h, isMobile: true, hasTouch: true });

    await page.goto("http://localhost:8123/", { waitUntil: "networkidle0" });
    await page.screenshot({ path: `m${tag}-lobby.png` });

    // 音樂遊戲:開始畫面 + 直接跳到第三關(畫面最寬的一關)
    await page.goto("http://localhost:8123/spring-ensemble/", { waitUntil: "networkidle0" });
    await page.screenshot({ path: `m${tag}-music-start.png` });
    await page.click("#btn-start");
    await sleep(300);
    await page.evaluate("startLevel3()");
    await sleep(600);
    await page.screenshot({ path: `m${tag}-music-l3.png` });

    // 圍棋遊戲:開始畫面 + 第一關棋盤
    await page.goto("http://localhost:8123/weiqi/", { waitUntil: "networkidle0" });
    await page.screenshot({ path: `m${tag}-weiqi-start.png` });
    await page.click("#btn-start");
    await sleep(400);
    const boardH = await page.evaluate(
      () => document.getElementById("board").getBoundingClientRect().height
    );
    if (boardH < 100) errors.push(`${tag}: board height collapsed (${boardH}px)`);
    await page.screenshot({ path: `m${tag}-weiqi-l1.png` });

    // 檢查是否有橫向溢出
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    if (overflow > 1) errors.push(`${tag}: horizontal overflow ${overflow}px`);
    await page.close();
  }

  console.log(errors.length ? "ISSUES:\n" + errors.join("\n") : "all sizes OK");
  await browser.close();
  process.exit(errors.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
