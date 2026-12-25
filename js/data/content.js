// 페이지의 문구와 수치. 내용만 바꿀 때는 이 파일만 수정한다.
// 수치를 바꿀 때는 source(원본 저장소 문서)와 같은 값인지 확인한다.

export const REPO = 'https://github.com/Devleu0/legal-agentic-rag-public';
const doc = (path) => `${REPO}/blob/main/${path}`;
const DECISIONS = doc('docs/decisions.md');

export const facts = [
  ['기간', '2026.10 ~ 2026.12'],
  ['형태', '캡스톤 디자인, 5인 팀'],
  ['담당', '데이터·검색, 핵심 기능, 평가'],
  ['검색 대상', '원문 조각 390만 개'],
];

export const role = [
  '법령·판례 데이터 정리와 검색 구축',
  '답변 신뢰도 점수, 조문·날짜·금액 검사',
  '사건 되묻기와 기한 계산, 계약서 점검 같은 특화 기능',
  '달력 내보내기, 문서 첨부 같은 편의 기능',
  'AI 모델 비교 평가와 통계 검정',
];

// key: true 이면 형광펜으로 강조
export const pipeline = [
  { title: '질문 다듬기', body: '일상어를 법률 용어로 바꾸고 관련 법령과 조문 후보를 뽑습니다.' },
  { title: '원문 찾기', body: '법률·판례·행정규칙을 종류별로 검색하고, 조문이 인용한 조문도 따라갑니다.' },
  { title: '근거 확인', key: true, body: '답이 되는 문장을 원문 그대로 인용해야 통과합니다. 인용이 실제로 있는지는 코드가 대조합니다.' },
  { title: '신뢰도 계산', body: '네 가지 신호로 근거가 충분한지 점수를 냅니다.' },
  { title: '답변 쓰기', body: '결론, 할 일, 달라지는 조건, 근거 순서로 씁니다.' },
  { title: '답변 검사', key: true, body: '근거에 없는 조문·날짜·금액이 있으면 한 번 다시 쓰고, 그래도 남으면 그 문장을 뺍니다.' },
];

export const decisions = [
  {
    title: '일반 PC에서 390만 개 벡터 검색하기',
    problem: '처음 쓴 Chroma는 색인에 메모리 23GB가 필요해 RAM 16GB PC에 올릴 수 없었습니다.',
    decision: 'Qdrant로 옮겨 압축한 벡터만 메모리에 두고 원본은 디스크에 뒀습니다. 본문은 SQLite로 분리했습니다.',
    metric: { label: '메모리', before: '23GB', after: '6GB' },
    note: '첫 질의 303초 → 0.2초, 상위 10개 안에 정답 근거가 든 비율 24.3% → 35.6%',
    source: ['결정 기록 D-01', DECISIONS],
  },
  {
    title: '조문끼리의 인용을 검색에 쓰기',
    problem: '3.5GB짜리 그래프 JSON을 통째로 메모리에 올려야 했고, 인용의 절반 이상이 실제 조문으로 이어지지 않았습니다.',
    decision: '지식 그래프를 SQLite로 다시 만들고, 실제 조문 조각에 닿는 연결만 저장했습니다.',
    metric: { label: '인용 연결률', before: '40.6%', after: '81.4%' },
    note: '그래프를 메모리에 올리지 않고 디스크에서 조회합니다.',
    source: ['결정 기록 D-02', DECISIONS],
  },
  {
    title: '할 일과 기한은 모델에 맡기지 않기',
    problem: '사실을 다 알려 줘도 모델은 꼭 해야 할 일을 빠뜨렸고, 틀린 기한을 적기도 했습니다.',
    decision: '사건마다 필요한 사실을 되묻고, 진단과 할 일은 규칙이, 기한과 금액은 코드가 계산하게 했습니다.',
    metric: { label: '할 일을 모두 안내한 시나리오', before: '9/30', after: '30/30' },
    note: '비교 대상은 첫 메시지만 받은 GPT입니다. 규칙을 이 30개를 보며 썼기 때문에 새 사건에서는 낮아질 수 있습니다.',
    source: ['초기 평가 기록', doc('docs/evaluation/history.md')],
  },
  {
    title: '계약서 점검은 사람이 쓴 항목으로',
    problem: '모델에게 불리한 조항을 자유롭게 찾게 하면, 문제없는 조항까지 표시했습니다.',
    decision: '점검 항목 11개의 설명과 근거를 미리 써 두고, 모델은 조항과 항목을 짝짓기만 합니다. 인용은 코드가 확인합니다.',
    metric: { label: '정확히 맞힌 횟수 (9개 × 3회)', before: '7/27', after: '27/27' },
    note: '비교 대상은 Claude 단독입니다. 같은 시험에서 GPT를 붙인 진흥은 24/27이었습니다.',
    source: ['계약서 비교 노트', doc('docs/updates/2026-11-13-rubric-and-contract-baseline.md')],
  },
  {
    title: '질문에 맞는 근거인지 점수로 재기',
    problem: '참고한 논문의 신뢰도 지표는 근거 자체의 질을 재서, 질문과 상관없는 조문도 점수가 높았습니다.',
    decision: '평가 질문에서 정답 근거를 찾은 경우와 못 찾은 경우를 잘 가르는 신호를 골라 공식을 다시 만들었습니다.',
    metric: { label: '근거를 확인하지 못한 답의 점수 상한', after: '0.30' },
    note: '자료에 없는 법령을 물은 경우에도 같은 상한을 둡니다. 경고 기준은 0.45입니다.',
    source: ['신뢰도 공식과 논문', doc('docs/design/trust-formula-vs-paper.md')],
  },
];

