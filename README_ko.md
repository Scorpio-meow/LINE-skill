# LINE-skill

[繁體中文](README.md) | [English](README_en.md) | [日本語](README_ja.md) | [ไทย](README_th.md) | [Bahasa Indonesia](README_id.md) | **한국어**

AI 코딩 어시스턴트용 Agent Skill: **`line-dev`**. Claude, Codex, GitHub Copilot, Cursor, Gemini CLI 같은 도구가 LINE 플랫폼을 개발·디버깅·운영할 때 더 정확하게 동작하도록 돕습니다. Messaging API 웹훅, reply/push 메시지와 메시지 할당량, Flex Message, 리치 메뉴, 그룹 채팅 봇, LIFF, LINE MINI App, LINE Login, 오디언스 타기팅과 메시지 통계를 다룹니다. 오픈 포맷인 [Agent Skills](https://agentskills.io) 형식(폴더 하나와 `SKILL.md` 하나)을 따르므로, 이 형식을 지원하는 도구라면 어디서든 쓸 수 있습니다.

- **스펙은 항상 공식 문서에서 실시간으로 확인**: skill에는 문서 사본을 넣지 않고 "주제 → 공식 URL" 색인과 조회 스크립트만 포함합니다. 숫자·제한·요금이 필요할 때는 AI가 GitHub의 공식 원본 markdown(developers.line.biz가 동기화되는 원본)을 그 자리에서 확인하고 developers.line.biz 출처를 함께 제시합니다.
- **실전에서 겪은 함정 목록**: 서명 검증은 raw body로 해야 함, 웹훅은 약 2초 안에 응답해야 함, reply token은 한 번만 쓸 수 있고 금방 만료됨, 그룹에 push하면 인원수만큼 계산됨, 인증되지 않은 계정은 그룹 멤버 목록을 가져올 수 없음, textV2 멘션 작성법과 이스케이프, Flex 크기와 URI 제한, 리치 메뉴 이미지 제한과 우선순위, LIFF ID 토큰 만료와 백엔드 검증, provider가 다르면 userId가 달라지는 문제, 차단된 구버전 LIFF SDK, 보낼 때마다 바뀌는 MINI App 서비스 메시지 토큰, 202를 반환했는데 아무도 받지 못하는 내로캐스트… 모두 "증상 → 원인 → 해결 → 공식 페이지" 형식으로 정리했습니다.
- **LINE API 직접 조작**: Python 표준 라이브러리만 쓰는 스크립트를 포함합니다. 쓰기 작업은 기본적으로 dry-run만 하고, 확인 후 `--yes`를 붙여야 실제로 실행됩니다. token/secret은 환경 변수나 `.env`에서만 읽으며 출력하지 않습니다.

> 이 프로젝트는 LY Corporation의 공식 프로젝트가 아닙니다. LINE은 LY Corporation의 상표입니다.

## 빠른 시작

[`skills`](https://github.com/vercel-labs/skills) 명령 한 줄로 설치할 수 있습니다. 컴퓨터에 있는 AI 도구를 감지해 각 도구에 맞는 폴더에 넣어 줍니다.

```bash
bunx skills add Scorpio-meow/LINE-skill --skill line-dev -g
```

- `-g`는 홈 디렉터리에 설치합니다(모든 프로젝트에서 사용 가능). `-g`를 빼면 현재 프로젝트에만 설치합니다.
- 특정 도구에만 설치하려면 `-a`를 추가합니다(예: `-a claude-code -a codex`). 도구별 값은 [설치 가이드의 표](INSTALL_ko.md#도구별-skill-폴더)를 참고하세요.
- [Bun](https://bun.sh)이 없다면 `bunx` 대신 `npx`를 써도 됩니다.

설치 후 LINE 개발에 관한 질문을 하면 자동으로 활성화됩니다. 예:

> LINE 봇의 reply token은 얼마 후에 만료되나요?

skill이 로드되어 있으면 답변이 먼저 공식 문서를 확인하고 developers.line.biz 링크를 함께 제시합니다. 스크립트를 처음 실행할 때 대부분의 도구는 명령 실행이나 네트워크 접속 허가를 먼저 요청합니다.

## 설치

다른 도구, 수동 설치, Claude 앱, ChatGPT, Agensi 설치 방법과 업데이트·제거 방법은 [설치 가이드](INSTALL_ko.md)를 참고하세요.

## 스크립트 사용법

skill이 이 스크립트들을 알아서 호출하지만, 직접 실행할 수도 있습니다. Python 3.8 이상이 필요하며 패키지를 설치할 필요는 없습니다(Windows에서는 `python` 또는 `py -3`).

```bash
# 공식 문서 조회(실시간으로 가져와 하루 동안 캐시, git이 있으면 전문 검색 지원)
python3 skills/line-dev/scripts/line_docs.py search "loading animation"
python3 skills/line-dev/scripts/line_docs.py section "Send push message"
python3 skills/line-dev/scripts/line_docs.py page messaging-api/pricing --grep count

# Messaging API: token은 환경 변수에 넣거나 --env-file로 프로젝트의 .env를 지정
export LINE_CHANNEL_ACCESS_TOKEN=...
python3 skills/line-dev/scripts/line_api.py info                     # 봇 정보
python3 skills/line-dev/scripts/line_api.py quota                    # 이번 달 할당량과 사용량
python3 skills/line-dev/scripts/line_api.py validate push card.json  # 메시지 형식 검증(전송하지 않음)
python3 skills/line-dev/scripts/line_api.py push --to Uxxxx --text "테스트"        # dry-run: 보낼 내용만 표시
python3 skills/line-dev/scripts/line_api.py push --to Uxxxx --text "테스트" --yes  # 실제로 전송
python3 skills/line-dev/scripts/line_api.py richmenu-validate menu.json --image menu.png
python3 skills/line-dev/scripts/line_api.py richmenu-deploy menu.json menu.png --default        # dry-run
python3 skills/line-dev/scripts/line_api.py followers                # 친구 수, 도달 수, 차단 수
python3 skills/line-dev/scripts/line_api.py narrowcast-status REQUEST_ID  # 내로캐스트 진행 상황과 실패 원인
python3 skills/line-dev/scripts/line_api.py webhook-test

# 웹훅 디버깅: secret은 환경 변수에 넣기
export LINE_CHANNEL_SECRET=...
python3 skills/line-dev/scripts/webhook_tools.py selftest http://localhost:3000/webhook
python3 skills/line-dev/scripts/webhook_tools.py simulate http://localhost:3000/webhook postback --source group
python3 skills/line-dev/scripts/webhook_tools.py sample memberJoined
```

`selftest`는 요청 네 개를 차례로 보냅니다. Console의 Verify(빈 `events`), 올바른 서명의 이벤트, 잘못된 서명, 서명 없음 순이며, 응답이 LINE의 2초 타임아웃을 넘지 않는지도 확인합니다.

## 프로젝트 구조

```
skills/line-dev/
├── SKILL.md                      # 메인 설명(AI용, 영어)
├── references/
│   ├── doc-map.md                # 공식 문서 색인: URL 규칙, 페이지 목록, API reference 앵커, OpenAPI, 상태 페이지, 지원 종료 공지
│   └── gotchas/                  # 실전 함정과 설계 패턴. 주제별 파일로 나뉘며 AI는 필요한 것만 읽음
│       ├── webhooks-and-hosting.md
│       ├── messaging.md
│       ├── groups-and-mentions.md
│       ├── rich-menus.md
│       ├── liff-and-login.md
│       ├── mini-app.md
│       ├── audiences-and-insights.md
│       └── security-and-architecture.md
└── scripts/
    ├── line_docs.py              # 공식 문서 실시간 조회: 전문 검색, API reference 섹션, 가이드 페이지(인용 가능한 URL 포함)
    ├── line_api.py               # Messaging API 조작 CLI(dry-run 우선)
    └── webhook_tools.py          # 서명 계산/검증, LINE의 웹훅 호출 시뮬레이션, 명령 하나로 끝나는 selftest
evals/                            # 이 skill 개발에 쓴 테스트 시나리오
.github/                          # 커뮤니티 문서(기여 가이드, 행동 강령, 보안 정책, 접근성 선언, 도움 받기)와 issue/PR 템플릿
```

## 안전 설계

- push/multicast/broadcast, 웹훅 설정, 리치 메뉴 게시·기본 설정·기본 해제·삭제, 봇의 그룹 나가기 같은 쓰기 작업은 `--yes`가 없으면 dry-run만 합니다. 먼저 검증한 뒤 전체 요청과 함께 수신 대상 유형, 그룹 인원수(그룹 push는 인원수만큼 계산), 이번 달 남은 할당량을 출력합니다.
- 메시지를 보낼 때 `X-Line-Retry-Key`를 자동으로 붙이므로, 타임아웃 후 재시도해도 중복 전송되지 않습니다.
- `line_api.py`는 `api.line.me`, `api-data.line.me`에만, `line_docs.py`는 문서를 가져오기 위해 GitHub에만 접속하고, `webhook_tools.py`는 지정한 URL로만 요청을 보냅니다(서명을 보내며 secret은 보내지 않음). token/secret은 출력에 나타나지 않습니다.
- skill은 내 컴퓨터(또는 AI 도구의 실행 환경)에서 스크립트를 실행합니다. 설치 전에 `SKILL.md`와 `scripts/`를 먼저 살펴볼 수 있습니다.

## 공식 문서 출처

이 skill이 참조하는 공식 문서는 [LINE Developers](https://developers.line.biz/)와 그 markdown 원본인 [line/line-developers-docs-source](https://github.com/line/line-developers-docs-source)입니다(이 저장소의 README가 AI 도구의 사용을 명시적으로 허용함). 공식 문서는 계속 업데이트되므로 skill에는 색인만 두고 사본은 포함하지 않습니다.

## 테스트 결과

테스트 시나리오는 모두 9개입니다.

- `evals/evals.json`의 5개(평가 기준 총 49개): 웹훅 401 디버깅, 그룹 봇 스펙 조회, 리치 메뉴 게시, LIFF 사용자 인증, 그룹 봇 코드 리뷰. `evals/files/richmenu/`는 일부러 오류를 넣어 둔 리치 메뉴 소재입니다. `fake-env.txt`는 무작위로 생성한 가짜 token으로, 시나리오 3을 실행할 때 작업 폴더에 복사하고 이름을 `.env`로 바꾸세요(문제에서 token이 `.env`에 있다고 설명함).
- `evals/` 아래 폴더 4개(1.2에서 추가, 총 45개): 차단된 옛 LIFF SDK 버전, MINI App 서비스 메시지, 아무도 받지 못한 내로캐스트, 탭이 있는 리치 메뉴 내리기.

**skill 있음/없음 비교**(2026-12, 1.2): 9개 시나리오를 Claude Sonnet 5.6으로 실행하고 Claude Opus 5.6이 블라인드 채점했습니다. skill이 없는 쪽도 직접 웹을 검색해 공식 문서를 읽을 수 있습니다.

| 시나리오 | skill 있음 | skill 없음 |
|---|---|---|
| 웹훅 401 디버깅 | 8/8 | 6/8 |
| 그룹 봇 스펙 조회 | 11/11 | 10/11 |
| 리치 메뉴 게시 | 10/10 | 9/10 |
| LIFF 사용자 인증 | 10/10 | 8/10 |
| 차단된 옛 LIFF SDK 버전 | 10/10 | 9/10 |
| 탭이 있는 리치 메뉴 내리기 | 15/15 | 14/15 |
| 아무도 받지 못한 내로캐스트 | 10/10 | 9/10 |
| 그룹 봇 코드 리뷰, MINI App 서비스 메시지 | 20/20 | 20/20 |
| 합계 | 94/94 | 85/94 |

- 걸린 시간은 거의 같았고, skill이 있을 때 토큰을 13% 더 사용했습니다.

**트리거 테스트**(2026-12): 이 skill을 사용해야 하는 문장 10개와 비슷하지만 사용하면 안 되는 문장 10개를 Claude Opus 5.6으로 각 3회 실행했습니다. 1.2는 60회 모두 올바르게 판정했습니다. 문장은 `evals/trigger-queries.json`에 있습니다. Claude Code 기본 skill 외에는 이 skill만 불러왔으므로, 다른 skill을 많이 설치한 환경에서는 결과가 다를 수 있습니다.

## 기여하기

오래된 LINE 사양 제보, 새로운 함정 추가, 스크립트와 문서 개선을 환영합니다.

- 진행 방식, skill의 원칙, 변경 사항 확인 방법: [기여 가이드](.github/CONTRIBUTING_ko.md)
- [행동 강령](.github/i18n/CODE_OF_CONDUCT_ko.md)
- 보안 취약점은 공개 issue로 올리지 말고 [보안 정책](.github/SECURITY_ko.md)에 따라 비공개로 신고해 주세요.
- 접근성 현황과 알려진 제한 사항: [접근성 선언](.github/ACCESSIBILITY_ko.md)

## 라이선스

[MIT](LICENSE)
