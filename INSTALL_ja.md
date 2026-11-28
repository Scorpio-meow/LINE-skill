# インストールガイド

[繁體中文](INSTALL.md) | [English](INSTALL_en.md) | **日本語** | [ไทย](INSTALL_th.md) | [Bahasa Indonesia](INSTALL_id.md) | [한국어](INSTALL_ko.md)

**Python 3.8 以上**が必要です（スクリプトは標準ライブラリのみを使うので、パッケージのインストールは不要です）。公式ドキュメントの検索には `raw.githubusercontent.com` または `github.com` への接続が、LINE API の直接操作には `api.line.me` への接続が必要です。

## ツール別の skill フォルダー

手動インストールでは、`line-dev` フォルダーをツールが読み込む skill フォルダーにコピーし、`SKILL.md` が `<skill フォルダー>/line-dev/SKILL.md` に来るようにします。個人用フォルダーはこの PC 上のすべてのプロジェクトで使えます。プロジェクト用フォルダーはプロジェクトのルート直下に置くもので、commit すればチームで共有できます。

| ツール | `-a` の値 | 個人用フォルダー | プロジェクト用フォルダー | 手動で呼び出す |
|---|---|---|---|---|
| Claude Code | `claude-code` | `~/.claude/skills/` | `.claude/skills/` | `/line-dev` |
| OpenAI Codex（CLI、IDE 拡張機能、ChatGPT デスクトップアプリ） | `codex` | `~/.agents/skills/` | `.agents/skills/` | `/skills` または `$line-dev` |
| GitHub Copilot（VS Code、Copilot CLI、JetBrains） | `github-copilot` | `~/.copilot/skills/` | `.github/skills/` | `/line-dev` |
| Cursor | `cursor` | `~/.cursor/skills/` | `.cursor/skills/` | Agent のチャットで `/` を入力して選択 |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` | `.gemini/skills/` | `/skills list` で読み込まれたか確認できる |
| Google Antigravity | `antigravity` | `~/.gemini/config/skills/` | `.agents/skills/` | — |
| Devin Desktop（旧 Windsurf） | `devin` | `~/.config/devin/skills/` | `.devin/skills/` | `@line-dev` |
| OpenCode | `opencode` | `~/.config/opencode/skills/` | `.opencode/skills/` | — |
| Cline | `cline` | `~/.cline/skills/` | `.cline/skills/` | `/line-dev` |
| Kiro | `kiro-cli` | `~/.kiro/skills/` | `.kiro/skills/` | `/` を入力して選択 |
| JetBrains Junie | `junie` | `~/.junie/skills/` | `.junie/skills/` | `/line-dev` または `$line-dev` |
| Roo Code | `roo` | `~/.roo/skills/` | `.roo/skills/` | — |

Windows では `~` はユーザーフォルダー（`%USERPROFILE%`）を指します。どのツールも会話に関係があれば自動で skill を使います。「手動で呼び出す」列は、明示的に指定したいときの方法です。

- Codex、Copilot、Cursor、Gemini CLI、OpenCode、Devin Desktop、Junie、Roo Code は `~/.agents/skills/` も読み込むので、複数のツールを使う場合はここに 1 つ置けば共有できます。Claude Code が読み込むのは `~/.claude/skills/` だけです。
- `bunx skills` は skill を共有の `.agents/skills/`（`-g` 指定時は `~/.agents/skills/`）に置き、ほかのツール用にリンクを作成します。インストール後にツールが読み込まない場合は、下の手動インストールで表のフォルダーに配置してください。
- 表にないツール（Amp、Goose、Kilo Code、Trae、Qwen Code など）も `bunx skills` でインストールできます。`-a` の値は [skills の README](https://github.com/vercel-labs/skills) を参照してください。
- Devin Desktop は Windsurf 時代の `~/.codeium/windsurf/skills/` と `.windsurf/skills/` も引き続き読み込みます。

## 手動インストール

以下は `~/.agents/skills/` にコピーする例です。ほかのツールの場合は `TARGET` を表のパスに置き換えてください。

macOS／Linux：

```bash
git clone --depth 1 https://github.com/Scorpio-meow/LINE-skill.git
TARGET=~/.agents/skills
mkdir -p "$TARGET"
cp -r LINE-skill/skills/line-dev "$TARGET/"
```

Windows PowerShell：

```powershell
git clone --depth 1 https://github.com/Scorpio-meow/LINE-skill.git
$TARGET = "$HOME\.agents\skills"
New-Item -ItemType Directory -Force $TARGET | Out-Null
Copy-Item -Recurse -Force LINE-skill\skills\line-dev "$TARGET\"
```

ツールが新しい skill を検出しない場合は、一度再起動してください。

## その他のインストール方法

- **GitHub CLI**（2.90 以上。`gh skill` は現在 public preview）：`--agent` の値は表の `-a` と同じです。

  ```bash
  gh skill install Scorpio-meow/LINE-skill line-dev --agent claude-code --scope user
  ```

- **OpenAI Codex**：Codex で次のように入力します。

  ```text
  $skill-installer install https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev
  ```

  インストーラーは `~/.codex/skills/line-dev`（`CODEX_HOME` を設定している場合は `$CODEX_HOME/skills/`）に置きます。表の `~/.agents/skills/` ではありません。Codex はどちらも読み込みますが、`~/.codex/skills/` は互換性のために残された古い場所です。`~/.agents/skills/` に置きたい場合は、`bunx skills` か手動コピーでインストールしてください。両方に置くと、同じ名前の skill がメニューに 2 つ表示されます。

  Codex はデフォルトでサンドボックス内でネットワークなしでコマンドを実行するため、スクリプトがドキュメントを検索したり LINE API を呼び出したりするときに承認を求めます。常に許可する場合は、`~/.codex/config.toml` に次を追加します。

  ```toml
  [sandbox_workspace_write]
  network_access = true
  ```

- **GitHub Copilot CLI**：clone したあと `copilot skill add LINE-skill/skills/line-dev` を実行します。セッションの途中で追加した場合は `/skills reload` で読み込みます。フォルダーを追加すると、コピーではなく場所として登録されるため、clone したフォルダーは残しておいてください。リポジトリの `.github/skills/` に置いて commit すれば、クラウドで動く Copilot cloud agent も使います。
- **Gemini CLI**：デフォルトではユーザースコープにインストールされます。`--scope workspace` を付けると現在のプロジェクトにだけインストールします。

  ```bash
  gemini skills install https://github.com/Scorpio-meow/LINE-skill.git --path skills/line-dev
  ```

- **Kiro**：Kiro パネルの **Agent Steering & Skills** → **+** → **Import a skill** → **GitHub** を選びます。URL は skill があるサブフォルダーを指定してください：`https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev`。Kiro のドキュメントにはインポート時にサブフォルダーも取り込まれるかどうかが書かれていないため、インポート後に skill フォルダーに `scripts/` と `references/` があるか確認してください。ない場合は `line-dev` フォルダーごと手動でコピーしてください。
- **Devin Desktop**：Cascade パネル右上の **⋯** → **Skills** で skill を管理できます。
- **Cline**：新しい skill はデフォルトで有効です。Cline パネル下部の **Skills** タブで切り替えられます。

## Claude アプリ（Web 版／デスクトップ版）

1. コード実行を有効にします。Pro・Max プランは **Settings > Capabilities** で「Code execution and file creation」をオンにします。Team・Enterprise プランは、組織のオーナーが組織設定で「Code execution and file creation」と「Skills」をオンにします。
2. `line-dev.zip` を自分で作成します。ZIP の最上位は `line-dev/` フォルダーである必要があります。GitHub の「Download ZIP」はリポジトリ全体（最上位が `LINE-skill-main/`）なので、そのままではアップロードできません。展開するかリポジトリを clone してから、`line-dev` フォルダーだけを圧縮してください。
   - macOS／Linux：`LINE-skill/skills` フォルダーで `zip -r ../../line-dev.zip line-dev -x '*.DS_Store'` を実行します。
   - Windows：エクスプローラーで `skills\line-dev` フォルダーを右クリック →「ZIP ファイルに圧縮する」（Windows 10 では「送る → 圧縮 (zip 形式) フォルダー」）。
3. **Customize > Skills** で **+** → **Create skill** → **Upload a skill** を選び、ZIP をアップロードします。画面が **Settings > Capabilities** の場合は、Skills セクションの **Upload skill** をクリックします。

アップロードした skill は自分のアカウントでしか使えません。組織全体で使うには、組織のオーナーによるプロビジョニングが必要です。アプリのコード実行環境は通常、パッケージマネージャーや `github.com` など一部のドメインにしか接続できません。`line_docs.py` は `raw.githubusercontent.com` に接続できないと自動的に `github.com` から同じドキュメントを取得しますが、`line_api.py` が必要とする `api.line.me` にはデフォルトで接続できません。Team・Enterprise プランでは、組織のオーナーが組織設定の Capabilities で許可するドメインを追加できます。LINE API を直接操作するなら、自分の PC で Claude Code などのツールを使うことをおすすめします。画面が変わった場合は[公式ヘルプ](https://support.claude.com/en/articles/12512180-using-skills-in-claude)に従ってください。

## ChatGPT

[公式ヘルプ](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)によると、ChatGPT の skill は現在 Business、Enterprise、Healthcare、Edu プランの対象ユーザーに提供されており、アップロードできるかどうかはワークスペースの設定で決まります。

1. 前の節の方法で `line-dev.zip` を用意します。
2. サイドバーの **Plugins** → **Skills** タブで **Create** → **Upload from your computer** を選び、ZIP をアップロードします。
3. 会話で `@` を入力して `line-dev` を選ぶか、ChatGPT に自動で判断させます。

ChatGPT と Codex の skill は現在同期されないため、Codex を使う場合は別途インストールしてください。LINE API を直接操作するなら、自分の PC で Codex などのツールを使うことをおすすめします。

## Agensi

この skill は [Agensi](https://agensi.io/skills/line-dev) でも無料で公開しています。skill のページで「Copy prompt to install」を押し、コピーしたプロンプトを AI アシスタントに貼り付けると、Agensi に接続して skill をインストールします。Agensi コネクタに接続済みのアシスタントは、使うたびに Agensi から最新版を読み込みます。

Agensi は skill を PC に保存せず、[利用規約](https://agensi.io/terms)でも保存は認められていません。そのため、ドキュメントの検索、API の操作、webhook のテストに使う `scripts/` のスクリプトはローカルにありません。この場合、skill の指示に従って AI アシスタントが Agensi からスクリプトを取得し、保存せずに標準入力（stdin）で Python に渡して実行します。この方法では JSON を `-` で標準入力から渡せないため、ファイルを指定するか引数に直接書いてください。LINE API をよく直接操作する場合は、上のいずれかの方法でインストールしてください。

このリポジトリの更新は Agensi の審査を通ってから Agensi に反映されるため、最新の内容はこのリポジトリを基準にしてください。

## 更新と削除

| インストール方法 | 更新 | 削除 |
|---|---|---|
| `bunx skills` | `bunx skills update line-dev` | `bunx skills remove line-dev` |
| `gh skill` | `gh skill update` | `line-dev` フォルダーを削除 |
| Codex（`$skill-installer`） | `~/.codex/skills/line-dev` フォルダーを削除してからもう一度インストール（フォルダーがすでにあるとインストーラーは中止します） | `~/.codex/skills/line-dev` フォルダーを削除 |
| Copilot CLI（`copilot skill add`） | `LINE-skill` フォルダーで `git pull` を実行。セッション中なら `/skills reload` も実行 | `copilot skill remove` に `line-dev` フォルダーのパスを指定（登録を解除するだけで、ファイルは残ります） |
| Gemini CLI | 削除して再インストール | `gemini skills uninstall line-dev` |
| Kiro | skill フォルダーの `line-dev` を削除してからもう一度インポート | skill フォルダーの `line-dev` を削除 |
| 手動コピー | `LINE-skill` フォルダーで `git pull` を実行し、もう一度コピー | `line-dev` フォルダーを削除 |
| Claude アプリ、ChatGPT | 古いものを削除して新しい ZIP をアップロード | Skills ページで削除 |
| Agensi | 不要。使うたびに Agensi から最新版を読み込みます | PC に保存されないため不要 |

Kiro のドキュメントには更新と削除の方法が書かれていません。インポートした skill は skill フォルダー（`~/.kiro/skills/` または `.kiro/skills/`）にコピーされるため、表ではそのフォルダーを削除する方法にしています。

## 各ツールの公式ドキュメント

パスや画面が変わった場合は公式ドキュメントに従ってください：[Claude Code](https://code.claude.com/docs/en/skills)・[Claude アプリ](https://support.claude.com/en/articles/12512180-using-skills-in-claude)・[ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)・[OpenAI Codex](https://learn.chatgpt.com/docs/build-skills)・[GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills)・[VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills)・[Cursor](https://cursor.com/docs/skills)・[Gemini CLI](https://geminicli.com/docs/cli/skills/)・[Google Antigravity](https://antigravity.google/docs/skills)・[Devin Desktop](https://docs.devin.ai/desktop/cascade/skills)・[OpenCode](https://opencode.ai/docs/skills)・[Cline](https://docs.cline.bot/customization/skills)・[Kiro](https://kiro.dev/docs/skills/)・[JetBrains Junie](https://junie.jetbrains.com/docs/agent-skills.html)・[Roo Code](https://roocodeinc.github.io/Roo-Code/features/skills/)・[skills](https://github.com/vercel-labs/skills)・[gh skill](https://cli.github.com/manual/gh_skill_install)
