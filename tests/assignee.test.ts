import { beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../server/app';
import { createTask, resetTasks } from '../tasks/index';

// 요구사항 「담당자 지정」 — POST /api/tasks { title, due?, assigneeId? }
describe('담당자 지정', () => {
  beforeEach(() => resetTasks());

  it('담당자를 지정해 저장하면 할 일에 assigneeId 가 남는다', () => {
    const task = createTask({ title: '주간 보고', due: '2026-12-10', assigneeId: 7 });
    expect(task.assigneeId).toBe(7);
  });

  it('담당자 없이 저장할 수 있다', () => {
    const task = createTask({ title: '주간 보고' });
    expect(task.assigneeId).toBeUndefined();
  });

  it('POST /api/tasks 가 assigneeId 를 받아 저장하고 GET 에 나온다', async () => {
    const app = createApp();
    const created = await request(app).post('/api/tasks').send({ title: '주간 보고', assigneeId: 7 });
    expect(created.status).toBe(201);
    expect(created.body.assigneeId).toBe(7);
    const list = await request(app).get('/api/tasks');
    expect(list.body[0].assigneeId).toBe(7);
  });
});
