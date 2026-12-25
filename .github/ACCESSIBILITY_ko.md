# 접근성 선언

[繁體中文](/.github/ACCESSIBILITY.md) | [English](/.github/ACCESSIBILITY_en.md) | [日本語](/.github/ACCESSIBILITY_ja.md) | [ไทย](/.github/ACCESSIBILITY_th.md) | [Bahasa Indonesia](/.github/ACCESSIBILITY_id.md) | **한국어**

스크린 리더, 화면 확대, 키보드나 음성 입력을 사용하는 개발자와 다양한 언어를 쓰는 개발자도 이 skill을 사용하고 기여할 수 있기를 바랍니다.

## 범위

이 프로젝트에는 웹페이지나 그래픽 인터페이스가 없으며, 구성은 다음과 같습니다.

- Markdown 문서: 6개 언어의 README와 설치 가이드, `SKILL.md`, `references/`
- 명령줄 Python 스크립트 3개
- 개발용 평가 소재

사용하는 AI 도구와 터미널도 접근성에 영향을 줍니다.

## 현재 지원하는 항목

- 스크립트는 일반 텍스트만 출력하며, 색상, 커서 제어, 애니메이션에 의존하지 않습니다. 모든 작업은 키보드로 할 수 있습니다.
- 스크립트는 표준 출력을 UTF-8로 설정해, Windows 콘솔에서 중국어, 일본어, 태국어, 한국어를 표시할 때 글자가 깨지는 일을 줄입니다.
- 문서는 Markdown 제목으로 나뉘어 있어, 스크린 리더의 제목 탐색으로 필요한 부분에 바로 이동할 수 있습니다.
- LINE 봇 개발을 도울 때 skill은 Flex Message 같은 메시지에 `altText`를 쓰도록 안내합니다. 이 텍스트는 알림, 채팅 목록, 인용 미리보기에 표시됩니다.

## 지원 환경

- macOS, Linux, Windows(PowerShell, Windows Terminal), Python 3.8 이상.
- UTF-8을 표시할 수 있는 터미널.
- 문서는 GitHub 웹페이지, Markdown 뷰어, 일반 텍스트 편집기에서 읽을 수 있습니다.

## 알려진 제한 사항

- [설치 가이드](/INSTALL_ko.md)의 "도구별 skill 폴더"는 5열 12행 표라서 스크린 리더나 좁은 화면에서는 읽기 어렵습니다.
- README의 "프로젝트 구조" 절은 선 그리기 문자(`├──`, `└──`)로 디렉터리 트리를 그리므로, 스크린 리더가 이 기호를 하나하나 읽을 수 있습니다.
- `SKILL.md`, `references/`, 스크립트의 메시지와 `-h` 도움말은 영어로만 되어 있습니다.
- 다른 언어의 문서는 번역본이며, 내용이 다르면 [번체 중국어판](/README.md)을 기준으로 합니다.
- Claude, ChatGPT, Codex 등의 화면은 각 업체가 제공하므로 이 프로젝트가 통제할 수 없습니다.
- 아직 스크린 리더로 체계적인 테스트를 하지 않았습니다.

## 접근성 문제 신고

["Accessibility barrier"(접근성 장벽) issue를 열고](https://github.com/Scorpio-meow/LINE-skill/issues/new?template=accessibility.yml) 어디서 문제를 겪었는지, 사용하는 보조 기술과 환경, 어떤 어려움이 있었는지 알려 주세요. 공개하기 어렵다면 yao921024@gmail.com으로 이메일을 보내도 됩니다. 개인이 관리하는 프로젝트라 정해진 응답 기한은 없지만, 모든 신고를 꼼꼼히 읽겠습니다.

LINE 봇 개발을 도울 때 skill이 그 밖에 어떤 접근성 사항을 안내하면 좋을지 제안도 환영합니다.

마지막 업데이트: 2026-12-26
