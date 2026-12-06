import type { Db } from '../db/types';
import { settingsRepository } from './settingsRepository';

export interface CoachMessage {
  id: string;
  from: 'me' | 'coach';
  text: string;
  suggestions?: string[];
  error?: boolean;
}

export interface CoachChat {
  id: string;
  /** The first question, shortened; shown in the history list. */
  title: string;
  updatedAt: string;
  messages: CoachMessage[];
}

const KEY = 'coach_chats';
/** Keeps the history small: the newest chats, each with its newest messages. */
export const MAX_CHATS = 30;
export const MAX_MESSAGES = 100;

const newest = (chats: CoachChat[]) => [...chats].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

/** AI coach conversations, stored on this device only (newest first). */
export const coachChatRepository = {
  async list(db: Db): Promise<CoachChat[]> {
    const chats = await settingsRepository.get<CoachChat[]>(db, KEY, []);
    return Array.isArray(chats) ? newest(chats) : [];
  },

  async get(db: Db, id: string): Promise<CoachChat | null> {
    return (await this.list(db)).find((c) => c.id === id) ?? null;
  },

  /** Inserts or replaces a chat; an empty chat is never stored. */
  async save(db: Db, chat: CoachChat): Promise<void> {
    if (chat.messages.length === 0) return;
    const others = (await this.list(db)).filter((c) => c.id !== chat.id);
    const trimmed: CoachChat = { ...chat, title: chat.title.slice(0, 80), messages: chat.messages.slice(-MAX_MESSAGES) };
    await settingsRepository.set(db, KEY, newest([trimmed, ...others]).slice(0, MAX_CHATS));
  },

  async remove(db: Db, id: string): Promise<void> {
    await settingsRepository.set(db, KEY, (await this.list(db)).filter((c) => c.id !== id));
  },

  async clear(db: Db): Promise<void> {
    await settingsRepository.remove(db, KEY);
  },
};
