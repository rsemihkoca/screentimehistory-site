---
title: Como exportar os dados do Tempo de Uso no Mac
description: O Tempo de Uso do Mac não tem botão de exportar. Copie o relatório à mão, consulte o banco de dados com sqlite3 (com Acesso Total ao Disco) ou use um app.
question: Como exportar os dados do Tempo de Uso no Mac?
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**Os Ajustes do Sistema não exportam o Tempo de Uso.** O painel do Tempo de Uso no Mac não tem opção de exportar, compartilhar nem salvar. Para tirar os dados de lá, você pode copiar o relatório à mão, ler o banco de dados por trás dele no Terminal ou usar um app que lê os dados do Tempo de Uso. Todas essas opções só alcançam o que a Apple ainda guarda, que são mais ou menos as últimas quatro semanas.

## Opção 1: copiar o relatório dos Ajustes do Sistema

1. Escolha **menu Apple > Ajustes do Sistema** e clique em **Tempo de Uso** na barra lateral.
2. Clique em **Atividade em Apps e Sites**.
3. Escolha um dispositivo, ou **Todos os Dispositivos**, no menu pop-up **Dispositivo**.
4. Use o menu pop-up de data para alternar entre um dia e uma semana, e os botões de seta para voltar no tempo.
5. Use o menu pop-up **Mostrar** abaixo do gráfico para listar apps ou categorias.
6. Faça uma captura de tela (**Shift-Command-4** e arraste sobre a janela) ou digite os números numa planilha.

Os painéis **Notificações** e **Ativações** do Tempo de Uso podem ser copiados do mesmo jeito. A página da Apple [View App & Website Activity in Screen Time on Mac](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac) explica cada controle.

Isso resolve para alguns totais semanais. Para números por app ao longo de muitos dias, fica lento.

## Opção 2: ler o banco de dados você mesmo (avançado)

O macOS registra o uso dos apps em bancos de dados do sistema, sendo o mais conhecido o `knowledgeC.db`, em `~/Library/Application Support/Knowledge/knowledgeC.db`. É um arquivo SQLite, e o macOS já vem com a ferramenta de linha de comando `sqlite3`, então dá para consultá-lo e salvar o resultado.

Em linhas gerais:

- Dê Acesso Total ao Disco ao Terminal em **Ajustes do Sistema > Privacidade e Segurança > Acesso Total ao Disco**. Sem isso, o macOS impede o Terminal de ler o arquivo.
- Copie o banco de dados (e os arquivos ao lado dele cujos nomes terminam em `-wal` e `-shm`) para uma pasta sua. Trabalhe só na cópia.
- Rode uma consulta que some o uso por app por dia e converta os registros de data e hora, que contam segundos a partir de 1º de janeiro de 2001.

Os comandos completos, com uma consulta de exemplo, estão em [exportar o Tempo de Uso para CSV](/screen-time-csv-export/). O que cada tabela significa está em [knowledgeC.db e o Tempo de Uso](/knowledgec-db-screen-time/).

Conheça os limites antes de começar. A Apple não documenta esses bancos de dados. Desde o macOS 13, boa parte dos dados de uso também é registrada num armazenamento mais novo chamado Biome (em `~/Library/Biome`), então o `knowledgeC.db` pode não conter tudo o que o relatório do Tempo de Uso mostra, e seus totais podem não bater exatamente com os da Apple. O formato pode mudar com qualquer atualização do macOS, e os registros cobrem a mesma janela curta do relatório.

## Opção 3: um app que lê os dados do Tempo de Uso

Um app com Acesso Total ao Disco pode fazer a leitura por você, guardar cada dia e exportar depois. O Acesso Total ao Disco é obrigatório porque é a única forma de o macOS permitir que um app leia os dados do Tempo de Uso.

## Incluindo o seu iPhone

O Mac só tem o uso do seu iPhone se **Sincronizar Entre Dispositivos** estiver ativado tanto no iPhone (**Ajustes > Tempo de Uso**) quanto no Mac (**Ajustes do Sistema > Tempo de Uso**), com a mesma Conta Apple. Aí o iPhone aparece no menu pop-up **Dispositivo** e o uso dele fica disponível no Mac. Veja [exportar a partir do iPhone](/export-screen-time-data-iphone/).

## Perguntas comuns

### É seguro dar Acesso Total ao Disco ao Terminal?

Isso permite que qualquer coisa que você rode no Terminal leia arquivos protegidos, então libere só enquanto precisar e desative depois em **Privacidade e Segurança > Acesso Total ao Disco**. Consultar uma cópia do banco de dados não altera os seus dados do Tempo de Uso.

### Por que não consigo exportar dados mais antigos?

Porque eles não existem mais. A Apple remove os dados do Tempo de Uso depois de cerca de quatro semanas, tanto do relatório quanto dos registros por trás dele.

### Dá para exportar o Tempo de Uso de um app só?

Sim: pelo caminho do banco de dados, você pode filtrar a consulta pelo identificador de pacote (bundle identifier) do app. Nos Ajustes do Sistema, escolha o app no menu pop-up **Mostrar** e copie os números dele.

## Onde o Screen Time History ajuda

O [Screen Time History](/) é um app para Mac com macOS 14 ou posterior que lê os dados do Tempo de Uso com Acesso Total ao Disco, guarda todos os dias a partir da instalação (incluindo o iPhone quando Sincronizar Entre Dispositivos está ativado) e exporta o tempo diário por app de todo o histórico. Ele não consegue exportar dias que a Apple apagou antes de você instalar.
