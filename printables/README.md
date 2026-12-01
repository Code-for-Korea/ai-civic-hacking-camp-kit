# 인쇄물

바로 인쇄할 PDF는 [Releases](https://github.com/Code-for-Korea/ai-civic-hacking-camp-kit/releases)에 있어요. HTML을 브라우저로 열어서 인쇄(Ctrl/Cmd+P)해도 A4로 나와요. 이때 여백은 “없음”, “배경 그래픽”은 켜 주세요.

| 파일 | 한 장에 | 몇 장 | 언제 쓰나 |
|---|---|---|---|
| [sentence-card.html](sentence-card.html) | 4장 | 참가자 1명당 1~2장 | 찾기 ④ 문장 완성 |
| [interview-card.html](interview-card.html) | 2장 | 참가자 1명당 1장 | 찾기 ③ 짝궁 인터뷰 |
| [feedback-card.html](feedback-card.html) | 2장 | 참가자 1명당 1장 | 만들기 · 짝궁 피드백 |
| [prompt-card.html](prompt-card.html) | 4장 | 참가자 1명당 1장 | 만들기 · 첫 버전 |
| [run-sheet-poster.html](run-sheet-poster.html) | A4 가로 1장 | 진행자 수 + 벽에 1장 | 하루 종일 |

카드는 점선을 따라 잘라요. 모든 파일의 PDF는 저장소 맨 위에서 `npm run build` 로 한꺼번에 만들 수 있어요(`dist/printables/`).

행동강령은 [facilitator/code-of-conduct.md](../facilitator/code-of-conduct.md)를 인쇄해 붙여 두세요.

글자를 바꾸려면 HTML 파일을 메모장이나 코드 편집기로 열어 고치면 돼요. 공통 스타일은 `print.css`에 있어요.
