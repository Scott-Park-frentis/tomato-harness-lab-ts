## PR 1 리뷰 — 댓글 API

`docs/reviews/triage.md` 에서 판정이 「채택」인 코멘트와 「사람 판단」인 질문만 올립니다.

### 고쳐 주세요

| 코멘트 | 근거(파일:줄) |
|---|---|
| #2 [R1] REQ-F-007 은 쓴 사람만 지울 수 있다고 한다. DELETE 라우트는 요청한 사람과 댓글을 쓴 사람(`author`)을 비교하지 않고 지운다. | comments/routes.ts:26-28, docs/analysis/요구사항정의서.md:29 |

### 질문

- #1 [R1] 댓글 삭제를 `splice` 로 실제 삭제할지, REQ-F-008 대로 삭제 표시만 할지(미결 Q-07) 어느 쪽으로 정하셨나요? (comments/index.ts:30, docs/analysis/요구사항정의서.md:30)
