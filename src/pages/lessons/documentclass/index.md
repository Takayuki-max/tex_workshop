---
layout: ./../../../layouts/Layout.astro
title: "第二章 documentclassについて"
description: "documentclassに関しての説明です。"
prev:
    title: "第一章: overleafについて"
    url: "/lessons/overleaf/"
next:
    title: "第三章: usepackageについて"
    url: "/lessons/usepackage/"
---

このページではdocumentclassについて説明します。
なお、詳しい説明は[documentclassに関する詳しい説明](./../../book/documentclass_progressive/)をご覧ください。<br>
# documentclassとは
`documentclass` は、作成する文書の種類や基本的なレイアウトを指定するコマンドです。例えば、通常の文章や短いレポートには `article`、章立てのある長い報告書には `report`、書籍には `book` などを指定します。

今回は `jlreq` を用います。`jlreq` は、日本語の文章を作成するための文書クラスです。日本語の組版に関する要件に基づいて設計されており、レポートや書籍など、さまざまな文書の作成に利用できます。

また、`jlreq` では `article`、`report`、`book` に相当する文書構成を指定することもできます。そのため、日本語の文書を作成する際の選択肢の一つとして便利です。

# documentclassの指定方法
TeX文書の最初でdocumentclassの指定を行います。

documentclassの指定は`\documentclass{}`で行います。
`\`はWindowsでは￥マークの書いてあるキー、Macではoptionキーを押しながら￥マークの書いてあるキーを押すことで入力できます。

`{}`の中にdocumentclassを入力します。今回は`jlreq`と入力します。

すると以下のようになります。

```tex
\documentclass{jlreq}

```

これでdocumentclassの設定は終了です。

documentclassを設定する際に、レポート全体の文字サイズやフォントなどを指定することもできます。これらに関しては[documentclassに関する詳しい説明](./../../book/documentclass_progressive/)で説明します。

続いて、usepackageの設定に進みます。