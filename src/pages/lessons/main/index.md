---
layout: ./../../../layouts/Layout.astro
title: "第五章 本文の作成について"
description: "本文の作成に関しての説明です。"
prev:
    title: "第四章: 表紙の作成について"
    url: "/lessons/about_cover/"
next:
    title: "第六章：数式の作成について"
    url: "/lessons/formula/"
---

# セクションの作成

セクションの作成は`\section`で行うことができます。

```tex
\section{セクション名}
```

`\section{}`とすると、セクション名の前に自動的にセクション番号が割り振られます。

自分でセクション番号を指定したい場合は`\section*{}`とします。

```tex
\section*{1. ベクトルの確認}
```

また、一つ下の階層のセクションを作る場合、`\subsection{}`とします。

```tex
\subsection{サブセクション名}
```

こちらも、自動でセクション番号が割り振られるため、セクション番号を指定したい場合は`\subsection*{}`と書きます。

```
\subsection*{1.1 ベクトルの表記}
```

さらに下の階層の場合、`\subsubsection{}`や`\subsubsubsection{}`とします。

# 改行と段落
TeXでは改行は`\\`で行います。
しかし、この改行では段落は変わりません。
段落が変わると頭に字下げされますが、`\\`で改行すると字下げがされません。
字下げする（段落を変える）ためには、コマンドを入力する際に一行空行を作ります。

```tex
段落を変えるためにはこのように空行を入れます。

これでこの行の文頭は字下げされます。
```

# 表の作成
TeXで表を作成する際には以下のようなコードで作成します。

```tex
\begin{table}
\begin{center}
\caption{}
\begin{tabular}{|l|l|l|} \hline
    \ & りんごの数 & みかんの数\\ \hline
    1人目 & 5 & 7\\ \hline
    2人目 & 11 & 13\\ \hline
    3人目 & 15 & 17\\ \hline
\end{tabular}
\end{center}
\end{table}
```

これの出力は以下のようになります。

<table class="center-table">
    <tr>
        <td>&nbsp;</td>
        <td>りんごの数</td>
        <td>みかんの数</td>
    </tr>
    <tr>
        <td>1人目</td>
        <td>5</td>
        <td>7</td>
    </tr>
    <tr>
        <td>2人目</td>
        <td>11</td>
        <td>13</td>
    </tr>
    <tr>
        <td>3人目</td>
        <td>15</td>
        <td>17</td>
    </tr>
</table>
