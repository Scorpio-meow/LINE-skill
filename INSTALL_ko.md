# 설치 가이드

[繁體中文](INSTALL.md) | [English](INSTALL_en.md) | [日本語](INSTALL_ja.md) | [ไทย](INSTALL_th.md) | [Bahasa Indonesia](INSTALL_id.md) | **한국어**

**Python 3.8 이상**이 필요합니다(스크립트가 표준 라이브러리만 쓰므로 패키지를 설치할 필요 없음). 공식 문서를 조회하려면 `raw.githubusercontent.com` 또는 `github.com`에, LINE API를 직접 조작하려면 `api.line.me`에 접속할 수 있어야 합니다.

## 도구별 skill 폴더

수동 설치는 `line-dev` 폴더를 도구가 읽는 skill 폴더에 복사해서 `SKILL.md`가 `<skill 폴더>/line-dev/SKILL.md`에 오도록 하는 것입니다. 개인 폴더는 이 컴퓨터의 모든 프로젝트에서 쓰이고, 프로젝트 폴더는 프로젝트 루트 아래에 두며 commit해서 팀과 공유할 수 있습니다.

| 도구 | `-a` 값 | 개인 폴더 | 프로젝트 폴더 | 수동 호출 |
|---|---|---|---|---|
| Claude Code | `claude-code` | `~/.claude/skills/` | `.claude/skills/` | `/line-dev` |
| OpenAI Codex(CLI, IDE 확장, ChatGPT 데스크톱 앱) | `codex` | `~/.agents/skills/` | `.agents/skills/` | `/skills` 또는 `$line-dev` |
| GitHub Copilot(VS Code, Copilot CLI, JetBrains) | `github-copilot` | `~/.copilot/skills/` | `.github/skills/` | `/line-dev` |
| Cursor | `cursor` | `~/.cursor/skills/` | `.cursor/skills/` | Agent 채팅에서 `/` 입력 후 선택 |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` | `.gemini/skills/` | `/skills list`로 로드 여부 확인 |
| Google Antigravity | `antigravity` | `~/.gemini/config/skills/` | `.agents/skills/` | — |
| Devin Desktop(구 Windsurf) | `devin` | `~/.config/devin/skills/` | `.devin/skills/` | `@line-dev` |
| OpenCode | `opencode` | `~/.config/opencode/skills/` | `.opencode/skills/` | — |
| Cline | `cline` | `~/.cline/skills/` | `.cline/skills/` | `/line-dev` |
| Kiro | `kiro-cli` | `~/.kiro/skills/` | `.kiro/skills/` | `/` 입력 후 선택 |
| JetBrains Junie | `junie` | `~/.junie/skills/` | `.junie/skills/` | `/line-dev` 또는 `$line-dev` |
| Roo Code | `roo` | `~/.roo/skills/` | `.roo/skills/` | — |

Windows에서 `~`는 사용자 폴더(`%USERPROFILE%`)입니다. 모든 도구는 대화와 관련이 있으면 자동으로 skill을 사용하며, "수동 호출" 열은 명시적으로 지정하고 싶을 때의 방법일 뿐입니다.

- Codex, Copilot, Cursor, Gemini CLI, OpenCode, Devin Desktop, Junie, Roo Code는 `~/.agents/skills/`도 읽으므로, 여러 도구를 함께 쓴다면 여기에 하나만 두어도 모두 공유할 수 있습니다. Claude Code는 `~/.claude/skills/`만 읽습니다.
- `bunx skills`는 skill을 공용 `.agents/skills/`(`-g`를 붙이면 `~/.agents/skills/`)에 두고 다른 도구용 링크를 만듭니다. 설치 후 도구가 인식하지 못하면 아래의 수동 설치로 표에 있는 폴더에 넣으세요.
- 표에 없는 도구(Amp, Goose, Kilo Code, Trae, Qwen Code 등)도 `bunx skills`로 설치할 수 있습니다. `-a` 값은 [skills README](https://github.com/vercel-labs/skills)를 참고하세요.
- Devin Desktop은 Windsurf 시절의 `~/.codeium/windsurf/skills/`와 `.windsurf/skills/`도 계속 읽습니다.

## 수동 설치

아래는 `~/.agents/skills/`에 복사하는 예시입니다. 다른 도구라면 `TARGET`을 표의 경로로 바꾸세요.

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

도구가 새 skill을 인식하지 못하면 한 번 다시 시작하세요.

## 기타 설치 방법

- **GitHub CLI**(2.90 이상, `gh skill`은 현재 public preview): `--agent` 값은 표의 `-a`와 같습니다.

  ```bash
  gh skill install Scorpio-meow/LINE-skill line-dev --agent claude-code --scope user
  ```

- **OpenAI Codex**: Codex에서 다음을 입력합니다.

  ```text
  $skill-installer install https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev
  ```

  설치 프로그램은 `~/.codex/skills/line-dev`(`CODEX_HOME`을 설정했다면 `$CODEX_HOME/skills/`)에 설치하며, 표의 `~/.agents/skills/`가 아닙니다. Codex는 두 위치를 모두 읽지만 `~/.codex/skills/`는 호환성을 위해 남겨 둔 이전 위치입니다. `~/.agents/skills/`에 두려면 `bunx skills`나 수동 복사로 설치하세요. 두 위치에 하나씩 두면 이름이 같은 skill이 메뉴에 두 개 나타납니다.

  Codex는 기본적으로 네트워크가 없는 샌드박스에서 명령을 실행하므로, 스크립트가 문서를 조회하거나 LINE API를 호출할 때 승인을 요청합니다. 항상 허용하려면 `~/.codex/config.toml`에 다음을 추가합니다.

  ```toml
  [sandbox_workspace_write]
  network_access = true
  ```

- **GitHub Copilot CLI**: clone한 뒤 `copilot skill add LINE-skill/skills/line-dev`를 실행합니다. 세션 도중에 추가했다면 `/skills reload`로 불러옵니다. 폴더를 추가하면 복사하지 않고 위치만 등록하므로, clone한 폴더는 남겨 두세요. 저장소의 `.github/skills/`에 두고 commit하면 클라우드에서 동작하는 Copilot cloud agent도 사용합니다.
- **Gemini CLI**: 기본적으로 사용자 범위에 설치됩니다. `--scope workspace`를 붙이면 현재 프로젝트에만 설치합니다.

  ```bash
  gemini skills install https://github.com/Scorpio-meow/LINE-skill.git --path skills/line-dev
  ```

- **Kiro**: Kiro 패널의 **Agent Steering & Skills** → **+** → **Import a skill** → **GitHub**를 선택합니다. URL은 skill이 있는 하위 폴더를 가리켜야 합니다: `https://github.com/Scorpio-meow/LINE-skill/tree/main/skills/line-dev`. Kiro 문서에는 가져올 때 하위 폴더도 함께 들어오는지 나와 있지 않으므로, 가져온 뒤 skill 폴더에 `scripts/`와 `references/`가 있는지 확인하세요. 없다면 `line-dev` 폴더 전체를 직접 복사하세요.
- **Devin Desktop**: Cascade 패널 오른쪽 위의 **⋯** → **Skills**에서 skill을 관리할 수 있습니다.
- **Cline**: 새 skill은 기본으로 활성화되며, Cline 패널 아래쪽의 **Skills** 탭에서 켜고 끌 수 있습니다.

