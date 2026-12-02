---
layout: ./../../../layouts/Layout.astro
title: "第一章 Overleafについて"
description: "Overleafに関しての説明です。"
prev:
    title: "第零章: TeXについての簡単な紹介"
    url: "/lessons/introduce_tex/"
next:
    title: "第二章: documentclassについて"
    url: "/lessons/documentclass/"
---
# Overleafの初期設定
ここでは、Overleafの設定を行います。<br>
講習会当日も説明しますが、少し複雑なのでここに設定方法を記載します。<br>
当日ついていけなくなった方や、やり方を復習したい方はこちらをご参照ください。<br>
1. GoogleなどでOverleafと検索し、[Overleafのページ](https://www.overleaf.com/)を開く。
1. アカウントがある場合、右上の「Log in」をクリックし、ログインを行う。アカウントがまだない場合、右上の「Sign up」をクリックし、アカウント作成を行う。（以下では、アカウントがない場合について説明します。アカウントがある方はログインをしてプロジェクトの作成を行ったら、[Lualatexへの設定](#config-for-lualatex)に進んでください。）

    <div style="text-align: center">
        <img src="/tex_workshop/img/overleaf_first.png" width = "400">
    </div>

1. 「Sign up」をクリックし、「Continue with Google」をクリックする。この操作はメールアドレスを入力して、パスワードを設定する方法で行っても問題ない。

    <div style="text-align: center">
        <img src="/tex_workshop/img/overleaf_second.png" width="400">
    </div>

1. アカウントを選択し、「次へ」をクリックする。
1. 無料体験の案内が表示される。ここでは「skip」をクリックする。
1. 名前の入力やアンケートが表示される。とりあえず回答する。
1. 回答が終わると、下のような画面が出るので、「Create a new project」、続いて「Blank project」を選択する。

    <div style="text-align: center">
        <img src="/tex_workshop/img/overleaf_third.png" width="400">
    </div>

1. projectの名前を決め、「create」をクリックする。
1. 以下のような画面が出てきたら、プロジェクトの作成に成功している。

    <div style="text-align: center">
        <img src="/tex_workshop/img/overleaf_fourth.png" width="400">
    </div>

ここまでで、overleafの初期設定は終了です。<br>
今回の講習会では、LuaLaTeXというものを用いてtex文書を作成するため、以下の手順も続けて行ってください。

<h1 id="config-for-lualatex">LuaLaTeXへの設定</h1> <!-- なんかうまくMDでID指定できなかったのでHTMLで指定 -->

続いて、LuaLaTeXへの設定方法を説明します。<br>
1. 左下の「Settings」ボタンをクリックする。

    <div style="text-align: center">
        <img src="/tex_workshop/img/overleaf_fifth.png" width="400">
    </div>

1. 下図のような画面が表示されるので、「pdfLaTeX」となっているところを「LuaLaTeX」に変更する。

    <div style="text-align: center">
        <img src="/tex_workshop/img/overleaf_sixth.png" width="400">
    </div>

1. 変更したら「Settings」画面を閉じ、エディタに書かれている内容をすべて削除する。（本来削除しなくても良いですが、今回は講習会なので...）

以上で、Overleafの設定は終了です。<br>
次の項目から、いよいよコードの執筆に入ります。