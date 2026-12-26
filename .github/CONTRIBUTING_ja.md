# コントリビューションガイド

[繁體中文](/.github/CONTRIBUTING.md) | [English](/.github/CONTRIBUTING_en.md) | **日本語** | [ไทย](/.github/CONTRIBUTING_th.md) | [Bahasa Indonesia](/.github/CONTRIBUTING_id.md) | [한국어](/.github/CONTRIBUTING_ko.md)

協力していただきありがとうございます！まず[行動規範](/.github/i18n/CODE_OF_CONDUCT_ja.md)をお読みください。issue や PR は README にあるどの言語で書いても構いません。返信は繁体字中国語か英語になることがあります。

> 本プロジェクトは LINEヤフー株式会社（LY Corporation）の公式プロジェクトではありません。LINE プラットフォーム自体（LINE アプリ、Messaging API、LIFF、LINE ログイン）の問題は LINE の公式窓口に報告してください。

## 協力できること

| やりたいこと | 方法 |
|---|---|
| インストールや使い方の質問、話し合いたいアイデア | [Discussions](https://github.com/Scorpio-meow/LINE-skill/discussions) で質問する |
| LINE の仕様が変わった、リンクが切れている | 「Outdated LINE info or broken link」（LINE の情報が古い・リンク切れ）の issue を作成し、公式の出典を添える |
| skill に書かれていない落とし穴にはまった | 「Feature request or new gotcha」（新機能・新しい落とし穴）の issue を作成するか、`references/gotchas/` に追加する PR を直接送る |
| スクリプトがエラーになる、skill どおりに動いた AI が間違える | 「Bug report」（バグ報告）の issue を作成する |
| ドキュメントが分かりにくい、翻訳の誤り、アクセシビリティの問題 | 該当する issue を作成するか、PR を直接送る |
| セキュリティの脆弱性 | **issue は作成せず**、[SECURITY.md](/.github/SECURITY_ja.md) に従って非公開で報告する |

大きめの変更（スクリプトの新しいコマンド、`SKILL.md` の手順の変更、gotcha ファイルの追加）は、先に issue で相談してください。

## skill の変更

まず [`SKILL.md`](/skills/line-dev/SKILL.md) を読んでください。PR は次の点に沿ってレビューします。

1. **公式ドキュメントの写しを含めない**：仕様は必ずその場で [LINE Developers](https://developers.line.biz/) を確認します。引用するときは、大量に貼り付けず、URL か `line_docs.py` で検索できる節の名前を書きます。
2. **落とし穴の項目は形式が決まっています**：症状またはルール → 原因 → 対処の順に書き、`Re-check:` で公式ページを添えます（パスは `https://developers.line.biz/en/` からの相対パス）。変わりうる数値には「(at the time of writing)」と付け、ファイル冒頭の確認年月も更新してください。
3. **`SKILL.md` は AI が読むためのもの**：英語で短く正確に書き、詳細は `references/` に 1 トピック 1 ファイルで置きます。
4. **スクリプトは Python 3.8 以上の標準ライブラリだけを使う**。
5. **token と secret の扱いを緩めない**：環境変数か `--env-file` からのみ読み込み、表示もファイルへの書き込みもしません。`line_api.py` が接続するのは `api.line.me` と `api-data.line.me` だけ、`line_docs.py` は GitHub だけです。`webhook_tools.py` はユーザーが指定した URL にだけリクエストを送り、送るのは署名だけです。
6. **書き込み系の操作はデフォルトで dry-run**：`--yes` がなければ、実際の送信や設定の変更はできないようにします。新しいコマンドも同様で、`SKILL.md` の Safety tiers に載せます。

## 開発環境

```bash
git clone https://github.com/Scorpio-meow/LINE-skill.git
cd LINE-skill
```

編集中のバージョンを AI ツールに直接読み込ませるには、インストール済みの `line-dev` を削除してからリンクを作成します。以下は Claude Code の例です。ほかのツールのフォルダーは[インストールガイド](/INSTALL_ja.md#ツール別の-skill-フォルダー)を参照してください。

macOS／Linux：

```bash
ln -s "$PWD/skills/line-dev" ~/.claude/skills/line-dev
```

Windows PowerShell（junction の作成に管理者権限は不要です）：

```powershell
New-Item -ItemType Junction -Path "$HOME\.claude\skills\line-dev" -Target "$PWD\skills\line-dev"
```

## 変更の確認

現時点では自動テストはありません。少なくとも次のコマンドは実行してください（Windows では `python` または `py -3`）。

```bash
# 3 つのスクリプトがすべて起動すること（構文エラーはここで分かる）
python3 skills/line-dev/scripts/line_api.py -h
python3 skills/line-dev/scripts/line_docs.py -h
python3 skills/line-dev/scripts/webhook_tools.py -h

# token 不要の実際の操作
python3 skills/line-dev/scripts/webhook_tools.py sample text
python3 skills/line-dev/scripts/line_docs.py section "Send push message"
```

- **Python 3.8 との互換性**：3.9 以降で追加された構文や関数（`list[str]` の型ヒント、`str.removeprefix`、`match` など）は使わないでください。[uv](https://docs.astral.sh/uv/) があれば、3.8 で実行できます：`uv run --no-project --python 3.8 python skills/line-dev/scripts/line_api.py -h`。
- **Webhook 関連の機能を変更した場合**：ローカルの Webhook に対して `webhook_tools.py selftest <url>` を実行してください。
- **`line_api.py` の書き込み系コマンドを変更した場合**：`--yes` なしではリクエストを表示するだけであることを確認してください。実際に送信するときは、自分のテスト用チャネルを使ってください。
- **`SKILL.md` や gotchas を変更した場合**：[`evals/`](/evals) の関連する問題を変更前と変更後に 1 回ずつ実行し、合格した基準の数を PR に書いてください。AI ツールに問題文を貼り付けて、手作業で採点しても構いません。大きなトピックを追加する場合は、新しい問題も歓迎します。
  - `evals.json` には 5 問（採点基準は `expectations`）、残りの 5 問は 1 問ずつフォルダーがあります（採点基準は `graders/`）。
  - `files/richmenu/` は、わざとエラーを仕込んだリッチメニューの素材です。3 問目では、ランダムに生成した偽の token である `fake-env.txt` を作業フォルダーにコピーして、`.env` に名前を変えてください。
  - skill の説明（description）を変更した場合は、`trigger-queries.json` で、必要なときにだけ読み込まれることを確認してください。

## ドキュメントと翻訳

- 繁体字中国語がメインのバージョンです。内容を変更したら、ほかの言語版も更新してください。書けない言語は PR にその旨を書いておけば、メンテナーが補います。
- 注目すべき変更は [`CHANGELOG.md`](/CHANGELOG.md) の `[Unreleased]` ブロックに、[Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に従って記録してください。
- skill の内容（`scripts/` と `references/` を含む）を変えたら、`SKILL.md` の `metadata.version` を上げてください（例：1.0 → 1.1）。`CHANGELOG.md` と Agensi も同じ番号を使います。

## PR を送る

- 1 つの PR で行うことは 1 つだけにしてください。
- commit メッセージは [Conventional Commits](https://www.conventionalcommits.org/ja/v1.0.0/) 形式で書き、skill 自体を変更するときは `line-dev` スコープを付けます。例：`fix(line-dev): 擋下 line_docs.py 的路徑穿越`、`docs: 更新評測結果`。説明はどの言語で書いても構いません。
- **本物の token、secret、userId、groupId は絶対に commit しないでください。** サンプルやテスト素材には、必ずランダムに生成した偽の値を使ってください。
- PR テンプレートに沿って、何をしたか、どうテストしたかを記入してください。

## ライセンス

あなたの貢献は本プロジェクトの [MIT ライセンス](/LICENSE)のもとで公開されます。