## Claude 앱(웹/데스크톱)

1. 코드 실행을 켭니다. Pro, Max 플랜은 **Settings > Capabilities**에서 "Code execution and file creation"을 켭니다. Team, Enterprise 플랜은 조직 소유자가 조직 설정에서 "Code execution and file creation"과 "Skills"를 켭니다.
2. `line-dev.zip`을 직접 만듭니다. ZIP의 최상위는 `line-dev/` 폴더여야 합니다. GitHub의 "Download ZIP"은 저장소 전체(최상위가 `LINE-skill-main/`)라서 그대로는 업로드할 수 없으니, 압축을 풀거나 저장소를 clone한 뒤 `line-dev` 폴더만 압축하세요.
   - macOS/Linux: `LINE-skill/skills` 폴더에서 `zip -r ../../line-dev.zip line-dev -x '*.DS_Store'`를 실행합니다.
   - Windows: 파일 탐색기에서 `skills\line-dev` 폴더를 마우스 오른쪽 버튼으로 클릭 → "ZIP 파일로 압축"(Windows 10은 "보내기 → 압축(ZIP) 폴더").
3. **Customize > Skills**에서 **+** → **Create skill** → **Upload a skill**을 눌러 ZIP을 업로드합니다. 화면이 **Settings > Capabilities**라면 Skills 섹션에서 **Upload skill**을 누릅니다.

