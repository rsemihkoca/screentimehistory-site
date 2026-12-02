---
title: Sdílet mezi zařízeními v Času u obrazovky nefunguje: co ověřit
description: Sdílet mezi zařízeními vyžaduje stejný účet Apple a zapnutí na každém zařízení. Ověřte obojí; synchronizace může mít několikahodinové zpoždění.
question: Proč nefunguje Sdílet mezi zařízeními v Času u obrazovky?
updated: 2026-12-01
related: screen-time-on-mac, screen-time-not-updating, screen-time-not-showing, mac-screen-time-history, screen-time-wrong
schema: howto
---
**Nejdřív ověřte dvě věci: stejný účet Apple a zapnutou volbu na každém zařízení.** Sdílet mezi zařízeními spojuje jen zařízení přihlášená ke stejnému účtu Apple. Apple uvádí, že volbu musíte samostatně zapnout na každém zařízení, které chcete zahrnout. Pokud je obojí správně, bývá problém v načasování: využívání se synchronizuje přes iCloud a může mít několikahodinové zpoždění, hlavně při uspání, odpojení od sítě nebo režimu nízké spotřeby.

## Správné nastavení Sdílet mezi zařízeními

1. Na iPhonu otevřete **Nastavení** a nahoře klepněte na své jméno. Poznamenejte si e-mail účtu Apple.
2. Na Macu otevřete **Nastavení systému** a nahoře na bočním panelu klikněte na své jméno. Ověřte, že jde o stejný účet Apple.
3. Na iPhonu přejděte do **Nastavení** > **Čas u obrazovky** > **Spravovat čas u obrazovky** a zapněte **Sdílet mezi zařízeními** (v iOS 26 a starších sjeďte dolů v **Nastavení** > **Čas u obrazovky**).
4. Na Macu přejděte do **Nastavení systému** > **Čas u obrazovky**, sjeďte dolů a zapněte **Sdílet mezi zařízeními**.
5. Ověřte, že je na obou zařízeních zapnutá **Aktivita v aplikacích a na webových stránkách**.
6. Připojte obě zařízení k Wi-Fi, odemkněte je a chvíli je nechte být.
7. Na Macu otevřete **Aktivita v aplikacích a na webových stránkách** a hledejte iPhone v místní nabídce **Zařízení**.

Kroky 3 a 5 zopakujte na každém iPadu, který chcete zahrnout.

## Co bývá špatně

### Různé účty Apple

Nejčastější nesoulad: Mac je přihlášený k jednomu účtu (starému, pracovnímu nebo někoho z rodiny) a iPhone k jinému. Čas u obrazovky je nespojí. Zařízení dítěte jsou jiný případ: rodiči se zobrazují přes Rodinné sdílení, ne přes Sdílet mezi zařízeními.

### Volba je zapnutá jen na jednom zařízení

Zapnutím na iPhonu ji nezapnete na Macu. Průvodce Applu výslovně vyžaduje zapnutí na každém zařízení.

### Zpoždění synchronizace

Synchronizace nemá pevný rozvrh. Mac může ukazovat používání iPhonu ze začátku dne nebo včerejší součet až dnes. Pokud je iPhone v místní nabídce **Zařízení**, ale s neaktuálními čísly, dejte tomu čas, než něco změníte. Zamčená či uspaná zařízení a zařízení v režimu nízké spotřeby se obvykle synchronizují později; poslední bod vychází ze zkušeností komunity, ne dokumentace Applu.

### Výrazně odlišné verze systému

Velmi rozdílné verze iOS a macOS mohou fungovat nejednotně. Nejjednodušší řešení je aktualizovat obě zařízení na současné verze.

### Potíže s iCloudem

Pokud má na zařízení potíže samotný iCloud (čeká na přihlášení nebo přijetí nových podmínek v Nastavení), může se zastavit i synchronizace Času u obrazovky. Hledejte upozornění pod svým jménem v Nastavení a Nastavení systému.

## Pokud se data stále nesynchronizují

Následují časté rady z komunitních fór Applu, ne oficiální postupy:

- Vypněte **Sdílet mezi zařízeními** na obou zařízeních, restartujte je a volbu znovu zapněte.
- Na Macu se odhlaste z účtu Apple a přihlaste se zpět. To může vynulovat Čas u obrazovky na Macu.
- Jako poslední možnost vypněte a zapněte aktivitu v aplikacích a na webových stránkách. Smaže to historii daného zařízení, proto nejdřív pořiďte snímky.

Pamatujte, že synchronizovaná data podléhají přibližně čtyřtýdennímu období Applu. Sdílet mezi zařízeními není dlouhodobý archiv; viz [historie Času u obrazovky na Macu](/mac-screen-time-history/).

## S čím pomůže Screen Time History

[Screen Time History](/) závisí při zahrnutí iPhonu na volbě Sdílet mezi zařízeními: čte využívání iPhonu synchronizované do Macu, takže synchronizace musí nejdřív fungovat. Potom aplikace uchovává každý synchronizovaný den od instalace, s iPhonem a Macem vedle sebe, místo aby data po přibližně čtyřech týdnech zmizela.
