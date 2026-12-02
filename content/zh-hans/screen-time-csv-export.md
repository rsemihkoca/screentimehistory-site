---
title: 屏幕使用时间怎么导出成 CSV？
description: Apple 的屏幕使用时间不支持 CSV 导出。Mac 上可给终端完全磁盘访问权限，复制 knowledgeC.db，再用 sqlite3 查询生成 CSV；结果约覆盖四周，不一定与 Apple 报告完全一致。没有 Mac 时，只能根据 iPhone 截图把数字录入表格，再存为 CSV，已删除的日期无法导出。
question: 怎么把屏幕使用时间数据导出成 CSV 文件？
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Apple 的屏幕使用时间不能直接导出 CSV，也没有其他导出格式。** 在 Mac 上，给“终端”完全磁盘访问权限后，可以用自带的 `sqlite3` 工具查询系统数据库 `knowledgeC.db`，自行生成 CSV。它只覆盖最近约四周，数字也不一定与 Apple 的报告完全一致。没有 Mac 时，唯一办法是照着截图把数字录入电子表格。

## 在 Mac 上从 knowledgeC.db 生成 CSV

1. 打开**苹果菜单 > 系统设置 > 隐私与安全性 > 完全磁盘访问权限**，为**终端**开启权限（列表中没有时，用 **+** 按钮添加），然后退出并重新打开“终端”。
2. 创建工作文件夹：`mkdir -p ~/Desktop/screentime-copy`
3. 复制数据库和配套文件，避免操作系统正在使用的原文件：`cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. 检查副本能否打开：`sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` 应列出包含 `ZOBJECT` 和 `ZSOURCE` 在内的数据表。
5. 运行下面的查询，以 CSV 格式输出到桌面文件。
6. 用 Numbers 表格或 Excel 打开 `screen-time.csv`。
7. 不再需要时，关闭“终端”的完全磁盘访问权限。

查询会按天、按 App 汇总使用时长。数据库的时间戳是 Mac 绝对时间，即从 2001 年 1 月 1 日起经过的秒数，加上 978307200 就能转换成普通 Unix 时间：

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

`app` 是软件包标识符，例如 `com.apple.Safari`。存在其他设备数据时，`device` 用来区分不同设备的记录。网站时长位于单独的流 `/app/webUsage` 中，可以用相同方法查询。

## 谨慎理解查询结果

- **范围很短。** 数据库与报告的清理周期大致相同，约四周。想积累更长历史，需要定期重新运行，并保留每份 CSV。
- **可能与屏幕使用时间不一致。** 自 macOS 13 起，Apple 也在较新的 Biome 存储（`~/Library/Biome`）中记录大量使用数据，其格式没有公开。不同 macOS 版本下，`knowledgeC.db` 可能缺少部分使用情况，而且重叠或极短使用片段的计算方式与 Apple 报告不同。
- **可能失效。** Apple 没有公开这些表的文档，更新可能将它们改名或清空。如果查询没有结果，用 `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` 检查当前版本存储了哪些流。
- **“Operation not permitted”** 表示“终端”还没有完全磁盘访问权限，或授权后没有重新启动“终端”。

更多背景见[knowledgeC.db 与屏幕使用时间](/knowledgec-db-screen-time/)。

## 没有 Mac：截图后手动记录

iPhone 上没有可以查询的文件，可以改用以下方法：

- 打开**设置 > 屏幕使用时间 > 日均**（iOS 26 及更早版本为**查看所有 App 与网站活动**），截取各个**每周**或**每天**视图，以及**最常用 App**列表。
- 创建包含日期、App 和分钟数的电子表格，手动录入。实况文本可以直接从截图复制数字。
- 从 Numbers 表格（**文件 > 导出到 > CSV**）或 Google 表格将文件存为 CSV。

要录入每天每个 App 的数据比较繁琐，但记录每周总时长是可行的。也可以开启**在设备之间共享**，将 iPhone 使用情况同步到 Mac，再用上面的方法。参见[导出 iPhone 数据](/export-screen-time-data-iphone/)。

## Screen Time History 能帮上什么忙

[Screen Time History](/) 是一款 Mac App，获得完全磁盘访问权限后读取相同的屏幕使用时间数据，不需要你使用“终端”或 SQL。它从安装当天起保存每天的记录，开启“在设备之间共享”后包含 iPhone，并能导出整个历史中的每日各 App 时长。安装前被 Apple 删除的日期无法导出。