업로드한 skill은 내 계정에서만 쓸 수 있으며, 조직 전체에서 쓰려면 조직 소유자가 배포(provisioning)해야 합니다. 앱의 코드 실행 환경은 보통 패키지 관리자, `github.com` 등 일부 도메인에만 접속할 수 있습니다. `line_docs.py`는 `raw.githubusercontent.com`에 접속할 수 없으면 자동으로 `github.com`에서 같은 문서를 가져오지만, `line_api.py`에 필요한 `api.line.me`는 기본적으로 접속할 수 없습니다. Team, Enterprise 플랜에서는 조직 소유자가 조직 설정의 Capabilities에서 허용 도메인을 추가할 수 있습니다. LINE API를 직접 조작하려면 내 컴퓨터에서 Claude Code 같은 도구를 쓰는 것을 권장합니다. 화면이 바뀌었다면 [공식 안내](https://support.claude.com/en/articles/12512180-using-skills-in-claude)를 따르세요.

## ChatGPT

[공식 도움말](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)에 따르면 ChatGPT의 skill은 현재 Business, Enterprise, Healthcare, Edu 플랜의 자격을 갖춘 사용자에게 제공되며, 업로드 가능 여부는 워크스페이스 설정에 따라 정해집니다.

1. 앞 절의 방법으로 `line-dev.zip`을 준비합니다.
2. 사이드바의 **Plugins** → **Skills** 탭에서 **Create** → **Upload from your computer**를 눌러 ZIP을 업로드합니다.
3. 대화에서 `@`를 입력해 `line-dev`를 선택하거나, ChatGPT가 알아서 판단하게 둡니다.

ChatGPT와 Codex의 skill은 현재 동기화되지 않으므로, Codex를 쓴다면 따로 설치해야 합니다. LINE API를 직접 조작하려면 내 컴퓨터에서 Codex 같은 도구를 쓰는 것을 권장합니다.

## Agensi

이 skill은 [Agensi](https://agensi.io/skills/line-dev)에도 무료로 올라가 있습니다. skill 페이지에서 "Copy prompt to install"을 누르고 복사한 프롬프트를 AI 어시스턴트에 붙여 넣으면, Agensi에 연결해 skill을 설치합니다. Agensi 커넥터에 이미 연결된 어시스턴트는 사용할 때마다 Agensi에서 최신 버전을 불러옵니다.

Agensi는 skill을 컴퓨터에 저장하지 않으며, [이용 약관](https://agensi.io/terms)상 저장도 허용되지 않습니다. 그래서 문서 조회, API 조작, webhook 테스트에 쓰는 `scripts/`의 스크립트는 로컬에 없습니다. 이때는 skill의 안내에 따라 AI 어시스턴트가 Agensi에서 스크립트를 가져와, 저장하지 않고 표준 입력(stdin)으로 Python에 넘겨 실행합니다. 이 방식에서는 JSON을 `-`로 표준 입력에서 넘길 수 없으므로, 파일을 지정하거나 인수에 직접 적으세요. LINE API를 자주 직접 조작한다면 위의 다른 방법으로 설치하세요.

이 저장소의 업데이트는 Agensi 심사를 통과한 뒤에야 Agensi에 반영되므로, 최신 내용은 이 저장소를 기준으로 하세요.

## 업데이트와 제거

| 설치 방법 | 업데이트 | 제거 |
|---|---|---|
| `bunx skills` | `bunx skills update line-dev` | `bunx skills remove line-dev` |
| `gh skill` | `gh skill update` | `line-dev` 폴더 삭제 |
| Codex(`$skill-installer`) | `~/.codex/skills/line-dev` 폴더를 삭제한 뒤 다시 설치(폴더가 이미 있으면 설치 프로그램이 중단됨) | `~/.codex/skills/line-dev` 폴더 삭제 |
| Copilot CLI(`copilot skill add`) | `LINE-skill` 폴더에서 `git pull` 실행. 세션 중이라면 `/skills reload`도 실행 | `copilot skill remove`에 `line-dev` 폴더 경로 지정(등록만 해제하고 파일은 남음) |
| Gemini CLI | 제거 후 다시 설치 | `gemini skills uninstall line-dev` |
| Kiro | skill 폴더의 `line-dev`를 삭제한 뒤 다시 가져오기 | skill 폴더의 `line-dev` 삭제 |
| 수동 복사 | `LINE-skill` 폴더에서 `git pull`을 실행한 뒤 다시 복사 | `line-dev` 폴더 삭제 |
| Claude 앱, ChatGPT | 이전 것을 삭제하고 새 ZIP 업로드 | Skills 페이지에서 삭제 |
| Agensi | 필요 없음. 사용할 때마다 Agensi에서 최신 버전을 불러옴 | 컴퓨터에 저장되지 않으므로 필요 없음 |

Kiro 문서에는 업데이트와 제거 방법이 나와 있지 않습니다. 가져온 skill은 skill 폴더(`~/.kiro/skills/` 또는 `.kiro/skills/`)에 복사되므로, 표에서는 그 폴더를 삭제하는 방법으로 적었습니다.

## 도구별 공식 문서

경로나 화면이 바뀌었다면 공식 문서를 따르세요: [Claude Code](https://code.claude.com/docs/en/skills) · [Claude 앱](https://support.claude.com/en/articles/12512180-using-skills-in-claude) · [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) · [OpenAI Codex](https://learn.chatgpt.com/docs/build-skills) · [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) · [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) · [Cursor](https://cursor.com/docs/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/) · [Google Antigravity](https://antigravity.google/docs/skills) · [Devin Desktop](https://docs.devin.ai/desktop/cascade/skills) · [OpenCode](https://opencode.ai/docs/skills) · [Cline](https://docs.cline.bot/customization/skills) · [Kiro](https://kiro.dev/docs/skills/) · [JetBrains Junie](https://junie.jetbrains.com/docs/agent-skills.html) · [Roo Code](https://roocodeinc.github.io/Roo-Code/features/skills/) · [skills](https://github.com/vercel-labs/skills) · [gh skill](https://cli.github.com/manual/gh_skill_install)
