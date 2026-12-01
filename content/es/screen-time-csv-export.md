---
title: ¿Se puede exportar Tiempo de uso a CSV o Excel?
description: Tiempo de uso de Apple no exporta a CSV. En el Mac puedes crear uno con sqlite3 desde knowledgeC.db; en el iPhone, con capturas y un registro a mano.
question: ¿Cómo exporto los datos de Tiempo de uso a un archivo CSV?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Desde Tiempo de uso de Apple, no: no tiene exportación a CSV ni a ningún otro formato.** En un Mac puedes generar tú mismo un CSV consultando la base de datos del sistema `knowledgeC.db` con la herramienta `sqlite3` que ya viene instalada, después de dar a Terminal acceso total al disco. Solo cubre más o menos las últimas cuatro semanas, y los números pueden no coincidir exactamente con el informe de Apple. Sin un Mac, la única vía es pasar a una hoja de cálculo los números de las capturas de pantalla.

## Crear un CSV desde knowledgeC.db en el Mac

1. Abre **menú Apple > Ajustes del Sistema > Privacidad y seguridad > Acceso total al disco**, actívalo para **Terminal** (si no aparece en la lista, añádelo con el botón **+**) y luego cierra Terminal y vuelve a abrirlo.
2. Crea una carpeta de trabajo: `mkdir -p ~/Desktop/screentime-copy`
3. Copia la base de datos y sus archivos auxiliares para no tocar nunca la original: `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. Comprueba que la copia se abre: `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` debería listar tablas, entre ellas `ZOBJECT` y `ZSOURCE`.
5. Ejecuta la consulta de abajo con salida CSV, guardándola en un archivo del escritorio.
6. Abre `screen-time.csv` en Numbers o Excel.
7. Vuelve a desactivar el acceso total al disco de Terminal si ya no lo necesitas.

La consulta suma el uso de cada app por día. Las marcas de tiempo de esta base de datos están en tiempo absoluto de Mac (segundos desde el 1 de enero de 2001), así que sumarles 978307200 las convierte en tiempo Unix normal:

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

`app` es el identificador del paquete, por ejemplo `com.apple.Safari`. `device` separa las filas de cada dispositivo cuando hay datos de otros dispositivos. El tiempo en sitios web va en otro flujo, `/app/webUsage`, que puedes consultar de la misma manera.

## Lee el resultado con cuidado

- **Es una ventana corta.** La base de datos se limpia más o menos al mismo ritmo que el informe, así que obtendrás unas cuatro semanas. Si quieres un historial más largo, repite la exportación con regularidad y guarda cada CSV.
- **Puede no coincidir con Tiempo de uso.** Desde macOS 13, Apple también guarda muchos datos de uso en un almacén más nuevo llamado Biome (`~/Library/Biome`), cuyo formato no está documentado. Según tu versión de macOS, a `knowledgeC.db` le puede faltar parte del uso, y las sesiones solapadas o muy cortas se cuentan de forma distinta que en el informe de Apple.
- **Puede dejar de funcionar.** Apple no documenta estas tablas y una actualización puede renombrarlas o vaciarlas. Si la consulta no devuelve nada, ejecuta `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` para ver qué flujos guarda tu versión.
- **"Operation not permitted"** significa que Terminal todavía no tiene acceso total al disco, o que no lo reiniciaste después de concedérselo.

Tienes más información sobre este archivo en [knowledgeC.db y Tiempo de uso](/knowledgec-db-screen-time/).

## Sin Mac: capturas de pantalla y un registro a mano

En el iPhone no hay ningún archivo que consultar. En su lugar:

- Abre **Ajustes > Tiempo de uso > Promedio diario** (en iOS 26 y versiones anteriores: **Ver toda la actividad (apps/sitios web)**) y haz capturas de cada vista de **Semana** o **Día** y de la lista **Más usadas**.
- Crea una hoja de cálculo con columnas de fecha, app y minutos, y copia los valores. Con Texto en vivo puedes copiar los números directamente de la captura.
- Guarda el archivo como CSV desde Numbers (**Archivo > Exportar a > CSV**) o desde Google Sheets.

Para datos diarios por app es pesado, pero para totales semanales es asumible. También puedes activar **Compartir entre dispositivos** para que el uso del iPhone llegue a un Mac y usar después el método anterior. Consulta [cómo exportar desde el iPhone](/export-screen-time-data-iphone/).

## Dónde ayuda Screen Time History

[Screen Time History](/) es una app para Mac que lee los mismos datos de Tiempo de uso con acceso total al disco, sin necesidad de Terminal ni de SQL. Conserva cada día desde que la instalas, incluido tu iPhone si Compartir entre dispositivos está activado, y exporta el tiempo diario por app de todo el historial. No puede exportar los días que Apple borró antes de instalarla.
