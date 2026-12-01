---
title: Cómo exportar los datos de Tiempo de uso en el Mac
description: Tiempo de uso en el Mac no tiene botón para exportar. Puedes copiar el informe a mano, consultar la base de datos con sqlite3 tras dar acceso total al disco o usar una app.
question: ¿Cómo exporto los datos de Tiempo de uso en mi Mac?
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**Ajustes del Sistema no puede exportar Tiempo de uso.** En el panel Tiempo de uso del Mac no hay ninguna opción para exportar, compartir ni guardar. Para sacar los datos puedes copiar el informe a mano, leer tú mismo la base de datos que hay debajo con Terminal o usar una app que lea los datos de Tiempo de uso. Con cualquiera de estos métodos solo llegas a lo que Apple todavía conserva, más o menos las últimas cuatro semanas.

## Opción 1: copiar el informe desde Ajustes del Sistema

1. Elige **menú Apple > Ajustes del Sistema** y haz clic en **Tiempo de uso** en la barra lateral.
2. Haz clic en **Actividad de apps y sitios web**.
3. Elige un dispositivo, o **Todos los dispositivos**, en el menú desplegable **Dispositivo**.
4. Usa el menú desplegable de fecha para cambiar entre un día y una semana, y los botones de flecha para retroceder.
5. Usa el menú desplegable que hay debajo de la gráfica para mostrar apps o categorías (**Mostrar apps** / **Mostrar categorías**).
6. Haz una captura de pantalla (**Mayúsculas + Comando + 4** y arrastra sobre la ventana) o pasa las cifras a una hoja de cálculo.

Los apartados **Notificaciones** y **Consultas del dispositivo** de Tiempo de uso se pueden copiar igual. La página de Apple [Ver la actividad de apps y sitios web en Tiempo de uso del Mac](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac) explica cada control.

Sirve para unos cuantos totales semanales. Para cifras por app de muchos días se vuelve lento.

## Opción 2: leer la base de datos tú mismo (avanzado)

macOS registra el uso de las apps en bases de datos del sistema, la más conocida `knowledgeC.db`, en `~/Library/Application Support/Knowledge/knowledgeC.db`. Es un archivo SQLite y macOS incluye la herramienta de línea de comandos `sqlite3`, así que puedes consultarlo y guardar el resultado.

A grandes rasgos:

- Da acceso total al disco a Terminal en **Ajustes del Sistema > Privacidad y seguridad > Acceso total al disco**. Sin él, macOS impide que Terminal lea el archivo.
- Copia la base de datos (y los archivos que tiene al lado cuyo nombre termina en `-wal` y `-shm`) a una carpeta tuya. Trabaja solo con la copia.
- Ejecuta una consulta que sume el uso por app y por día y convierte las marcas de tiempo, que cuentan segundos desde el 1 de enero de 2001.

Los comandos completos, con una consulta de ejemplo, están en [exportar Tiempo de uso a CSV](/screen-time-csv-export/). Lo que significa cada tabla está en [knowledgeC.db y Tiempo de uso](/knowledgec-db-screen-time/).

Conoce los límites antes de empezar. Apple no documenta estas bases de datos. Desde macOS 13, gran parte de los datos de uso también se registra en un almacén más nuevo llamado Biome (en `~/Library/Biome`), así que puede que `knowledgeC.db` no contenga todo lo que muestra el informe de Tiempo de uso y que tus totales no coincidan exactamente con los de Apple. El formato puede cambiar con cualquier actualización de macOS y los registros abarcan la misma ventana corta que el informe.

## Opción 3: una app que lea los datos de Tiempo de uso

Una app con acceso total al disco puede leer los datos por ti, guardar cada día y exportarlo más adelante. El acceso total al disco es imprescindible porque es la única forma en que macOS permite a una app leer los datos de Tiempo de uso.

## Incluir tu iPhone

El Mac solo tiene el uso de tu iPhone si **Compartir entre dispositivos** está activado tanto en el iPhone (**Ajustes > Tiempo de uso**) como en el Mac (**Ajustes del Sistema > Tiempo de uso**), con la misma cuenta de Apple. Entonces el iPhone aparece en el menú desplegable **Dispositivo** y su uso está disponible en el Mac. Consulta [exportar desde el iPhone](/export-screen-time-data-iphone/).

## Preguntas frecuentes

### ¿Es seguro dar acceso total al disco a Terminal?

Permite que cualquier cosa que ejecutes en Terminal lea archivos protegidos, así que dáselo solo mientras lo necesites y desactívalo después en **Privacidad y seguridad > Acceso total al disco**. Consultar una copia de la base de datos no modifica tus datos de Tiempo de uso.

### ¿Por qué no puedo exportar datos más antiguos?

Porque ya no existen. Apple elimina los datos de Tiempo de uso al cabo de unas cuatro semanas, tanto del informe como de los registros que hay debajo.

### ¿Puedo exportar Tiempo de uso de una sola app?

Sí: con la base de datos puedes filtrar la consulta por el identificador de paquete (bundle identifier) de la app. En Ajustes del Sistema, elige la app en el menú desplegable de debajo de la gráfica y copia sus cifras.

## Dónde ayuda Screen Time History

[Screen Time History](/) es una app para Mac con macOS 14 o posterior que lee los datos de Tiempo de uso gracias al acceso total al disco, conserva cada día desde la instalación (incluido el iPhone si Compartir entre dispositivos está activado) y exporta el tiempo diario por app de todo el historial. No puede exportar los días que Apple borró antes de que la instalaras.
