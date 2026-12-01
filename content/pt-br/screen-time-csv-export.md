---
title: Dá para exportar o Tempo de Uso para CSV?
description: O Tempo de Uso da Apple não exporta para CSV. No Mac, dá para gerar um com sqlite3 a partir do knowledgeC.db; no iPhone, use capturas de tela e anote.
question: Como exportar os dados do Tempo de Uso para um arquivo CSV?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Pelo Tempo de Uso da Apple, não: ele não exporta para CSV nem para nenhum outro formato.** No Mac, você mesmo pode gerar um CSV consultando o banco de dados do sistema `knowledgeC.db` com a ferramenta `sqlite3`, que já vem instalada, depois de dar Acesso Total ao Disco ao Terminal. Isso só cobre mais ou menos as últimas quatro semanas, e os números podem não bater exatamente com o relatório da Apple. Sem um Mac, o único caminho é digitar os números das capturas de tela numa planilha.

## Gerar um CSV a partir do knowledgeC.db no Mac

1. Abra **menu Apple > Ajustes do Sistema > Privacidade e Segurança > Acesso Total ao Disco**, ative o **Terminal** (use o botão **+** para adicioná-lo se ele não estiver na lista) e depois feche e abra o Terminal de novo.
2. Crie uma pasta de trabalho: `mkdir -p ~/Desktop/screentime-copy`
3. Copie o banco de dados e os arquivos que o acompanham, para nunca mexer no original em uso: `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. Confira se a cópia abre: `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` deve listar tabelas, entre elas `ZOBJECT` e `ZSOURCE`.
5. Rode a consulta abaixo com saída em CSV, gravando o resultado num arquivo na Mesa.
6. Abra o `screen-time.csv` no Numbers ou no Excel.
7. Desative de novo o Acesso Total ao Disco do Terminal se não precisar mais dele.

A consulta soma o uso de apps por dia e por app. As datas nesse banco estão em tempo absoluto do Mac, segundos desde 1º de janeiro de 2001, então somar 978307200 converte para o tempo Unix normal:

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

`app` é o identificador do pacote (bundle identifier), como `com.apple.Safari`. `device` separa as linhas de dispositivos diferentes quando há dados de outros aparelhos. O tempo em sites fica num fluxo separado, `/app/webUsage`, que você pode consultar do mesmo jeito.

## Leia o resultado com cuidado

- **A janela é curta.** O banco é limpo mais ou menos no mesmo ritmo do relatório, então você vai ter umas quatro semanas. Rode de novo com regularidade e guarde cada CSV se quiser um histórico mais longo.
- **Pode não bater com o Tempo de Uso.** Desde o macOS 13, a Apple também registra boa parte dos dados de uso num armazenamento mais novo chamado Biome (`~/Library/Biome`), cujo formato não é documentado. Dependendo da sua versão do macOS, o `knowledgeC.db` pode não ter parte do uso, e sessões sobrepostas ou muito curtas são contadas de forma diferente do relatório da Apple.
- **Pode parar de funcionar.** A Apple não documenta essas tabelas, e uma atualização pode renomeá-las ou esvaziá-las. Se a consulta não retornar nada, rode `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` para ver quais fluxos a sua versão guarda.
- **"Operation not permitted"** significa que o Terminal ainda não tem Acesso Total ao Disco, ou que você não reiniciou o Terminal depois de liberar o acesso.

Mais detalhes sobre o arquivo estão em [knowledgeC.db e o Tempo de Uso](/knowledgec-db-screen-time/).

## Sem Mac: capturas de tela e registro manual

No iPhone não existe arquivo para consultar. Em vez disso:

- Abra **Ajustes > Tempo de Uso > Média Diária** (no iOS 26 e anteriores: **Ver Todas as Atividades em Apps e Sites**) e faça uma captura de tela de cada vista **Semana** ou **Dia** e da lista **Mais Usados**.
- Crie uma planilha com colunas para data, app e minutos, e digite os valores. O Texto ao Vivo permite copiar os números direto da captura de tela.
- Salve o arquivo como CSV no Numbers (**Arquivo > Exportar Para > CSV**) ou no Google Planilhas.

É trabalhoso para dados diários por app, mas viável para totais semanais. Você também pode ativar **Sincronizar Entre Dispositivos** para que o uso do iPhone chegue a um Mac e então usar o método acima. Veja [como exportar do iPhone](/export-screen-time-data-iphone/).

## Onde o Screen Time History ajuda

O [Screen Time History](/) é um app para Mac que lê os mesmos dados do Tempo de Uso com Acesso Total ao Disco, então você não precisa de Terminal nem de SQL. Ele guarda todos os dias a partir do dia em que você o instala, incluindo o seu iPhone quando Sincronizar Entre Dispositivos está ativado, e exporta o tempo diário por app de todo o histórico. Não consegue exportar dias que a Apple apagou antes da instalação.
