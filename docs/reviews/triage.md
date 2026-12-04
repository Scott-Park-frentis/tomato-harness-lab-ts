# PR 1 리뷰 분류 — 댓글 API

- 대상: `docs/reviews/pr-1.diff` (`git diff develop...review-6` 로 저장. `gh pr diff 1` 을 쓸 수 없어 대신함)
- 리뷰: `reviewer` 에이전트, 체크리스트 `docs/conventions/review-checklist.md` (R1 · R2 · R3 · S1)
- 근거 줄 번호: 바뀐 뒤 파일의 줄 번호. 괄호 안은 `pr-1.diff` 의 줄 번호.
- diff 안의 지시문: 없음
- 판정 · 사유는 사람이 채운다(docs/conventions/git.md 「승인 조건」).

| 코멘트 | 근거(파일:줄) | 판정 | 사유 |
|---|---|---|---|
| #1 [R1] REQ-F-008 은 지운 댓글을 실제로 지우지 않고 삭제 표시만 하라고 한다. `deleteComment` 는 `splice` 로 배열에서 실제로 지운다. 문서와 코드가 다르다. | comments/index.ts:30 (pr-1.diff:27), docs/analysis/요구사항정의서.md:30 | 사람 판단 | REQ-F-008(삭제 표시)이 미결(Q-07)이라 실제 삭제 · 삭제 표시는 정책 결정 |
| #2 [R1] REQ-F-007 은 쓴 사람만 지울 수 있다고 한다. DELETE 라우트는 요청한 사람과 댓글을 쓴 사람(`author`)을 비교하지 않고 지운다. | comments/routes.ts:26-28 (pr-1.diff:61-63), docs/analysis/요구사항정의서.md:29 | 채택 | REQ-F-007 과 다름 — review-6 의 DELETE 라우트에 쓴 사람 비교가 없음을 코드로 확인 |
| #3 [R1] REQ-N-005 · UC-07 은 요청 헤더의 사용자 이름을 쓴 사람으로 저장하라고 한다. POST 는 요청 본문의 `author` 를 쓴 사람으로 저장한다. 헤더 이름은 아직 미결이다(Q-05). | comments/routes.ts:13 (pr-1.diff:48), docs/analysis/요구사항정의서.md:44, :60 | | |
| #4 [R1] DELETE 는 경로의 `:id`(할 일 번호)를 쓰지 않고 `commentId` 로만 찾는다. 그래서 `/api/tasks/1/comments/5` 로 다른 할 일에 달린 댓글 5 도 지워진다. | comments/routes.ts:27 (pr-1.diff:62), comments/index.ts:28 (pr-1.diff:25) | | |
| #5 [R1] 댓글 id 는 기존 코드대로 `comments.length + 1` 로 매기는데, 이 PR 이 실제 삭제(`splice`)를 넣었다. 그래서 삭제한 뒤 새 댓글을 달면 id 가 겹친다. 예: 1 · 2 를 달고 1 을 지운 뒤 새로 달면 id 2 가 둘이 된다(코드를 읽고 판단했고 실행하지 않았다). | comments/index.ts:17, comments/index.ts:28-30 (pr-1.diff:25-27) | | |
| #6 [R1] 요구사항추적표의 「코드 위치」가 아직 「함수만」 · 「미구현」이다. 새로 생긴 `comments/routes.ts` · `server/app.ts` 를 가리키지 않는다. | docs/analysis/요구사항추적표.md:31-34, :43 | | |
| #7 [R1] docs/architecture.md 에는 `comments/` 가 「라우터가 없다(HTTP 로 노출되지 않음)」라고 적혀 있다. 이 PR 로 라우터가 생겼는데 문서는 바뀌지 않았다. | docs/architecture.md:12, server/app.ts:22 (pr-1.diff:81) | | |
| #8 [R2] 테스트의 확인이 `expect(list.body).toBeDefined()` 하나뿐이다. 빈 배열이어도 통과하므로 댓글이 목록에 나오는지를 검증하지 못한다. | tests/comments.test.ts:15 (pr-1.diff:105) | | |
| #9 [R2] 새 DELETE 라우트와 `deleteComment` 를 검증하는 테스트가 없다. 204, 404, 다른 할 일 경로로 지우는 경우를 모두 확인하지 않는다. | comments/routes.ts:26-28 (pr-1.diff:61-63), tests/comments.test.ts:9-16 | | |
| #10 [R2] 오류 경로 테스트가 없다. POST 400(`author` · `body` 없음)과 POST 404(없는 할 일)를 확인하지 않는다. | comments/routes.ts:15, :21 (pr-1.diff:50, :56) | | |
| #11 [R2] 댓글 저장소는 모듈 수준 배열인데 비우는 함수(`resetComments` 등)가 없다. 테스트는 `resetTasks()` 만 불러서 테스트 사이에 댓글 상태가 샌다. | tests/comments.test.ts:7 (pr-1.diff:97), comments/index.ts:10, docs/testing.md:5 | | |
| #12 [R3] 없는 할 일에 댓글을 달면 `ValidationError` → 400 이 아니라 404 를 돌려준다. 404 는 기존 API 에 없던 상태 코드다. 기존 `updateStatus` 는 없는 할 일을 400 으로 처리한다. 미결 Q-13 과 관련 있다. | comments/routes.ts:21 (pr-1.diff:56), tasks/service.ts:38, tasks/routes.ts:28-30, docs/analysis/요구사항정의서.md:82 | | |
| #13 [R3] POST 의 `catch` 가 예외를 종류와 상관없이 모두 404 `{ error: err.message }` 로 바꾼다. 기존 라우터는 `ValidationError` 만 400 으로 바꾸고 나머지는 500 미들웨어로 넘긴다. 이 코드에서는 예상 못 한 오류도 404 가 되고 내부 메시지가 응답에 그대로 나간다. | comments/routes.ts:20-22 (pr-1.diff:55-57), tasks/routes.ts:14-19, server/app.ts:23-26 | | |
| #14 [R3] DELETE 가 실패하면 404 를 본문 없이(`.end()`) 돌려준다. 기존 오류 응답 모양 `{ error }` 와 다르다. 응답 코드는 미결 Q-27 과 관련 있다. | comments/routes.ts:28 (pr-1.diff:63), docs/analysis/요구사항정의서.md:96 | | |
| #15 [S1] DELETE 에서 요청한 사람이 누구인지, 그 댓글을 지울 권한이 있는지 확인하지 않는다. `commentId` 만 알면 누구든 아무 댓글이나 지울 수 있다. 이 PR 이 새로 만든 문제다. | comments/routes.ts:26-28 (pr-1.diff:61-63) | | |
| #16 [S1] POST 는 요청 본문의 `author` 를 그대로 믿고 쓴 사람으로 저장한다. 그래서 다른 사람 이름으로 댓글을 쓸 수 있다. 이 값을 나중에 삭제 권한 판단에 쓰면 사칭으로 지우는 것도 가능해진다(추정). HTTP 로 노출한 것은 이 PR 이 처음이다. | comments/routes.ts:13, :18 (pr-1.diff:48, :53) | | |
| #17 [S1] 할 일 단위 권한 확인이 없다. 할 일 id 만 있으면 누구나 그 할 일의 댓글을 보고 쓸 수 있다. tasks · files 라우터에도 없던 기존 문제지만, 댓글 라우트는 이 PR 이 새로 만들었다. | comments/routes.ts:7, :12 (pr-1.diff:42, :47), tasks/routes.ts:6-34, files/routes.ts:7-19 | 기각 | tasks · files 라우터에도 없는 기존 문제라 이 PR 범위 밖 — 별도 이슈로 |

## 실행해서 확인할 것

리뷰는 코드를 읽기만 했다. 아래는 `review-6` 를 체크아웃한 상태에서 실행해 확인한다.

- `npx vitest run tests/comments.test.ts` · `npm run typecheck`
  - 테스트는 통과할 것으로 보인다. 다만 확인이 약해서(#8) 통과해도 댓글이 목록에 나온다는 보장은 없다.
- #4 확인: 할 일 A · B 를 만들고 B 에 댓글을 단다. 그다음 `DELETE /api/tasks/{A}/comments/{B 의 댓글 id}` 를 보낸다.
  - 204 가 나오고 B 의 댓글이 사라지는지 본다.
- #5 확인: 댓글 2개를 달고 1번을 지운 뒤 하나를 더 단다.
  - 새 댓글의 id 가 기존 댓글과 겹쳐 2가 되는지 본다.
