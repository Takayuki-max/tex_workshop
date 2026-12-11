---
layout: ./../../../layouts/Layout.astro
title: "第四章 表紙の作成について"
description: "表紙の作成に関しての説明です。"
prev:
    title: "第三章: usepackageについて"
    url: "/lessons/usepackage/"
next:
    title: "第五章: 数式の作成について"
    url: "/lessons/formula/"
---

TeXには様々なコマンドがあり、全く同じ役割を果たす異なるコマンドがいくつか存在することもあります。

今回このページで紹介するのは一例ですので、普段TeXを利用する方で、異なるものを使用する、という方もいらっしゃると思いますが、ご了承ください。
# 文書のはじめ方

documentclassとusepackageの指定が終わったら、いよいよ出力される文書の作成に入ります。

TeXでは、出力により表示される部分は`\begin{document}と\end{document}`に挟まれた部分に限られます。

`\begin{document}`で出力部分の開始を宣言し、`end{docuemnt}`で出力部分の終わりを宣言する、ということです。

usepackageの下で文書の開始を宣言しましょう。

```tex
\documentclass{jlreq}
\usepackage{amsmath, mathtools, bm, amssymb, float, caption}
\begin{document}
```

続いて、`\begin{document}`の下に`\end{document}`で文書の終わりを宣言しましょう。

```tex
\documentclass{jlreq}
\usepackage{amsmath, mathtools, bm, amssymb, float, caption}
\begin{document}

\end{document}
```

そして、`\begin{document}`と`\end{document}`の間に文書を書いていきます。

# 中央揃えの方法

documentclassをjlreqにしている場合、Wordなどと同様に出力は基本的に左揃えになります。

しかし、表紙の作成などの際に中央揃えにしたい場合があります。

そのような場合は、以下のようにコマンドを入力します。

```tex
\begin{center}
中央揃えにしたい内容
\end{center}
```

これで`\begin{center}`と`\end{center}`の間に挟まれている部分が中央揃えになります。

# 文字サイズを大きくする場合

文字サイズを大きくしたい場合、以下のようにコマンドを入力します。

```tex
{\Large 文字サイズを大きくしたい内容}
```

これで文字サイズが大きくなります。なお、さらに文字サイズを大きくしたい場合は`\LARGE`や`\Huge`などを用いることもあります。

また、コマンドの後にはスペースを入力しておく癖をつけておくと良いでしょう。

# スペースを開ける場合

TeXではコマンドを入力する際に入力したスペースは（いくつか例外はありますが）基本的に出力には反映されないと考えてください。

スペースを入力したい場合は`\ `（`\`の後にスペースを入れる）で出力に反映させることができます。

```tex
{\Large TeX講習会\ レポート}
```

# 出力を確認する

TeXでは、エラーや間違いが起きていないか頻繁に確認することで、エラーの場所を特定しやすくなります。

数行書いたらすぐに出力を確認することを徹底しましょう。

出力は「Recompile」をクリックすることで確認することができます。

# 改行する場合

TeXではコマンドを入力する際の改行も基本的に出力には反映されないと考えてください。

改行したい場合は`\\`と入力することで出力に反映させることができます。

```tex
{\Large TeX講習会\ レポート}\\
```

また、何行か連続で改行したい場合、各行に何も入力せず`\\`を入力するとエラーになります。

```tex
誤った例
\\
\\
\\
\\
\\
```

何行か連続で改行したい場合は各行にスペースを入力しましょう。

```tex
正しい例
\ \\
\ \\
\ \\
\ \\
\ \\
```

# 日付の入力

日付は手で入力することもできますが、`\today`を用いることで自動で今日の日付を出力してくれます。

```tex
\today
```

# 改ページ

ページを区切り、新しいページに移動する場合は`\clearpage`を用います。

```tex
\clearpage
```

# 表紙の具体的なコマンド例
これらを合わせると、表紙は以下のようなコマンドで書くことができます。（まだ作成が終わっていない方は開かないようにしてください。）
<details>
    <summary>コマンドを見る</summary>

```tex
\documentclass{jlreq}
\usepackage{amsmath, mathtools, bm, amssymb, float, caption}
\begin{document}
\begin{center}
    {\Large TeX講習会 レポート}\\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    \ \\
    東大太郎\\
    \today
\end{center}
\clearpage
\end{document}
```

</details>


これで表紙の作成は終了です。
続いて、数式の入力方法の説明に移ります。