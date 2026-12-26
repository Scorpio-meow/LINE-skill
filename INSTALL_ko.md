# 설치 가이드

[繁體中文](INSTALL.md) | [English](INSTALL_en.md) | [日本語](INSTALL_ja.md) | [ไทย](INSTALL_th.md) | [Bahasa Indonesia](INSTALL_id.md) | **한국어**

**Python 3.8 이상**이 필요하며, 패키지는 설치하지 않아도 됩니다. 공식 문서를 조회하려면 `raw.githubusercontent.com` 또는 `github.com`에, LINE API를 조작하려면 `api.line.me`에 접속할 수 있어야 합니다.

## 도구별 skill 폴더

개인 폴더는 이 컴퓨터의 모든 프로젝트에서 쓰이고, 프로젝트 폴더는 프로젝트 루트 아래에 있어 commit해서 팀과 공유할 수 있습니다. 설치하면 `SKILL.md`가 `<skill 폴더>/line-dev/SKILL.md`에 있어야 합니다.

| 도구 | `-a` 값 | 개인 폴더 | 프로젝트 폴더 | 수동 호출 |
|---|---|---|---|---|
| Claude Code | `claude-code` | `~/.claude/skills/` | `.claude/skills/` | `/line-dev` |
| OpenAI Codex(CLI, IDE 확장, ChatGPT 데스크톱 앱) | `codex` | `~/.agents/skills/` | `.agents/skills/` | `/skills` 또는 `$line-dev` |
| GitHub Copilot(VS Code, Copilot CLI, JetBrains) | `github-copilot` | `~/.copilot/skills/` | `.github/skills/` | `/line-dev` |
| Grok Build(구 Cursor) | `cursor` | `~/.cursor/skills/` | `.cursor/skills/` | Agent 채팅에서 `/` 입력 후 선택 |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` | `.gemini/skills/` | `/skills list`로 로드 여부 확인 |
| Google Antigravity | `antigravity` | `~/.gemini/config/skills/` | `.agents/skills/` | `/line-dev` |
| Devin Desktop(구 Windsurf) | `devin` | `~/.config/devin/skills/` | `.devin/skills/` | `/line-dev` |
| OpenCode | `opencode` | `~/.config/opencode/skills/` | `.opencode/skills/` | — |
| Cline | `cline` | `~/.cline/skills/` | `.cline/skills/` | `/line-dev` |
| Kiro | `kiro-cli` | `~/.kiro/skills/` | `.kiro/skills/` | `/` 입력 후 선택 |
| JetBrains Junie | `junie` | `~/.junie/skills/` | `.junie/skills/` | `/line-dev` 또는 `$line-dev` |
| Roo Code | `roo` | `~/.roo/skills/` | `.roo/skills/` | — |

Windows에서 `~`는 사용자 폴더(`%USERPROFILE%`)입니다. 예외로 Devin의 개인 폴더는 `%APPDATA%\devin\skills\`입니다. 도구는 대화와 관련이 있으면 skill을 자동으로 사용합니다. "수동 호출"은 직접 지정할 때의 방법입니다.

- Antigravity(App, CLI), Codex, Copilot, Gemini CLI, Grok Build, Kiro CLI(3.7.1 이상), OpenCode, Devin Desktop, Junie, Roo Code는 `~/.agents/skills/`도 읽으므로, 여기에 하나만 두면 함께 쓸 수 있습니다. Claude Code는 `~/.claude/skills/`만 읽습니다.
- `bunx skills`는 skill을 공용 `.agents/skills/`(`-g`를 붙이면 `~/.agents/skills/`)에 두고 다른 도구용 링크를 만듭니다. 도구가 인식하지 못하면 표에 있는 폴더에 수동으로 설치하세요.
- 표에 없는 도구(Amp, Goose, Kilo Code, Trae, Qwen Code 등)도 `bunx skills`로 설치할 수 있습니다. `-a` 값은 [skills README](https://github.com/vercel-labs/skills)를 참고하세요.
- Devin Desktop은 Windsurf 시절의 `.windsurf/skills/`도 읽습니다. skill은 agent 사이드바의 **Customize** → **Skills**에서 관리합니다.
- Grok Build의 터미널 UI는 `~/.grok/skills/`, `~/.agents/skills/`, 프로젝트의 `.grok/skills/`를 읽고 `.cursor/skills/`는 읽지 않습니다.
- Cline은 새 skill을 기본으로 활성화하며, 패널 아래쪽의 **Skills** 탭에서 켜고 끌 수 있습니다.

## 수동 설치

`~/.agents/skills/`를 예로 듭니다. 다른 도구라면 `TARGET`을 표의 경로로 바꾸세요.

macOS/Linux:

```bash
git clone --depth 1 https://github.com/Scorpio-meow/LINE-skill.git
TARGET=~/.agents/skills
mkdir -p "$TARGET"
cp -r LINE-skill/skills/line-dev "$TARGET/"
```

Windows PowerShell:

```powershell
git clone --depth 1 https://github.com/Scorpio-meow/LINE-skill.git
$TARGET = "$HOME\.agents\skills"
New-Item -ItemType Directory -Force $TARGET | Out-Null
Copy-Item -Recurse -Force LINE-skill\skills\line-dev "$TARGET\"
```

도구가 인식하지 못하면 다시 시작하세요.

## 기타 설치 방법

- **GitHub CLI**(2.90 이상, `gh skill`은 현재 public preview): `--agent` 값은 표의 `-a`와 같습니다.

  ```bash
  gh skill install Scorpio-meow/LINE-skill line-dev --agent claude-code --scope user
  ```

- **OpenAI Codex**: Codex에서 다음을 입력합니다.

  ```text
  $skill-installer install https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev
  ```

  설치 프로그램은 `~/.codex/skills/line-dev`(`CODEX_HOME`을 설정했다면 `$CODEX_HOME/skills/`)에 넣습니다. 호환성을 위해 남겨 둔 이전 위치입니다. 표의 `~/.agents/skills/`를 쓰려면 `bunx skills`나 수동 복사로 설치하세요. Codex는 두 위치를 모두 읽으므로 한 곳에만 두세요. 그러지 않으면 이름이 같은 skill이 두 개 나타납니다.

  Codex의 샌드박스는 기본적으로 네트워크에 접속할 수 없어, 스크립트가 문서를 조회하거나 LINE API를 호출할 때 승인을 요청합니다. 항상 허용하려면 `~/.codex/config.toml`에 다음을 추가합니다.

  ```toml
  [sandbox_workspace_write]
  network_access = true
  ```

- **GitHub Copilot CLI**: clone한 뒤 `copilot skill add LINE-skill/skills/line-dev`를 실행합니다. 세션 도중에 추가했다면 `/skills reload`로 불러옵니다. 이 명령은 위치만 등록하므로 clone한 폴더는 남겨 두세요. 저장소의 `.github/skills/`에 두고 commit하면 Copilot cloud agent도 사용합니다.
- **Gemini CLI**: 기본적으로 사용자 범위에 설치됩니다. `--scope workspace`를 붙이면 현재 프로젝트에만 설치합니다.

  ```bash
  gemini skills install https://github.com/Scorpio-meow/LINE-skill.git --path skills/line-dev
  ```

- **Kiro**: Kiro 패널의 **Agent Steering & Skills** → **+** → **Import a skill** → **GitHub**에서 URL로 `https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev`를 입력합니다. 가져온 뒤 `scripts/`와 `references/`가 있는지 확인하세요(하위 폴더도 들어오는지는 문서에 나와 있지 않음). 없으면 수동으로 설치하세요.

## Claude 앱(웹/데스크톱)

1. 코드 실행을 켭니다. Free, Pro, Max, Ultra 플랜은 **Settings > Capabilities**에서 "Code execution and file creation"(새 화면에서는 "Create and edit files")을 켭니다. Team, Enterprise 플랜은 조직 소유자가 **Organization settings > Plugins & skills**의 **Policy** 탭에서 코드 실행과 "Skills"가 모두 켜져 있는지 확인합니다.
2. 저장소를 clone하거나 내려받아 `line-dev` 폴더만 `line-dev.zip`으로 압축합니다. ZIP의 최상위는 `line-dev/`여야 합니다. GitHub의 "Download ZIP"은 저장소 전체라서 그대로 업로드할 수 없습니다.
   - macOS/Linux: `LINE-skill/skills` 폴더에서 `zip -r ../../line-dev.zip line-dev -x '*.DS_Store'`를 실행합니다.
   - Windows: 파일 탐색기에서 `skills\line-dev` 폴더를 마우스 오른쪽 버튼으로 클릭 → "ZIP 파일로 압축"(Windows 10은 "보내기 → 압축(ZIP) 폴더").
3. 사이드바에서 **Plugins** → **Add** → **Upload plugin**을 눌러 ZIP을 업로드합니다. 사이드바에 아직 **Customize**가 보이면 **Customize > Skills**에서 **+** → **Create skill** → **Upload a skill**을 누릅니다.

- 업로드한 skill은 내 계정에서만 쓸 수 있습니다. 조직 전체에 제공하려면 조직 소유자가 배포(provisioning)합니다.
- 공식 문서 조회는 대개 문제없습니다. `raw.githubusercontent.com`에 접속할 수 없으면 `line_docs.py`가 `github.com`을 대신 사용합니다.
- `line_api.py`에 필요한 `api.line.me`는 기본적으로 차단됩니다. Team, Enterprise 플랜은 조직 소유자가 조직 설정의 Capabilities에서 허용 도메인을 추가할 수 있습니다. LINE API를 조작하려면 내 컴퓨터에서 Claude Code 같은 도구를 쓰는 것을 권장합니다.
- 화면이 바뀌었다면 [공식 안내](https://support.claude.com/en/articles/12512180-using-skills-in-claude)를 따르세요.

## ChatGPT

Business, Enterprise, Healthcare, Edu 플랜의 자격을 갖춘 사용자가 쓸 수 있으며, 업로드 가능 여부는 워크스페이스 설정에 따릅니다([공식 도움말](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)).

1. 앞 절의 방법으로 `line-dev.zip`을 준비합니다.
2. 사이드바의 **Plugins** → **Skills** 탭에서 **Add** → **Upload from your computer**를 눌러 ZIP을 업로드합니다.
3. 대화에서 `@`를 입력해 `line-dev`를 선택하거나, ChatGPT가 알아서 판단하게 둡니다.

ChatGPT와 Codex의 skill은 동기화되지 않으므로 각각 설치해야 합니다. LINE API를 조작하려면 내 컴퓨터에서 Codex 같은 도구를 쓰는 것을 권장합니다.

## Agensi

[Agensi의 skill 페이지](https://agensi.io/skills/line-dev)(무료)에서 "Copy prompt to install"을 누르고 프롬프트를 AI 어시스턴트에 붙여 넣으면, Agensi에 연결해 skill을 설치합니다. 이후에는 사용할 때마다 Agensi의 최신 버전을 불러옵니다. 이 저장소의 업데이트는 Agensi 승인을 받은 뒤에 반영됩니다.

Agensi는 skill을 컴퓨터에 저장하지 않으며, [이용 약관](https://agensi.io/terms)상 저장도 허용되지 않습니다. 스크립트가 필요하면 AI 어시스턴트가 Agensi에서 가져와 표준 입력(stdin)으로 Python에 넘겨 실행합니다. 이때는 JSON을 `-`로 넘길 수 없으므로 파일을 지정하거나 인수에 직접 적으세요. LINE API를 자주 조작한다면 위의 다른 방법으로 설치하세요.

## 업데이트와 제거

| 설치 방법 | 업데이트 | 제거 |
|---|---|---|
| `bunx skills` | `bunx skills update line-dev` | `bunx skills remove -g line-dev`(프로젝트에 설치했다면 `-g` 없이) |
| `gh skill` | `gh skill update` | `line-dev` 폴더 삭제 |
| Codex(`$skill-installer`) | 제거 후 다시 설치(폴더가 이미 있으면 설치 프로그램이 중단됨) | `~/.codex/skills/line-dev` 폴더 삭제 |
| Copilot CLI(`copilot skill add`) | `LINE-skill` 폴더에서 `git pull` 실행. 세션 중이라면 `/skills reload`도 실행 | `copilot skill remove`에 `line-dev` 폴더 경로 지정(파일은 남음) |
| Gemini CLI | 제거 후 다시 설치 | `gemini skills uninstall line-dev` |
| Kiro | 제거 후 다시 가져오기 | `~/.kiro/skills/` 또는 `.kiro/skills/`의 `line-dev` 삭제(문서에 없어 가져오는 위치로 추정) |
| 수동 복사 | `LINE-skill` 폴더에서 `git pull`을 실행한 뒤 다시 복사 | `line-dev` 폴더 삭제 |
| Claude 앱, ChatGPT | 제거 후 새 ZIP 업로드 | Skills 페이지에서 삭제 |
| Agensi | 항상 최신 버전 사용 | 컴퓨터에 저장되지 않음 |

## 도구별 공식 문서

경로나 화면이 바뀌었다면 공식 문서를 따르세요: [Claude Code](https://code.claude.com/docs/en/skills) · [Claude 앱](https://support.claude.com/en/articles/12512180-using-skills-in-claude) · [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) · [OpenAI Codex](https://learn.chatgpt.com/docs/build-skills) · [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) · [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) · [Grok Build](https://docs.grok.com/build/agents-window/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/) · [Google Antigravity](https://antigravity.google/docs/skills) · [Devin Desktop](https://docs.devin.ai/desktop/devin-local/customizations) · [OpenCode](https://opencode.ai/docs/skills) · [Cline](https://docs.cline.bot/customization/skills) · [Kiro](https://kiro.dev/docs/skills/) · [JetBrains Junie](https://junie.jetbrains.com/docs/agent-skills.html) · [Roo Code](https://roocodeinc.github.io/Roo-Code/features/skills/) · [skills](https://github.com/vercel-labs/skills) · [gh skill](https://cli.github.com/manual/gh_skill_install)
