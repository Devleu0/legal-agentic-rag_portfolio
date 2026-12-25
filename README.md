# 진흥 법률 에이전트 포트폴리오 페이지

한국어 법률 Agentic RAG 프로젝트 [legal-agentic-rag-public](https://github.com/Devleu0/legal-agentic-rag-public)를 소개하는 정적 페이지입니다. 빌드 도구 없이 HTML, CSS, ES Modules만 씁니다.

## 실행

```bash
python3 -m http.server 8080   # 저장소 루트에서, http://localhost:8080
```

ES Modules를 쓰므로 `file://`로는 열리지 않습니다.

## 구조

```
index.html                 마크업과 설명 문단
css/base.css               색·글꼴 토큰, 리셋, 형광펜 표시
css/layout.css             섹션, 내비, 첫 화면
css/components.css         결정 목록, 그래프, 화면 탭 등
js/main.js                 모듈 조립
js/data/content.js         ★ 문구·수치·근거 문서 링크
js/lib/dom.js              DOM 헬퍼
js/sections/render.js      데이터 → 화면
js/sections/screens.js     기능 화면 탭, 영상
js/sections/nav.js         모바일 메뉴
scripts/optimize-media.sh  발표 자료 속 GIF → mp4·포스터
```

## 수정 가이드

| 하고 싶은 일 | 고칠 곳 |
|---|---|
| 역할, 결정, 평가 수치, 기술 스택 | `js/data/content.js` |
| 소개 문단, 검정 설명 | `index.html` |
| 색·글꼴 | `css/base.css`의 `:root` |
| 시연 영상 교체 | `scripts/optimize-media.sh <발표자료.pptx>` |

## 협업 규칙

- `feature/<주제>` 브랜치 → PR → 리뷰 후 병합
- 수치는 원본 저장소의 문서와 같은 값만 쓰고, 근거 문서 링크를 함께 답니다.
- 이름, 학번, 소속, 연락처와 팀원 이름은 넣지 않습니다.
