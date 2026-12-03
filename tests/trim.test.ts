import { beforeEach, describe, expect, it } from 'vitest';
import { createTask, resetTasks } from '../tasks/index';

describe('제목 공백 제거', () => {
  beforeEach(() => resetTasks());

  it('제목 앞뒤 공백을 제거해 저장한다', () => {
    const task = createTask({ title: '  주간 보고  ', due: '2026-12-10' });
    expect(task.title).toBe('주간 보고');
  });
});
