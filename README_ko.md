# LINE-skill

[繁體中文](README.md) | [English](README_en.md) | [日本語](README_ja.md) | [ไทย](README_th.md) | [Bahasa Indonesia](README_id.md) | **한국어**

AI 코딩 어시스턴트용 Agent Skill: **`line-dev`**. Claude, Codex, GitHub Copilot, Cursor, Gemini CLI 같은 도구가 LINE 플랫폼을 더 안정적으로 개발·디버깅·운영하도록 돕습니다. Messaging API 웹훅, reply/push 메시지와 메시지 할당량, Flex Message, 리치 메뉴, 그룹 채팅 봇, LIFF, LINE MINI App, LINE Login, 오디언스 타기팅과 메시지 통계를 다룹니다. 오픈 포맷인 [Agent Skills](https://agentskills.io)를 지원하는 도구라면 어디서든 쓸 수 있습니다.

- **스펙은 실시간으로 확인**: 숫자, 제한, 요금은 LINE 공식 [markdown 원본](https://github.com/line/line-developers-docs-source)(AI 도구의 사용을 명시적으로 허용)에서 그때그때 확인하고 [developers.line.biz](https://developers.line.biz/) 링크를 붙입니다. skill에는 문서 사본 없이 색인과 조회 스크립트만 있습니다.
- **실전에서 겪은 함정 목록**: 예를 들어 서명 검증은 raw body로 해야 하고, reply token은 한 번만 쓸 수 있고, 그룹 push는 인원수만큼 계산되며, 내로캐스트는 202를 반환하고도 아무에게도 전달되지 않을 수 있습니다. 항목마다 증상, 원인, 해결 방법, 공식 페이지를 적었습니다.
- **LINE API 직접 조작**: 쓰기 작업은 기본적으로 dry-run만 하며, `--yes`를 붙여야 실제로 실행됩니다.

> 이 프로젝트는 LY Corporation의 공식 프로젝트가 아닙니다. LINE은 LY Corporation의 상표입니다.

## 빠른 시작

[`skills`](https://github.com/vercel-labs/skills)로 설치하세요. 컴퓨터에 있는 AI 도구를 감지해 각 도구에 맞는 폴더에 넣어 줍니다.

```bash
bunx skills add Scorpio-meow/LINE-skill --skill line-dev -g
```

- [Bun](https://bun.sh)이 없다면: `bunx`를 `npx`로 바꾸세요(Node.js 22.20 이상 필요).
- 현재 프로젝트에만 설치: `-g`를 빼세요.
- 특정 도구에만 설치: `-a`를 추가하세요(예: `-a claude-code -a codex`). 도구별 값은 [설치 가이드](INSTALL_ko.md#도구별-skill-폴더)에 있습니다.

설치한 뒤 LINE 개발에 관한 질문을 하면 자동으로 활성화됩니다. 예:

> LINE 봇의 reply token은 얼마 후에 만료되나요?

skill이 로드되어 있으면 답변에 developers.line.biz 링크가 붙습니다. 스크립트를 처음 실행할 때 대부분의 도구는 명령 실행이나 네트워크 접속 허가를 먼저 요청합니다.

수동 설치, Claude 앱, ChatGPT, Agensi, 업데이트와 제거는 [설치 가이드](INSTALL_ko.md)를 참고하세요.

## 스크립트 사용법

skill이 알아서 호출하지만 직접 실행해도 됩니다. Python 3.8 이상이 필요하며 패키지는 설치하지 않아도 됩니다(Windows에서는 `python` 또는 `py -3`).

```bash
cd skills/line-dev/scripts

# 공식 문서 조회(하루 동안 캐시, 전문 검색은 git 필요)
python3 line_docs.py search "loading animation"
python3 line_docs.py section "Send push message"
python3 line_docs.py page messaging-api/pricing --grep count

# Messaging API 조작(token은 --env-file로 .env에서 읽을 수도 있음)
export LINE_CHANNEL_ACCESS_TOKEN=...
python3 line_api.py quota                                         # 이번 달 할당량과 사용량
python3 line_api.py push --to Uxxxx --text "테스트"               # dry-run: 보낼 내용만 표시
python3 line_api.py push --to Uxxxx --text "테스트" --yes         # 실제로 전송
python3 line_api.py richmenu-deploy menu.json menu.png --default  # dry-run: 리치 메뉴 게시

# 웹훅 테스트
export LINE_CHANNEL_SECRET=...
python3 webhook_tools.py selftest http://localhost:3000/webhook
python3 webhook_tools.py simulate http://localhost:3000/webhook postback --source group
```

`selftest`는 Console의 Verify(빈 `events`), 올바른 서명, 잘못된 서명, 서명 없음의 요청 네 개를 보내고, 응답이 LINE의 2초 타임아웃을 넘는지 확인합니다. 다른 명령은 각 스크립트의 `-h`를 참고하세요.

## 안전 설계

- 메시지 전송, 웹훅 설정, 리치 메뉴 게시·삭제, 그룹 나가기 같은 쓰기 작업은 `--yes`가 없으면 dry-run만 합니다. 먼저 검증한 뒤 전체 요청, 수신 대상, 그룹 인원수, 이번 달 남은 할당량을 출력합니다.
- 메시지를 보낼 때 `X-Line-Retry-Key`를 붙이므로, 타임아웃 후 재시도해도 중복 전송되지 않습니다.
- token과 secret은 환경 변수나 `.env`에서만 읽으며 출력하지 않습니다.
- `line_api.py`는 `api.line.me`와 `api-data.line.me`에만, `line_docs.py`는 GitHub에만 접속하고, `webhook_tools.py`는 지정한 URL로만 요청하며 서명만 보내고 secret은 보내지 않습니다.
- 스크립트는 내 컴퓨터(또는 AI 도구의 실행 환경)에서 실행됩니다. 설치 전에 `SKILL.md`와 `scripts/`를 살펴볼 수 있습니다.

## 테스트 결과

10개 시나리오를 Claude Sonnet 5.6으로 실행하고 Claude Opus 5.6이 블라인드 채점했습니다(2027-01, 1.4 버전). skill이 없는 쪽도 직접 웹에서 공식 문서를 조회할 수 있었습니다.

| 시나리오 | skill 있음 | skill 없음 |
|---|---|---|
| 웹훅 401 디버깅 | 8/8 | 6/8 |
| 그룹 봇 스펙 조회 | 11/11 | 10/11 |
| 리치 메뉴 게시 | 10/10 | 9/10 |
| LIFF 사용자 인증 | 10/10 | 8/10 |
| 차단된 옛 LIFF SDK 버전 | 10/10 | 10/10 |
| 탭이 있는 리치 메뉴 내리기 | 15/15 | 15/15 |
| 아무도 받지 못한 내로캐스트 | 10/10 | 10/10 |
| 그룹 대화를 저장하고 요약하는 봇 | 15/15 | 14/15 |
| 그룹 봇 코드 리뷰, MINI App 서비스 메시지 | 20/20 | 20/20 |
| 합계 | 109/109 | 102/109 |

걸린 시간은 비슷했고, skill이 있는 쪽이 토큰을 17% 더 사용했습니다.

**트리거 테스트**: skill을 불러와야 하는 질문 10개와 비슷하지만 불러오면 안 되는 질문 10개를 모두 올바르게 판정했습니다(Claude Opus 5.6, 기본 skill 외에는 이 skill만 로드).

질문과 평가 기준은 [`evals/`](evals)에 있습니다.

## 프로젝트 구조

```
skills/line-dev/
├── SKILL.md              # 메인 설명(영어, AI용)
├── references/
│   ├── doc-map.md        # 공식 문서 색인
│   └── gotchas/          # 함정 목록, 8개 주제별 파일. AI는 필요한 것만 읽음
└── scripts/
    ├── line_docs.py      # 공식 문서 조회
    ├── line_api.py       # Messaging API 조작
    └── webhook_tools.py  # 서명 계산, 이벤트 시뮬레이션, 웹훅 테스트
evals/                    # 평가 질문과 평가 기준
.github/                  # 커뮤니티 문서와 issue/PR 템플릿
```

## 기여하기

오래된 LINE 스펙 제보, 새로운 함정, 스크립트와 문서 개선을 환영합니다. [기여 가이드](.github/CONTRIBUTING_ko.md)와 [행동 강령](.github/i18n/CODE_OF_CONDUCT_ko.md)을 참고하세요. 보안 취약점은 공개 issue로 올리지 말고 [보안 정책](.github/SECURITY_ko.md)에 따라 비공개로 신고해 주세요.

그 밖에: [도움 받기](.github/SUPPORT_ko.md) · [접근성 선언](.github/ACCESSIBILITY_ko.md) · [변경 기록](CHANGELOG.md)(번체 중국어)

## 라이선스

[MIT](LICENSE)