// 원문과 맞는 주장의 비율(%), diff: 두 시스템이 모두 답한 질문만 비교한 차이
export const results = [
  { model: 'GPT-6.2 Sol', ours: 93.2, alone: 77.7, diff: '+14.9%p', ci: '10.2~19.6' },
  { model: 'Gemini 4 Neon', ours: 92.5, alone: 67.1, diff: '+23.8%p', ci: '18.7~28.9' },
  { model: 'Claude Sonnet 5.5', ours: 91.1, alone: 54.1, diff: '+36.7%p', ci: '32.2~41.2' },
];

export const limits = [
  '틀린 주장이 줄었다고 단정할 수 없습니다. 주 채점 모델로는 줄었지만, 다른 채점 모델로 다시 채점한 GPT와 Gemini에서는 차이가 유의하지 않았습니다.',
  '채점은 AI가 했고 사람이 검수하지 않았습니다. 두 채점 모델의 판정은 85~87% 같았습니다.',
  '모델마다 한 번씩만 실행했습니다. 신뢰도 기준에 못 미쳐 답을 쓰지 않은 질문 6~11개는 비율에서 빠졌습니다.',
];

export const resultSources = [
  ['80문항 평가', doc('docs/updates/2026-11-25-heldout-v2-cross-model.md')],
  ['통계 검정', doc('docs/updates/2026-11-26-significance.md')],
  ['사전 등록 검정', doc('docs/updates/2026-12-08-confirmatory-81-100.md')],
  ['채점 모델 점검', doc('docs/updates/2026-12-08-judge-check.md')],
];

// file: assets/video/<file>.mp4 와 .jpg
export const screens = [
  { file: 'draft', title: '서류 초안', caption: '내용증명을 써 달라고 하면 확인한 사실을 채운 초안을 만들고, 빈칸을 채워 문서 파일로 받습니다.' },
  { file: 'calendar', title: '기한을 달력에', caption: '사건의 남은 기한을 .ics 파일로 받습니다. 파일은 브라우저에서 만들고 서버로 보내지 않습니다.' },
  { file: 'fee', title: '청구 비용 계산', caption: '지급명령 인지대와 지연손해금을 법에 정해진 계산식대로 코드가 계산합니다.' },
  { file: 'precedent', title: '비슷한 판례', caption: '내 상황과 비슷한 판례를 답변 아래에 보여 주고, 판결 결과와 참조조문까지 이어 봅니다.' },
  { file: 'attach', title: '문서 첨부', caption: '계약서를 첨부해 질문합니다. 문서는 법적 근거가 아니라 내 사실로만 쓰고 저장하지 않습니다.' },
];

export const stack = [
  ['서버', 'Python, FastAPI, LangGraph'],
  ['검색', 'Qdrant, SQLite 지식 그래프, OpenAI 임베딩'],
  ['모델', 'Claude Sonnet 5.5 (평가에 GPT, Gemini, Solar)'],
  ['화면', 'React 19, TypeScript, Vite'],
  ['검사', 'pytest, Vitest, GitHub Actions'],
];

export const practices = [
  '결정마다 이유와 버린 대안을 기록하고, 뒤집은 결정도 지우지 않고 남겼습니다.',
  '문서가 가리키는 파일과 코드 이름이 실제로 있는지 테스트로 검사합니다.',
  '시험용 질문을 잠가 두고, 그 결과를 보고 규칙이나 프롬프트를 고치지 않습니다.',
  '사건 기록과 서류 빈칸, 첨부 문서는 서버에 저장하지 않습니다.',
];
