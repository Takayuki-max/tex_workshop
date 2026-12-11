---
layout: ./../../../layouts/Layout.astro
title: "第三章 usepackgeについて"
description: "usepackageに関しての説明です。"
prev:
    title: "第二章: documentclassについて"
    url: "/lessons/documentclass/"
next:
    title: "第四章: 表紙の作成について"
    url: "/lessons/about_cover/"
---
このページではusepackageについて説明します。
なお、詳しい説明は[usepackageに関する詳しい説明](./../../book/usepackage_progressive/)をご覧ください。<br>
# usepackageとは

TeXでは、文書を作成する際にさまざまなコマンドを用います。

しかし、標準で用意されているコマンドだけでは、複雑な数式や図表の作成など、必要な機能を十分に扱えない場合があります。

また、TeXで作成する文書にはそれぞれ特徴があります。例えば、化学式が多いものや、物理定数を多く扱うもの、数学記号を多く用いるものなどです。

そこで、文書の目的や用途に応じて機能を追加できるように、さまざまなパッケージが用意されています。

例えば、数式を扱うための `amsmath` や `mathtools`、図を挿入するための `graphicx` などがあります。

`usepackage` は、これらのパッケージを読み込むためのコマンドです。

また、これらのパッケージは自分自身のものを作ることもできます。詳しくは[usepackageに関する詳しい説明](./../../book/usepackage_progressive/)をご覧ください。

# packageの指定方法

用いるパッケージの指定には`\usepackage{}`というコマンドを用います。

パッケージはいくつか用いることが多いです。

それぞれ`\usepackage{}`という形で書いて、改行して複数指定することもできますし、`\usepackage{}`の中で「,」で区切ることで複数指定することもできます。

```tex
\usepackage{amsmath}
\usepackage{mathtools}
\usepackage{float}
上の表記と下の表記は同じ意味です。
\usepackage{amsmath, mathtools, float}
```

今回は以下のパッケージを使用します。

 - amsmath
 - mathtools
 - bm
 - amssymb
 - float
 - caption

パッケージを指定するとコマンド全体は以下のようになります。

```tex
\documentclass{jlreq}
\usepackage{amsmath, mathtools, bm, amssymb, float, caption}
```

これでusepackageの指定は終了です。

続いて、実際の文書作成に進みましょう。