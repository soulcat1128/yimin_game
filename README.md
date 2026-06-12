# 漢宮春曉:小遊戲屋

適合國小低中年級的 HTML5 小遊戲合集,主題取自明代《漢宮春曉圖》。
純 HTML / CSS / JavaScript,無任何外部套件,音效以 Web Audio API 即時合成,
全部文字附右側直排注音(台灣課本式)。

## 結構

```
index.html / lobby.css / lobby.js   ← 遊戲選單首頁
spring-ensemble/                    ← 遊戲一:春曉合奏(小小宮廷樂師)
weiqi/                              ← 遊戲二:黑白棋思(小曉的圍棋任務)
source-images/                      ← AI 生圖原始檔(含假透明棋盤格)
tools/                              ← 開發工具,不需上傳
```

### 遊戲一:春曉合奏

1. 找樂器(吹奏→笛子、敲打→鼓)
2. 聽聲音選樂器(合成音效,三題)
3. 跟著節奏合奏(兩段節奏)→ 獲得「樂音印章」

### 遊戲二:黑白棋思

1. 下棋子:學會棋子要下在交叉點(點格子中央會提示)
2. 找氣:點出白棋的氣(中央 4 口、邊上 3 口)
3. 圍住白棋:下出最後一手提子(中央、邊上各一題)→ 獲得「棋思印章」

答錯都不會失敗,只會出現提示。

## 本機試玩

直接用瀏覽器開啟 `index.html` 即可。
若要模擬正式環境,可在此資料夾執行 `python -m http.server 8000`,
再開 http://localhost:8000 。

## 部署到 GitHub Pages

1. 在 GitHub 建立新 repository(例如 `spring-games`)。
2. 把這個資料夾的內容 push 上去(`tools/` 可以不用上傳)。
3. 到 repo 的 **Settings → Pages**,Source 選 `main` branch、根目錄,儲存。
4. 等一兩分鐘,選單就會出現在 `https://<帳號>.github.io/spring-games/`。

之後新增遊戲:開一個新資料夾(裡面有自己的 index.html),
再到根目錄 `index.html` 加一張 `.game-card` 卡片即可。

## 圖片

| 檔案 | 說明 |
|---|---|
| `spring-ensemble/assets/inst-*.png` | 樂器圖(必要,已就位) |
| `spring-ensemble/assets/bg-room.png` | 古風房間背景(可選)——放進去自動成為遊戲背景 |
| `spring-ensemble/assets/xiaoxiao.png` | 小曉角色圖(可選)——放進去自動取代內建 SVG 小曉 |

圍棋遊戲的棋盤、棋子全部用 CSS/SVG 繪製,不需要圖片。

`source-images/` 是 AI 生圖原始檔(含假透明棋盤格);若要換樂器圖,
把新原圖放進 `source-images/` 後在根目錄執行:

```
python tools/remove_bg.py source-images/inst-qin.png source-images/inst-dizi.png source-images/inst-gu.png source-images/inst-pipa.png
```

去背後的透明版會自動存到 `spring-ensemble/assets/`。

## 開發工具(不需上傳)

- `tools/remove_bg.py`:去除 AI 生圖的假透明棋盤格背景(需要 Python + pillow/numpy/scipy)。
- `tools/e2e/`:用 puppeteer-core + Edge 自動跑完整遊戲流程並截圖的測試。
  先 `python -m http.server 8123`,再 `cd tools/e2e`:
  `node run.js`(音樂遊戲)、`node run-weiqi.js`(選單 + 圍棋遊戲)。
