# LINE-skill

[繁體中文](README.md) | [English](README_en.md) | **日本語** | [ไทย](README_th.md) | [Bahasa Indonesia](README_id.md) | [한국어](README_ko.md)

AI コーディングアシスタント向けの Agent Skill **`line-dev`** です。Claude、Codex、GitHub Copilot、Cursor、Gemini CLI などのツールが、LINE プラットフォームの開発・デバッグ・運用をより確実に行えるようにします。対象は Messaging API の Webhook、応答／プッシュメッセージとメッセージ通数、Flex Message、リッチメニュー、グループ向けボット、LIFF、LINE ミニアプリ、LINE ログイン、オーディエンス配信とメッセージの統計です。オープンな [Agent Skills](https://agentskills.io) 形式（フォルダー 1 つと `SKILL.md` 1 つ）を採用しているので、この形式に対応したツールならどれでも使えます。

- **仕様は必ずその場で公式ドキュメントを確認**：skill にはドキュメントの写しを含めず、「トピック → 公式 URL」の索引と検索スクリプトだけを同梱しています。数値・制限・料金が関わるときは、AI がその場で GitHub 上の公式 Markdown 原稿（developers.line.biz の同期元）を確認し、developers.line.biz の出典を添えます。
- **実戦で見つけた落とし穴リスト**：署名検証には raw body を使う、Webhook には約 2 秒以内に応答する、応答トークンは一度きりですぐに失効する、グループへのプッシュは人数分カウントされる、未認証アカウントではグループメンバーを一覧取得できない、textV2 のメンションの書き方とエスケープ、Flex のサイズと URI の制限、リッチメニュー画像の制限と優先順位、LIFF の ID トークンの有効期限とバックエンドでの検証、プロバイダーが違うと userId が一致しない、古い LIFF SDK がブロックされる、ミニアプリのサービスメッセージ用トークンは送信のたびに変わる、ナローキャストが 202 を返しても誰にも届かない……。どれも「症状 → 原因 → 対処 → 公式ページ」の形でまとめています。
- **LINE API を直接操作**：Python 標準ライブラリだけで動くスクリプトを同梱しています。書き込み系の操作はデフォルトで dry-run のみで、確認後に `--yes` を付けたときだけ実際に実行します。token／secret は環境変数か `.env` からのみ読み込み、出力には表示しません。

> 本プロジェクトは LINEヤフー株式会社（LY Corporation）の公式プロジェクトではありません。LINE は LINEヤフー株式会社の商標です。

## クイックスタート

[`skills`](https://github.com/vercel-labs/skills) コマンド 1 行でインストールできます。PC 上の AI ツールを検出して、それぞれのフォルダーに配置します。

```bash
bunx skills add Scorpio-meow/LINE-skill --skill line-dev -g
```

- `-g` はユーザーディレクトリにインストールします（すべてのプロジェクトで使用可能）。`-g` を外すと現在のプロジェクトにだけインストールします。
- 特定のツールにだけ入れる場合は `-a` を付けます（例：`-a claude-code -a codex`）。各ツールの値は[インストールガイドの表](INSTALL_ja.md#ツール別の-skill-フォルダー)を参照してください。
- [Bun](https://bun.sh) がない場合は、`bunx` を `npx` に置き換えても使えます。

インストール後、LINE 開発に関する質問をすると自動的に有効になります。例：

> LINE ボットの応答トークンはどれくらいで失効しますか？

skill が読み込まれていれば、回答はまず公式ドキュメントを確認し、developers.line.biz へのリンクを添えます。初めてスクリプトを実行するとき、多くのツールはコマンドの実行やネットワーク接続の許可を求めます。

## インストール

ほかのツール、手動インストール、Claude アプリ、ChatGPT、Agensi でのインストール方法と、更新・削除の方法は[インストールガイド](INSTALL_ja.md)を参照してください。

## スクリプトの使い方

skill はこれらのスクリプトを自動で呼び出しますが、直接使うこともできます。Python 3.8 以上が必要で、パッケージのインストールは不要です（Windows では `python` または `py -3`）。

```bash
# 公式ドキュメントを検索（その場で取得し 1 日キャッシュ。git があれば全文検索に対応）
python3 skills/line-dev/scripts/line_docs.py search "loading animation"
python3 skills/line-dev/scripts/line_docs.py section "Send push message"
python3 skills/line-dev/scripts/line_docs.py page messaging-api/pricing --grep count

# Messaging API：token は環境変数に入れるか、--env-file でプロジェクトの .env を指定
export LINE_CHANNEL_ACCESS_TOKEN=...
python3 skills/line-dev/scripts/line_api.py info                     # ボット情報
python3 skills/line-dev/scripts/line_api.py quota                    # 今月の上限と使用量
python3 skills/line-dev/scripts/line_api.py validate push card.json  # メッセージ形式を検証（送信はしない）
python3 skills/line-dev/scripts/line_api.py push --to Uxxxx --text "テスト"        # dry-run：送信内容を表示するだけ
python3 skills/line-dev/scripts/line_api.py push --to Uxxxx --text "テスト" --yes  # 実際に送信
python3 skills/line-dev/scripts/line_api.py richmenu-validate menu.json --image menu.png
python3 skills/line-dev/scripts/line_api.py richmenu-deploy menu.json menu.png --default        # dry-run
python3 skills/line-dev/scripts/line_api.py followers                # 友だち数、ターゲットリーチ、ブロック数
python3 skills/line-dev/scripts/line_api.py narrowcast-status REQUEST_ID  # ナローキャストの進行状況と失敗理由
python3 skills/line-dev/scripts/line_api.py webhook-test

# Webhook のデバッグ：secret は環境変数に入れる
export LINE_CHANNEL_SECRET=...
python3 skills/line-dev/scripts/webhook_tools.py selftest http://localhost:3000/webhook
python3 skills/line-dev/scripts/webhook_tools.py simulate http://localhost:3000/webhook postback --source group
python3 skills/line-dev/scripts/webhook_tools.py sample memberJoined
```

`selftest` は 4 つのリクエストを順に送ります：LINE Developers コンソールの「検証」（空の `events`）、正しい署名のイベント、誤った署名、署名なし。あわせて、応答が LINE の 2 秒のタイムアウトを超えていないかも確認します。

## プロジェクト構成

```
skills/line-dev/
├── SKILL.md                      # メインの説明（AI 向け、英語）
├── references/
│   ├── doc-map.md                # 公式ドキュメントの索引：URL の規則、ページ一覧、API リファレンスのアンカー、OpenAPI、ステータスページ、提供終了のお知らせ
│   └── gotchas/                  # 実戦の落とし穴と設計パターン。トピック別のファイルで、AI は必要なものだけ読む
│       ├── webhooks-and-hosting.md
│       ├── messaging.md
│       ├── groups-and-mentions.md
│       ├── rich-menus.md
│       ├── liff-and-login.md
│       ├── mini-app.md
│       ├── audiences-and-insights.md
│       └── security-and-architecture.md
└── scripts/
    ├── line_docs.py              # 公式ドキュメントをその場で検索：全文検索、API リファレンスの節、ガイドページを取得（引用できる URL 付き）
    ├── line_api.py               # Messaging API 操作 CLI（dry-run 優先）
    └── webhook_tools.py          # 署名の計算・検証、LINE からの Webhook 送信を模擬、ワンコマンドの selftest
evals/                            # この skill の開発に使ったテストシナリオ
.github/                          # コミュニティ文書（コントリビューションガイド、行動規範、セキュリティポリシー、アクセシビリティ方針、サポート）と issue／PR テンプレート
```

## 安全設計

- push／multicast／broadcast、Webhook の設定、リッチメニューの公開・デフォルト設定・デフォルト解除・削除、ボットのグループ退出などの書き込み操作は、`--yes` がなければ dry-run だけを行います。まず検証し、完全なリクエストに加えて、送信先の種類、グループの人数（グループへのプッシュは人数分カウントされる）、今月の残り通数を表示します。
- メッセージ送信時には自動で `X-Line-Retry-Key` を付けるので、タイムアウト後に再試行しても重複して送信されません。
- `line_api.py` は `api.line.me` と `api-data.line.me` にのみ、`line_docs.py` はドキュメント取得のため GitHub にのみ接続し、`webhook_tools.py` は指定した URL にのみリクエストを送ります（送るのは署名で、secret は送りません）。token／secret が出力に表示されることはありません。
- skill はあなたの PC（または AI ツールの実行環境）でスクリプトを実行します。インストール前に `SKILL.md` と `scripts/` の中身を確認できます。

## 公式ドキュメントの出典

この skill が参照する公式ドキュメントは、[LINE Developers](https://developers.line.biz/) と、その Markdown 原稿 [line/line-developers-docs-source](https://github.com/line/line-developers-docs-source)（README で AI ツールでの利用が明示的に許可されています）です。公式ドキュメントは継続的に更新されるため、skill には索引だけを置き、写しは含めていません。

## テスト結果

テストシナリオは 9 つあります：

- `evals/evals.json` の 5 つ（採点基準は合計 49 項目）：Webhook の 401 のデバッグ、グループボットの仕様確認、リッチメニューの公開、LIFF でのユーザー認証、グループボットのコードレビュー。`evals/files/richmenu/` はわざとエラーを仕込んだリッチメニューの素材です。`fake-env.txt` はランダムに生成した偽の token で、シナリオ 3 を実行するときは作業フォルダーにコピーして `.env` に名前を変えてください（問題文で token が `.env` にあるとしているため）。
- `evals/` の下の 4 つのフォルダー（1.2 で追加、合計 45 項目）：古い LIFF SDK のブロック、MINI App のサービスメッセージ、誰にも届かないナローキャスト、タブ付きリッチメニューの撤去。

**skill あり／なしの比較**（2026-12、1.2）：9 シナリオを Claude Sonnet 5.6 で実行し、Claude Opus 5.6 がブラインド採点しました。skill なしのほうも、自分で Web を検索して公式ドキュメントを読めます。

| シナリオ | skill あり | skill なし |
|---|---|---|
| Webhook の 401 のデバッグ | 8/8 | 6/8 |
| グループボットの仕様確認 | 11/11 | 10/11 |
| リッチメニューの公開 | 10/10 | 9/10 |
| LIFF でのユーザー認証 | 10/10 | 8/10 |
| 古い LIFF SDK のブロック | 10/10 | 9/10 |
| タブ付きリッチメニューの撤去 | 15/15 | 14/15 |
| 誰にも届かないナローキャスト | 10/10 | 9/10 |
| グループボットのコードレビュー、MINI App のサービスメッセージ | 20/20 | 20/20 |
| 合計 | 94/94 | 85/94 |

- 所要時間はほぼ同じで、skill ありのほうがトークン使用量は 13% 多くなりました。

**トリガーテスト**（2026-12）：この skill を使うべき 10 文と、似ているが使うべきでない 10 文を、Claude Opus 5.6 で各 3 回実行しました。1.2 は 60 回すべて正しく判定しました。質問文は `evals/trigger-queries.json` にあります。読み込んだのは Claude Code の組み込み skill とこの skill だけなので、ほかの skill を多く入れている環境では結果が変わる可能性があります。

## コントリビューション

古くなった LINE の仕様の報告、落とし穴の追加、スクリプトやドキュメントの改善を歓迎します。

- 流れ、skill の方針、変更の確認方法：[コントリビューションガイド](.github/CONTRIBUTING_ja.md)
- [行動規範](.github/i18n/CODE_OF_CONDUCT_ja.md)
- セキュリティの脆弱性は公開の issue にせず、[セキュリティポリシー](.github/SECURITY_ja.md)に従って非公開で報告してください。
- アクセシビリティの状況と既知の制限：[アクセシビリティ方針](.github/ACCESSIBILITY_ja.md)

## ライセンス

[MIT](LICENSE)
