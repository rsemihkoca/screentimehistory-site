---
title: Mac 屏幕使用时间怎么导出？
description: Mac 的屏幕使用时间没有导出按钮。可以从系统设置手动截图或抄录，也可以给终端完全磁盘访问权限，用 sqlite3 查询系统数据库的副本，或交给能读取这些数据的 App。所有方法都只能读取 Apple 仍保留的最近约四周记录；开启“在设备之间共享”后，还可包含同步到 Mac 的 iPhone 数据。
question: 怎么在 Mac 上导出屏幕使用时间数据？
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**“系统设置”不能导出屏幕使用时间。** Mac 的屏幕使用时间面板没有导出、分享或存储选项。要获取数据，可以手动复制报告、用“终端”读取底层数据库，或使用能读取屏幕使用时间的 App。所有方式都只能读取 Apple 仍保留的内容，也就是最近约四周。

## 方法一：从“系统设置”复制报告

1. 选取**苹果菜单 > 系统设置**，点按边栏中的**屏幕使用时间**。
2. 点按**App 与网站活动**。
3. 从**设备**弹出式菜单选择某台设备或**所有设备**。
4. 用日期弹出式菜单切换按日或按周查看，用箭头按钮往前翻。
5. 用图表下方的**显示**弹出式菜单列出 App 或类别。
6. 截图（按 **Shift-Command-4**，然后拖过窗口区域），或把数字录入电子表格。

屏幕使用时间中的**通知**和**拿起次数**面板也可以用同样方式复制。Apple 的[在 Mac 上的“屏幕使用时间”中查看“App 与网站活动”](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac)说明了各个控件的作用。

只记录几个每周总数时，这种方法够用。要录入很多天的各 App 数据，就比较慢。

## 方法二：自己读取数据库（进阶）

macOS 会将 App 使用情况记录在系统数据库中，最常见的是位于 `~/Library/Application Support/Knowledge/knowledgeC.db` 的 `knowledgeC.db`。这是 SQLite 文件，macOS 自带 `sqlite3` 命令行工具，可以查询并保存输出。

大致步骤如下：

- 在**系统设置 > 隐私与安全性 > 完全磁盘访问权限**中给“终端”授权。没有此权限，macOS 会阻止“终端”读取文件。
- 把数据库及同目录下名称以 `-wal` 和 `-shm` 结尾的文件复制到自己的文件夹。只操作副本。
- 查询每天各 App 的使用时长总和，并转换时间戳；这些时间戳表示自 2001 年 1 月 1 日起经过的秒数。

完整命令和示例查询见[导出屏幕使用时间 CSV](/screen-time-csv-export/)。数据表含义见[knowledgeC.db 与屏幕使用时间](/knowledgec-db-screen-time/)。

开始前要了解局限。Apple 没有公开这些数据库的文档。自 macOS 13 起，大量使用数据也记录在较新的 Biome 存储中（位于 `~/Library/Biome`），所以 `knowledgeC.db` 不一定包含报告里的所有内容，汇总结果也可能与 Apple 显示的不完全一致。格式可能随任何一次 macOS 更新而改变，记录也只覆盖与报告相近的短期范围。

## 方法三：使用能读取屏幕使用时间的 App

获得完全磁盘访问权限的 App 可以代为读取数据、保存每天的记录，并在以后导出。它需要此权限，因为这是 macOS 允许 App 读取屏幕使用时间数据的唯一方式。

## 如何包含 iPhone 数据

只有 iPhone（**设置 > 屏幕使用时间**）和 Mac（**系统设置 > 屏幕使用时间**）都开启**在设备之间共享**，并登录同一 Apple 账户，Mac 才会有 iPhone 的使用数据。随后 iPhone 会出现在**设备**弹出式菜单中，Mac 上也就能读取它的使用情况。参见[导出 iPhone 数据](/export-screen-time-data-iphone/)。

## 常见问题

### 给“终端”完全磁盘访问权限安全吗？

这会让你在“终端”运行的任何程序都能读取受保护文件，因此只在需要时开启，用完后在**隐私与安全性 > 完全磁盘访问权限**中关闭。查询数据库副本不会改变你的屏幕使用时间数据。

### 为什么不能导出更早的数据？

因为数据已经不存在了。约四周后，Apple 会从报告和底层记录中删除这些屏幕使用时间数据。

### 可以只导出某一个 App 吗？

可以。用数据库方法时，可以按 App 的软件包标识符筛选查询。在“系统设置”中，则可从**显示**弹出式菜单选择该 App，再复制它的数字。

## Screen Time History 能帮上什么忙

[Screen Time History](/) 是一款适用于 macOS 14 或更高版本的 Mac App，获得完全磁盘访问权限后读取屏幕使用时间，从安装当天起保存每天的数据（开启“在设备之间共享”后包含 iPhone），并导出整个历史中的每日各 App 时长。安装前 Apple 已删除的日期无法导出。
