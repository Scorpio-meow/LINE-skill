# インストールガイド

[繁體中文](INSTALL.md) | [English](INSTALL_en.md) | **日本語** | [ไทย](INSTALL_th.md) | [Bahasa Indonesia](INSTALL_id.md) | [한국어](INSTALL_ko.md)

**Python 3.8 以上**が必要です。パッケージのインストールは不要です。公式ドキュメントの検索には `raw.githubusercontent.com` または `github.com` への接続が、LINE API の操作には `api.line.me` への接続が必要です。

## ツール別の skill フォルダー

個人用フォルダーはこの PC 上のすべてのプロジェクトで使えます。プロジェクト用フォルダーはプロジェクトのルート直下にあり、commit すればチームで共有できます。インストール後、`SKILL.md` は `<skill フォルダー>/line-dev/SKILL.md` にあるはずです。

| ツール | `-a` の値 | 個人用フォルダー | プロジェクト用フォルダー | 手動で呼び出す |
|---|---|---|---|---|
| Claude Code | `claude-code` | `~/.claude/skills/` | `.claude/skills/` | `/line-dev` |
| OpenAI Codex（CLI、IDE 拡張機能、ChatGPT デスクトップアプリ） | `codex` | `~/.agents/skills/` | `.agents/skills/` | `/skills` または `$line-dev` |
| GitHub Copilot（VS Code、Copilot CLI、JetBrains） | `github-copilot` | `~/.copilot/skills/` | `.github/skills/` | `/line-dev` |
| Grok Build（旧 Cursor） | `cursor` | `~/.cursor/skills/` | `.cursor/skills/` | Agent のチャットで `/` を入力して選択 |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` | `.gemini/skills/` | `/skills list` で読み込まれたか確認できる |
| Google Antigravity | `antigravity` | `~/.gemini/config/skills/` | `.agents/skills/` | `/line-dev` |
| Devin Desktop（旧 Windsurf） | `devin` | `~/.config/devin/skills/` | `.devin/skills/` | `/line-dev` |
| OpenCode | `opencode` | `~/.config/opencode/skills/` | `.opencode/skills/` | — |
| Cline | `cline` | `~/.cline/skills/` | `.cline/skills/` | `/line-dev` |
| Kiro | `kiro-cli` | `~/.kiro/skills/` | `.kiro/skills/` | `/` を入力して選択 |
| JetBrains Junie | `junie` | `~/.junie/skills/` | `.junie/skills/` | `/line-dev` または `$line-dev` |
| Roo Code | `roo` | `~/.roo/skills/` | `.roo/skills/` | — |

Windows では `~` はユーザーフォルダー（`%USERPROFILE%`）を指します。例外は Devin で、個人フォルダーは `%APPDATA%\devin\skills\` です。ツールは会話に関係があれば自動で skill を使います。「手動で呼び出す」は、明示的に指定する方法です。

- Antigravity（App、CLI）、Codex、Copilot、Gemini CLI、Grok Build、Kiro CLI（3.7.1 以降）、OpenCode、Devin Desktop、Junie、Roo Code は `~/.agents/skills/` も読み込むので、ここに 1 つ置けば共有できます。Claude Code が読み込むのは `~/.claude/skills/` だけです。
- `bunx skills` は skill を共有の `.agents/skills/`（`-g` 指定時は `~/.agents/skills/`）に置き、ほかのツール用にリンクを作成します。ツールが読み込まない場合は、表のフォルダーに手動でインストールしてください。
- 表にないツール（Amp、Goose、Kilo Code、Trae、Qwen Code など）も `bunx skills` でインストールできます。`-a` の値は [skills の README](https://github.com/vercel-labs/skills) を参照してください。
- Devin Desktop は Windsurf 時代の `.windsurf/skills/` も読み込みます。skill の管理は、agent サイドバーの **Customize** → **Skills** で行います。
- Grok Build のターミナル UI が読み込むのは `~/.grok/skills/`、`~/.agents/skills/`、プロジェクトの `.grok/skills/` で、`.cursor/skills/` は読み込みません。
- Cline は新しい skill をデフォルトで有効にします。パネル下部の **Skills** タブで切り替えられます。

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

ツールが検出しない場合は、再起動してください。

## その他のインストール方法

- **GitHub CLI**（2.90 以上。`gh skill` は現在 public preview）：`--agent` の値は表の `-a` と同じです。

  ```bash
  gh skill install Scorpio-meow/LINE-skill line-dev --agent claude-code --scope user
  ```

- **OpenAI Codex**：Codex で次のように入力します。

  ```text
  $skill-installer install https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev
  ```

  インストーラーは `~/.codex/skills/line-dev`（`CODEX_HOME` を設定している場合は `$CODEX_HOME/skills/`）に置きます。これは互換性のために残された古い場所です。表の `~/.agents/skills/` を使う場合は、`bunx skills` でインストールするか手動でコピーしてください。Codex は両方を読み込むため、置くのは 1 か所だけにしてください。両方に置くと、同じ名前の skill が 2 つ表示されます。

  Codex のサンドボックスはデフォルトでネットワークに接続できないため、スクリプトがドキュメントを検索したり LINE API を呼び出したりするときに承認を求めます。常に許可するには、`~/.codex/config.toml` に次を追加します。

  ```toml
  [sandbox_workspace_write]
  network_access = true
  ```

- **GitHub Copilot CLI**：clone したあと `copilot skill add LINE-skill/skills/line-dev` を実行します。セッションの途中で追加した場合は `/skills reload` で読み込みます。場所が登録されるだけなので、clone したフォルダーは残しておいてください。リポジトリの `.github/skills/` に置いて commit すれば、Copilot cloud agent も使います。
- **Gemini CLI**：デフォルトではユーザースコープにインストールされます。現在のプロジェクトにだけ入れる場合は `--scope workspace` を付けます。

  ```bash
  gemini skills install https://github.com/Scorpio-meow/LINE-skill.git --path skills/line-dev
  ```

- **Kiro**：Kiro パネルの **Agent Steering & Skills** → **+** → **Import a skill** → **GitHub** を選び、URL に `https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev` を指定します。インポート後、`scripts/` と `references/` があるか確認してください（サブフォルダーも取り込まれるかはドキュメントに記載がありません）。ない場合は手動でインストールしてください。

## Claude アプリ（Web 版／デスクトップ版）

1. コード実行を有効にします。Free・Pro・Max・Ultra プランは **Settings > Capabilities** で「Code execution and file creation」（新しい画面では「Create and edit files」）をオンにします。Team・Enterprise プランは、組織のオーナーが **Organization settings > Plugins & skills** の **Policy** タブで、コード実行と「Skills」が両方オンになっていることを確認します。
2. リポジトリを clone またはダウンロードし、`line-dev` フォルダーだけを `line-dev.zip` に圧縮します。ZIP の最上位は `line-dev/` にしてください。GitHub の「Download ZIP」はリポジトリ全体なので、そのままではアップロードできません。
   - macOS／Linux：`LINE-skill/skills` フォルダーで `zip -r ../../line-dev.zip line-dev -x '*.DS_Store'` を実行します。
   - Windows：エクスプローラーで `skills\line-dev` フォルダーを右クリック →「ZIP ファイルに圧縮する」（Windows 10 では「送る → 圧縮 (zip 形式) フォルダー」）。
3. サイドバーの **Plugins** → **Add** → **Upload plugin** で ZIP をアップロードします。サイドバーがまだ **Customize** の場合は、**Customize > Skills** で **+** → **Create skill** → **Upload a skill** を選びます。

- アップロードした skill は自分のアカウントでしか使えません。組織全体には、組織のオーナーがプロビジョニングできます。
- 公式ドキュメントの検索は通常使えます。`raw.githubusercontent.com` に接続できない場合、`line_docs.py` は `github.com` から取得します。
- `line_api.py` に必要な `api.line.me` はデフォルトでブロックされます。Team・Enterprise プランでは、組織のオーナーが組織設定の Capabilities で許可するドメインを追加できます。LINE API を操作するなら、自分の PC で Claude Code などのツールを使うことをおすすめします。
- 画面が変わった場合は[公式ヘルプ](https://support.claude.com/en/articles/12512180-using-skills-in-claude)に従ってください。

## ChatGPT

Business、Enterprise、Healthcare、Edu プランの対象ユーザーが利用できます。アップロードできるかはワークスペースの設定で決まります（[公式ヘルプ](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)）。

1. 前の節の方法で `line-dev.zip` を用意します。
2. サイドバーの **Plugins** → **Skills** タブで **Add** → **Upload from your computer** を選び、ZIP をアップロードします。
3. 会話で `@` を入力して `line-dev` を選ぶか、ChatGPT に自動で判断させます。

ChatGPT と Codex の skill は同期されないため、それぞれにインストールしてください。LINE API を操作するなら、自分の PC で Codex などのツールを使うことをおすすめします。

## Agensi

[Agensi の skill ページ](https://agensi.io/skills/line-dev)（無料）で「Copy prompt to install」を押し、プロンプトを AI アシスタントに貼り付けると、Agensi に接続して skill をインストールします。以後は使うたびに Agensi の最新版が読み込まれます。このリポジトリの更新は、Agensi の審査を通ると反映されます。

Agensi は skill を PC に保存せず、[利用規約](https://agensi.io/terms)でも保存は認められていません。スクリプトが必要なときは、AI アシスタントが Agensi から取得し、標準入力（stdin）で Python に渡して実行します。この場合 JSON は `-` で渡せないため、ファイルを指定するか引数に直接書いてください。LINE API をよく操作する場合は、上のいずれかの方法でインストールしてください。

## 更新と削除

| インストール方法 | 更新 | 削除 |
|---|---|---|
| `bunx skills` | `bunx skills update line-dev` | `bunx skills remove -g line-dev`（プロジェクトに入れた場合は `-g` なし） |
| `gh skill` | `gh skill update` | `line-dev` フォルダーを削除 |
| Codex（`$skill-installer`） | 削除して再インストール（フォルダーがすでにあるとインストーラーは中止します） | `~/.codex/skills/line-dev` フォルダーを削除 |
| Copilot CLI（`copilot skill add`） | `LINE-skill` フォルダーで `git pull` を実行。セッション中なら `/skills reload` も実行 | `copilot skill remove` に `line-dev` フォルダーのパスを指定（ファイルは残ります） |
| Gemini CLI | 削除して再インストール | `gemini skills uninstall line-dev` |
| Kiro | 削除して再インポート | `~/.kiro/skills/` または `.kiro/skills/` の `line-dev` を削除（ドキュメントに記載はなく、インポート先からの推定） |
| 手動コピー | `LINE-skill` フォルダーで `git pull` を実行し、もう一度コピー | `line-dev` フォルダーを削除 |
| Claude アプリ、ChatGPT | 削除して新しい ZIP をアップロード | Skills ページで削除 |
| Agensi | 常に最新版を使用 | PC に保存されないため不要 |

## 各ツールの公式ドキュメント

パスや画面が変わった場合は公式ドキュメントに従ってください：[Claude Code](https://code.claude.com/docs/en/skills)・[Claude アプリ](https://support.claude.com/en/articles/12512180-using-skills-in-claude)・[ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)・[OpenAI Codex](https://learn.chatgpt.com/docs/build-skills)・[GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills)・[VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills)・[Grok Build](https://docs.grok.com/build/agents-window/skills)・[Gemini CLI](https://geminicli.com/docs/cli/skills/)・[Google Antigravity](https://antigravity.google/docs/skills)・[Devin Desktop](https://docs.devin.ai/desktop/devin-local/customizations)・[OpenCode](https://opencode.ai/docs/skills)・[Cline](https://docs.cline.bot/customization/skills)・[Kiro](https://kiro.dev/docs/skills/)・[JetBrains Junie](https://junie.jetbrains.com/docs/agent-skills.html)・[Roo Code](https://roocodeinc.github.io/Roo-Code/features/skills/)・[skills](https://github.com/vercel-labs/skills)・[gh skill](https://cli.github.com/manual/gh_skill_install)
