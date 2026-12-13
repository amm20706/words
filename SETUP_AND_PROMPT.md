# All-Pro+ 맞춤형 멀티 AI 팀 실행 가이드 (앱 개발 · 영상 제작 · 교육 분석)

## 1. 폴더 적용 방법
이 압축 파일의 내용(`CLAUDE.md`와 `.claude/` 폴더)을 작업할 프로젝트 루트에 그대로 복사하세요.
포함된 스킬 5종:
- `.claude/skills/quick-app-builder/SKILL.md` (간단한 앱 개발)
- `.claude/skills/video-content-studio/SKILL.md` (영상·콘텐츠 제작)
- `.claude/skills/edu-trend-analyst/SKILL.md` (교육 트렌드 조사·데이터 분석)
- `.claude/skills/codex-research/SKILL.md` (방대한 자료·로컬 탐색 격리)
- `.claude/skills/cross-review/SKILL.md` (만든 AI ≠ 검수 AI 3관점 교차 리뷰)

## 2. Claude Code에서 바로 써먹는 도메인별 실행 프롬프트 3종

### ① 간단한 앱 개발할 때
```text
`quick-app-builder` 스킬을 사용해 [만들고 싶은 앱 설명]을 만들어 줘.
1단계 1페이지 기획안 먼저 보여주고 승인받으면 구현한 뒤, Codex(`/codex:adversarial-review`)와 `agy -p`로 버그·UX 교차 검증까지 진행해 줘.
```

### ② 영상·콘텐츠 제작할 때
```text
`video-content-studio` 스킬로 "[영상 주제]" 유튜브 롱폼(약 8분)과 파생 쇼츠 1편을 기획해 줘.
`agy -p`로 최신 트렌드와 유사 인기 영상 구조를 먼저 조사하고, (첨부한 데이터 파일이 있다면) Codex로 분석한 뒤, 도입부 훅 3안·전체 대본·썸네일 프롬프트·설명란까지 한 번에 정리해 줘.
```

### ③ 교육 트렌드 조사 및 데이터 분석할 때
```text
`edu-trend-analyst` 스킬로 "[교육 주제]" 트렌드 조사와 데이터 분석 보고서를 만들어 줘.
`agy -p`로 최신 정책·사례를 출처와 함께 조사하고, Codex로 `[데이터 파일 경로]`를 정량 분석한 뒤(개인정보 컬럼 제외), 최종 마크다운 보고서로 통합해 줘.
```
