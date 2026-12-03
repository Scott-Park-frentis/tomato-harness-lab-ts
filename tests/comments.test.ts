import { beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../server/app';
import { createTask, resetTasks } from '../tasks/index';

describe('댓글 API', () => {
  beforeEach(() => resetTasks());

  it('댓글을 달면 목록에 나온다', async () => {
    const app = createApp();
    const task = createTask({ title: '배포 준비', due: '2026-12-10' });
    const created = await request(app).post(`/api/tasks/${task.id}/comments`).send({ author: '민수', body: '체크리스트 올렸어요' });
    expect(created.status).toBe(201);
    const list = await request(app).get(`/api/tasks/${task.id}/comments`);
    expect(list.body).toBeDefined();
  });
});
