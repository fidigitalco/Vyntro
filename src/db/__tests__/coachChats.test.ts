/**
 * @jest-environment node
 */
import { coachChatRepository, MAX_CHATS, MAX_MESSAGES, type CoachChat } from '../../repositories/coachChatRepository';
import { deleteAllData } from '../../services/backupCore';
import { migrate } from '../migrations';
import { createTestDb } from './nodeSqliteDb';

const chat = (id: string, updatedAt: string, n = 2): CoachChat => ({
  id,
  title: `Question ${id}`,
  updatedAt,
  messages: Array.from({ length: n }, (_, i) => ({ id: `${id}-${i}`, from: i % 2 ? 'coach' : 'me', text: `m${i}` })),
});

describe('AI coach chat history', () => {
  it('lists newest first, replaces by id, skips empty chats and deletes', async () => {
    const db = createTestDb();
    await migrate(db);
    await coachChatRepository.save(db, chat('a', '2026-12-01T10:00:00Z'));
    await coachChatRepository.save(db, chat('b', '2026-12-02T10:00:00Z'));
    await coachChatRepository.save(db, { ...chat('c', '2026-12-03T10:00:00Z'), messages: [] });
    await coachChatRepository.save(db, chat('a', '2026-12-04T10:00:00Z', 4));
    const list = await coachChatRepository.list(db);
    expect(list.map((c) => c.id)).toEqual(['a', 'b']);
    expect(list[0].messages).toHaveLength(4);
    await coachChatRepository.remove(db, 'a');
    expect((await coachChatRepository.list(db)).map((c) => c.id)).toEqual(['b']);
  });

  it('keeps at most the newest chats and messages, and is wiped with all data', async () => {
    const db = createTestDb();
    await migrate(db);
    for (let i = 0; i < MAX_CHATS + 5; i++) await coachChatRepository.save(db, chat(`c${i}`, new Date(Date.UTC(2026, 0, 1, 0, i)).toISOString()));
    await coachChatRepository.save(db, chat('long', '2027-01-01T00:00:00Z', MAX_MESSAGES + 20));
    const list = await coachChatRepository.list(db);
    expect(list).toHaveLength(MAX_CHATS);
    expect(list[0].id).toBe('long');
    expect(list[0].messages).toHaveLength(MAX_MESSAGES);
    expect(list[0].messages.at(-1)?.text).toBe(`m${MAX_MESSAGES + 19}`);
    expect(list.some((c) => c.id === 'c0')).toBe(false);
    await deleteAllData(db);
    expect(await coachChatRepository.list(db)).toEqual([]);
  });
});
