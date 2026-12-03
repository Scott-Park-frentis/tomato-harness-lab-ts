import { Router } from 'express';
import { addComment, deleteComment, listComments } from './index';

export const commentsRouter = Router();

// GET /api/tasks/:id/comments
commentsRouter.get('/:id/comments', (req, res) => {
  res.json(listComments(Number(req.params.id)));
});

// POST /api/tasks/:id/comments  { "author": "민수", "body": "..." }
commentsRouter.post('/:id/comments', (req, res) => {
  const { author, body } = req.body ?? {};
  if (typeof author !== 'string' || typeof body !== 'string' || body.length === 0) {
    res.status(400).json({ error: 'author · body 가 필요합니다' });
    return;
  }
  try {
    res.status(201).json(addComment(Number(req.params.id), author, body));
  } catch (err) {
    res.status(404).json({ error: (err as Error).message });
  }
});

// DELETE /api/tasks/:id/comments/:commentId
commentsRouter.delete('/:id/comments/:commentId', (req, res) => {
  const ok = deleteComment(Number(req.params.commentId));
  res.status(ok ? 204 : 404).end();
});
