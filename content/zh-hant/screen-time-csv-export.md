---
title: 螢幕使用時間可以匯出 CSV 嗎？
description: Apple 的螢幕使用時間沒有 CSV 或其他匯出功能。Mac 可在授予「終端機」「完全取用磁碟」權限後，用 sqlite3 查詢 knowledgeC.db 副本，產生每天各 App 時間的 CSV。資料通常只有約四週，數字未必與 Apple 報告一致；沒有 Mac 則只能對照 iPhone 截圖，手動整理成試算表。
question: 如何將螢幕使用時間資料匯出為 CSV 檔？
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Apple 的螢幕使用時間本身不行，沒有 CSV 或任何其他匯出功能。** 在 Mac，可先授予「終端機」「完全取用磁碟」權限，再用內建 `sqlite3` 工具查詢系統資料庫 `knowledgeC.db`，自行製作 CSV。範圍只有最近約四週，數字也可能與 Apple 報告不完全一致。沒有 Mac，就只能對照截圖把數字輸入試算表。

## 在 Mac 從 knowledgeC.db 製作 CSV

1. 打開**「蘋果」選單 > 系統設定 > 隱私權與安全性 > 完全取用磁碟**，為**終端機**開啟權限（若未列出，按 **+** 新增），再結束並重新打開「終端機」。
2. 建立工作資料夾：`mkdir -p ~/Desktop/screentime-copy`
3. 複製資料庫及附屬檔案，避免操作系統正在使用的原始檔：`cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. 確認副本可以開啟：執行 `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"`，應列出包含 `ZOBJECT` 與 `ZSOURCE` 的資料表。
5. 執行下方查詢，以 CSV 輸出到桌面的檔案。
6. 用 Numbers 或 Excel 開啟 `screen-time.csv`。
7. 若不再需要，關閉「終端機」的「完全取用磁碟」權限。

下方查詢會依日期與 App 加總使用時間。資料庫的時間戳記採用 Mac 絕對時間，也就是從 2001 年 1 月 1 日起算的秒數，因此加上 978307200 就能轉成一般 Unix 時間：

```
sqlite3 -header -csv ~/Desktop/screentime-copy/knowledgeC.db "
SELECT
  date(o.ZSTARTDATE + 978307200, 'unixepoch', 'localtime') AS day,
  o.ZVALUESTRING AS app,
  ROUND(SUM(o.ZENDDATE - o.ZSTARTDATE) / 60.0, 1) AS minutes,
  s.ZDEVICEID AS device
FROM ZOBJECT o
LEFT JOIN ZSOURCE s ON o.ZSOURCE = s.Z_PK
WHERE o.ZSTREAMNAME = '/app/usage'
GROUP BY day, app, device
ORDER BY day, minutes DESC;
" > ~/Desktop/screen-time.csv
```

`app` 是套件識別碼，例如 `com.apple.Safari`。資料中包含其他裝置時，`device` 可區分不同裝置的紀錄。網站時間位於獨立的 `/app/webUsage` stream，可用類似方式查詢。

## 解讀結果時要注意

- **保存範圍很短。** 資料庫與報告的清除時程大致相同，因此通常只有約四週。想保留更長歷史，必須定期重做並保存每份 CSV。
- **可能和螢幕使用時間不一致。** 從 macOS 13 起，Apple 也把許多使用資料記錄到稱為 Biome 的新儲存區（`~/Library/Biome`），格式未公開。依 macOS 版本不同，`knowledgeC.db` 可能缺少部分活動，而重疊或極短的使用時段，計算方式也可能與 Apple 報告不同。
- **查詢可能失效。** Apple 沒有公開這些資料表規格，更新可能重新命名或清空它們。如果查詢沒有結果，執行 `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;`，查看你的版本儲存哪些 stream。
- **「Operation not permitted」**代表「終端機」尚未取得「完全取用磁碟」權限，或授權後尚未重新啟動。

檔案背景說明見 [knowledgeC.db 與螢幕使用時間](/knowledgec-db-screen-time/)。

## 沒有 Mac：截圖並手動記錄

iPhone 沒有可供查詢的檔案，請改用以下方式：

- 打開**設定 > 螢幕使用時間 > 每日平均**（iOS 26 或更早版本：**查看所有 App 與網站活動**），為各個**週**或**天**檢視及**最常使用**清單截圖。
- 建立有日期、App、分鐘數欄位的試算表，輸入數值。「原況文字」可以直接從截圖複製數字。
- 從 Numbers（**檔案 > 輸出至 > CSV**）或 Google 試算表儲存為 CSV。

記錄每天各 App 的資料很費工，但每週總時間還算可行。你也可以開啟**在所有裝置上共享**，將 iPhone 使用資料同步到 Mac，再使用上方方法。詳見[匯出 iPhone 的資料](/export-screen-time-data-iphone/)。

## Screen Time History 能幫上什麼忙？

[Screen Time History](/) 是一款 Mac App，透過「完全取用磁碟」權限讀取相同的螢幕使用時間資料，不必使用「終端機」或 SQL。它從安裝當天起保存每天的紀錄，開啟「在所有裝置上共享」後也包含 iPhone，並可匯出整段紀錄中每天各 App 的使用時間。它無法匯出安裝前 Apple 已移除的日期。
