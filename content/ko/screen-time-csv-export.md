---
title: 스크린타임 CSV로 내보내는 방법
description: 스크린 타임에는 CSV 내보내기가 없습니다. Mac에서는 전체 디스크 접근 권한을 부여한 터미널에서 sqlite3로 knowledgeC.db를 조회해 CSV를 만들 수 있습니다. 아이폰만 있다면 스크린샷의 숫자를 직접 옮겨야 하며, 약 4주보다 오래된 기록은 추출할 수 없습니다.
question: 스크린타임 데이터를 CSV 파일로 어떻게 내보내나요?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Apple 스크린 타임에서는 CSV를 비롯한 어떤 내보내기도 지원하지 않습니다.** Mac에서는 터미널에 전체 디스크 접근 권한을 부여한 뒤 기본 제공 `sqlite3` 도구로 시스템 데이터베이스 `knowledgeC.db`를 조회해 직접 CSV를 만들 수 있습니다. 최근 약 4주만 포함되며 수치는 Apple 리포트와 정확히 일치하지 않을 수 있습니다. Mac이 없다면 스크린샷을 보며 스프레드시트에 숫자를 옮기는 방법뿐입니다.

## Mac의 knowledgeC.db에서 CSV 만들기

1. **Apple 메뉴 > 시스템 설정 > 개인정보 보호 및 보안 > 전체 디스크 접근 권한**을 열고 **터미널**의 권한을 켭니다. 목록에 없으면 **+** 버튼으로 추가하세요. 터미널을 종료했다가 다시 엽니다.
2. 작업 폴더를 만듭니다. `mkdir -p ~/Desktop/screentime-copy`
3. 원본을 건드리지 않도록 데이터베이스와 관련 파일을 복사합니다. `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. 복사본이 열리는지 확인합니다. `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"`를 실행하면 `ZOBJECT`, `ZSOURCE` 등의 테이블이 나와야 합니다.
5. 아래 쿼리를 CSV 출력으로 실행해 데스크탑 파일에 저장합니다.
6. Numbers나 Excel에서 `screen-time.csv`를 엽니다.
7. 더 이상 필요하지 않다면 터미널의 전체 디스크 접근 권한을 다시 끕니다.

이 쿼리는 일별·앱별 사용 시간을 더합니다. 데이터베이스의 타임스탬프는 2001년 1월 1일부터의 초 단위 값인 Mac 절대 시간입니다. 978307200을 더하면 일반적인 유닉스 시간으로 바뀝니다.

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

`app`은 `com.apple.Safari` 같은 번들 식별자입니다. 다른 기기 데이터가 포함된 경우 `device`로 기기별 행을 구분합니다. 웹사이트 시간은 별도 스트림인 `/app/webUsage`에 있으며 같은 방식으로 조회할 수 있습니다.

## 결과를 읽을 때 주의할 점

- **짧은 기간만 남습니다.** 데이터베이스도 리포트와 비슷한 주기로 정리되므로 약 4주가 나옵니다. 더 긴 기록이 필요하면 정기적으로 다시 실행하고 CSV를 각각 보관하세요.
- **스크린 타임과 다를 수 있습니다.** macOS 13부터 Apple은 많은 사용 데이터를 비공개 형식의 새 저장소 Biome(`~/Library/Biome`)에도 기록합니다. macOS 버전에 따라 `knowledgeC.db`에 일부 사용량이 빠질 수 있으며, 겹치는 세션이나 매우 짧은 세션도 Apple 리포트와 다르게 계산됩니다.
- **작동하지 않게 될 수 있습니다.** Apple은 테이블 구조를 공개하지 않으며 업데이트로 이름이 바뀌거나 비워질 수 있습니다. 결과가 없다면 `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;`로 해당 버전에 저장되는 스트림을 확인하세요.
- **‘Operation not permitted’ 오류**는 터미널에 전체 디스크 접근 권한이 아직 없거나, 부여한 뒤 터미널을 다시 시작하지 않았다는 뜻입니다.

파일에 관한 배경 설명은 [knowledgeC.db와 스크린 타임](/knowledgec-db-screen-time/)에 있습니다.

## Mac이 없다면: 스크린샷과 직접 기록

아이폰에는 조회할 수 있는 파일이 없습니다. 대신 다음과 같이 하세요.

- **설정 > 스크린 타임 > 일일 평균**(iOS 26 이전 버전: **앱 및 웹사이트 활동 모두 보기**)을 열고 각 **주** 또는 **일** 보기와 **가장 많이 사용한 앱** 목록을 캡처합니다.
- 날짜, 앱, 분 열이 있는 스프레드시트를 만들어 값을 입력합니다. 라이브 텍스트를 쓰면 스크린샷에서 숫자를 바로 복사할 수 있습니다.
- Numbers(**파일 > 다음으로 내보내기 > CSV**)나 Google Sheets에서 CSV로 저장합니다.

일별·앱별 기록에는 번거롭지만 주간 합계 정도라면 현실적인 방법입니다. **모든 기기에서 공유**를 켜서 아이폰 기록을 Mac으로 보낸 뒤 위 방법을 사용할 수도 있습니다. [아이폰 데이터 내보내기](/export-screen-time-data-iphone/)를 참고하세요.

## Screen Time History가 도움이 되는 경우

Mac 앱 [Screen Time History](/)는 전체 디스크 접근 권한으로 같은 데이터를 읽으므로 터미널이나 SQL이 필요 없습니다. 설치한 날부터 매일 저장하며, 모든 기기에서 공유가 켜져 있으면 아이폰도 포함됩니다. 전체 기록의 일별·앱별 시간을 내보낼 수 있지만 설치 전에 Apple이 삭제한 날짜는 내보낼 수 없습니다.
