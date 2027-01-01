# LINE-skill

[繁體中文](README.md) | [English](README_en.md) | **日本語** | [ไทย](README_th.md) | [Bahasa Indonesia](README_id.md) | [한국어](README_ko.md)

AI コーディングアシスタント向けの Agent Skill **`line-dev`** です。Claude、Codex、GitHub Copilot、Cursor、Gemini CLI などのツールが、LINE プラットフォームの開発・デバッグ・運用をより確実に行えるようにします。対象は Messaging API の Webhook、応答／プッシュメッセージとメッセージ通数、Flex Message、リッチメニュー、グループ向けボット、LIFF、LINE ミニアプリ、LINE ログイン、オーディエンス配信とメッセージの統計です。オープンな [Agent Skills](https://agentskills.io) 形式に対応したツールならどれでも使えます。

- **仕様はその場で確認**：数値・制限・料金は、LINE 公式の [Markdown 原稿](https://github.com/line/line-developers-docs-source)（AI ツールでの利用が明示的に許可されています）をその場で確認し、[developers.line.biz](https://developers.line.biz/) へのリンクを添えます。skill に含まれるのは索引と検索スクリプトで、ドキュメントの写しはありません。
- **実戦で見つけた落とし穴**：例えば、署名は raw body で検証する、応答トークンは一度しか使えない、グループへのプッシュは人数分カウントされる、ナローキャストが 202 を返しても誰にも届かないことがある、などです。どれも症状・原因・対処・公式ページをまとめています。
- **LINE API を直接操作**：書き込み系の操作はデフォルトで dry-run となり、`--yes` を付けたときだけ実行します。

> 本プロジェクトは LINEヤフー株式会社（LY Corporation）の公式プロジェクトではありません。LINE は LINEヤフー株式会社の商標です。

## クイックスタート

[`skills`](https://github.com/vercel-labs/skills) でインストールします。PC 上の AI ツールを検出して、それぞれのフォルダーに配置します。

```bash
bunx skills add Scorpio-meow/LINE-skill --skill line-dev -g
```

- [Bun](https://bun.sh) がない場合：`bunx` を `npx` に置き換えます（Node.js 22.20 以降が必要）。
- 現在のプロジェクトにだけ入れる場合：`-g` を外します。
- 特定のツールにだけ入れる場合：`-a` を付けます（例：`-a claude-code -a codex`）。各ツールの値は[インストールガイド](INSTALL_ja.md#ツール別の-skill-フォルダー)を参照してください。

インストール後、LINE 開発に関する質問をすると自動的に有効になります。例：

> LINE ボットの応答トークンはどれくらいで失効しますか？

skill が読み込まれていれば、回答に developers.line.biz へのリンクが付きます。初めてスクリプトを実行するとき、多くのツールはコマンドの実行やネットワーク接続の許可を求めます。

手動インストール、Claude アプリ、ChatGPT、Agensi、更新と削除については、[インストールガイド](INSTALL_ja.md)を参照してください。

## スクリプトの使い方

スクリプトは skill が自動で実行しますが、直接使うこともできます。Python 3.8 以上が必要で、パッケージのインストールは不要です（Windows では `python` または `py -3`）。

```bash
cd skills/line-dev/scripts

# 公式ドキュメントを検索（1 日キャッシュ。全文検索には git が必要）
python3 line_docs.py search "loading animation"
python3 line_docs.py section "Send push message"
python3 line_docs.py page messaging-api/pricing --grep count

# Messaging API を操作（token は --env-file で .env から読み込むことも可能）
export LINE_CHANNEL_ACCESS_TOKEN=...
python3 line_api.py quota                                         # 今月の上限と使用量
python3 line_api.py push --to Uxxxx --text "テスト"                 # dry-run：送信内容を表示するだけ
python3 line_api.py push --to Uxxxx --text "テスト" --yes           # 実際に送信
python3 line_api.py richmenu-deploy menu.json menu.png --default  # dry-run：リッチメニューを公開

# Webhook をテスト
export LINE_CHANNEL_SECRET=...
python3 webhook_tools.py selftest http://localhost:3000/webhook
python3 webhook_tools.py simulate http://localhost:3000/webhook postback --source group
```

`selftest` は 4 つのリクエスト（コンソールの「検証」にあたる空の `events`、正しい署名、誤った署名、署名なし）を送り、応答が LINE の 2 秒のタイムアウトを超えていないかを確認します。その他のコマンドは各スクリプトの `-h` を参照してください。

## 安全設計

- メッセージの送信、Webhook の設定、リッチメニューの公開や削除、グループからの退出などの書き込み操作は、`--yes` がなければ dry-run だけを行います。まず検証し、完全なリクエスト、送信先、グループの人数、今月の残り通数を表示します。
- 送信するメッセージには `X-Line-Retry-Key` が付くので、タイムアウト後に再試行しても重複して送信されません。
- token と secret は環境変数か `.env` からのみ読み込み、表示しません。
- `line_api.py` は `api.line.me` と `api-data.line.me` にのみ、`line_docs.py` は GitHub にのみ接続します。`webhook_tools.py` は指定した URL にのみリクエストを送り、送るのは署名だけで secret は送りません。
- スクリプトはあなたの PC（または AI ツールの実行環境）で実行されます。インストール前に `SKILL.md` と `scripts/` を確認できます。

## テスト結果

10 のシナリオを Claude Sonnet 5.6 で実行し、Claude Opus 5.6 がブラインド採点しました（2027-01、バージョン 1.4）。skill なしの側も、公式ドキュメントを自分でオンライン検索できます。

| シナリオ | skill あり | skill なし |
|---|---|---|
| Webhook の 401 のデバッグ | 8/8 | 6/8 |
| グループボットの仕様確認 | 11/11 | 10/11 |
| リッチメニューの公開 | 10/10 | 9/10 |
| LIFF でのユーザー認証 | 10/10 | 8/10 |
| 古い LIFF SDK のブロック | 10/10 | 10/10 |
| タブ付きリッチメニューの撤去 | 15/15 | 15/15 |
| 誰にも届かないナローキャスト | 10/10 | 10/10 |
| グループの会話を保存・要約するボット | 15/15 | 14/15 |
| グループボットのコードレビュー、LINE ミニアプリのサービスメッセージ | 20/20 | 20/20 |
| 合計 | 109/109 | 102/109 |

所要時間はほぼ同じで、skill ありのほうがトークン使用量は 17% 多くなりました。

**トリガーテスト**：skill を読み込むべき 10 文と、似ているが読み込むべきでない 10 文は、すべて正しく判定されました（Claude Opus 5.6。組み込み以外の skill はこれだけを読み込んだ状態）。

問題文と採点基準は [`evals/`](evals) にあります。

## プロジェクト構成

```
skills/line-dev/
├── SKILL.md              # メインの説明（英語、AI 向け）
├── references/
│   ├── doc-map.md        # 公式ドキュメントの索引
│   └── gotchas/          # 落とし穴。8 トピックを 1 ファイルずつ、AI は必要なものだけ読む
└── scripts/
    ├── line_docs.py      # 公式ドキュメントを検索
    ├── line_api.py       # Messaging API を操作
    └── webhook_tools.py  # 署名の計算、イベントの模擬、Webhook のテスト
evals/                    # 評価の問題文と採点基準
.github/                  # コミュニティ文書と issue／PR テンプレート
```

## コントリビューション

古くなった LINE の仕様の報告、落とし穴の追加、スクリプトやドキュメントの改善を歓迎します。[コントリビューションガイド](.github/CONTRIBUTING_ja.md)と[行動規範](.github/i18n/CODE_OF_CONDUCT_ja.md)を参照してください。セキュリティの脆弱性は公開の issue にせず、[セキュリティポリシー](.github/SECURITY_ja.md)に従って非公開で報告してください。

その他：[サポート](.github/SUPPORT_ja.md)・[アクセシビリティ方針](.github/ACCESSIBILITY_ja.md)・[変更履歴](CHANGELOG.md)（繁体字中国語）

## ライセンス

[MIT](LICENSE)
