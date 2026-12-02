---
title: Exporter son temps d’écran en CSV : est-ce possible ?
description: « Temps d’écran » n’exporte pas en CSV. Sur Mac, tu peux en créer un avec sqlite3 depuis knowledgeC.db ; sur iPhone, captures d’écran et relevé manuel.
question: Comment exporter les données Temps d’écran dans un fichier CSV ?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Pas depuis « Temps d’écran » d’Apple : il n’existe aucune exportation, ni en CSV ni dans un autre format.** Sur Mac, tu peux créer un CSV toi-même en interrogeant la base de données système `knowledgeC.db` avec l’outil intégré `sqlite3`, après avoir donné l’accès complet au disque à Terminal. Cela ne couvre qu’environ les quatre dernières semaines, et les chiffres peuvent ne pas correspondre exactement au rapport d’Apple. Sans Mac, la seule solution est de recopier les chiffres de tes captures d’écran dans un tableur.

## Créer un CSV à partir de knowledgeC.db sur Mac

1. Ouvre **menu Pomme > Réglages Système > Confidentialité et sécurité > Accès complet au disque**, active-le pour **Terminal** (utilise le bouton **+** pour l’ajouter s’il n’apparaît pas), puis quitte et rouvre Terminal.
2. Crée un dossier de travail : `mkdir -p ~/Desktop/screentime-copy`
3. Copie la base de données et ses fichiers associés, pour ne jamais toucher à l’original : `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. Vérifie que la copie s’ouvre : `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` doit lister des tables dont `ZOBJECT` et `ZSOURCE`.
5. Lance la requête ci-dessous en sortie CSV, en l’envoyant dans un fichier sur ton bureau.
6. Ouvre `screen-time.csv` dans Numbers ou Excel.
7. Désactive à nouveau l’accès complet au disque pour Terminal si tu n’en as plus besoin.

La requête additionne l’utilisation par jour et par app. Dans cette base, les horodatages sont en temps absolu Mac, c’est-à-dire en secondes depuis le 1er janvier 2001 : ajouter 978307200 les convertit en temps Unix classique.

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

`app` est l’identifiant de bundle, par exemple `com.apple.Safari`. `device` sépare les lignes des différents appareils lorsque des données d’autres appareils sont présentes. Le temps passé sur les sites web se trouve dans un flux distinct, `/app/webUsage`, que tu peux interroger de la même façon.

## Lis le résultat avec prudence

- **La période est courte.** La base est purgée à peu près au même rythme que le rapport, donc tu obtiendras environ quatre semaines. Relance la requête régulièrement et garde chaque CSV si tu veux un historique plus long.
- **Les chiffres peuvent différer de « Temps d’écran ».** Depuis macOS 13, Apple enregistre aussi une grande partie des données d’utilisation dans un stockage plus récent appelé Biome (`~/Library/Biome`), dont le format n’est pas documenté. Selon ta version de macOS, il peut manquer des données dans `knowledgeC.db`, et les sessions qui se chevauchent ou très courtes ne sont pas comptées comme dans le rapport d’Apple.
- **Ça peut cesser de fonctionner.** Apple ne documente pas ces tables, et une mise à jour peut les renommer ou les vider. Si la requête ne renvoie rien, lance `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` pour voir quels flux ta version enregistre.
- **« Operation not permitted »** signifie que Terminal n’a pas encore l’accès complet au disque, ou que tu n’as pas redémarré Terminal après l’avoir accordé.

Plus de détails sur ce fichier dans [knowledgeC.db et Temps d’écran](/knowledgec-db-screen-time/).

## Sans Mac : captures d’écran et relevé manuel

Sur iPhone, il n’y a aucun fichier à interroger. À la place :

- Ouvre **Réglages > Temps d’écran > Moyenne quotidienne** (sous iOS 26 et versions antérieures : **Voir toute l’activité (apps et sites web)**) et fais une capture de chaque vue **Semaine** ou **Jour** ainsi que de la liste **Plus utilisées**.
- Crée un tableur avec des colonnes date, app et minutes, et saisis les valeurs. Texte en direct te permet de copier les chiffres directement depuis une capture d’écran.
- Enregistre le fichier en CSV depuis Numbers (**Fichier > Exporter vers > CSV**) ou Google Sheets.

C’est fastidieux pour des données quotidiennes par app, mais réaliste pour des totaux hebdomadaires. Tu peux aussi activer **Partager entre les appareils** pour que l’utilisation de ton iPhone arrive sur un Mac, puis utiliser la méthode ci-dessus. Voir [exporter depuis l’iPhone](/export-screen-time-data-iphone/).

## Ce que Screen Time History apporte

[Screen Time History](/) est une app Mac qui lit les mêmes données « Temps d’écran » grâce à l’accès complet au disque, sans Terminal ni SQL. Elle conserve chaque jour à partir de son installation, iPhone compris si « Partager entre les appareils » est activé, et exporte le temps quotidien par app pour tout l’historique. Elle ne peut pas exporter les jours qu’Apple a supprimés avant son installation.
