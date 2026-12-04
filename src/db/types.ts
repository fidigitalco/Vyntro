/**
 * The minimal database surface the app depends on. expo-sqlite's
 * SQLiteDatabase satisfies it in the app; tests provide a Node SQLite
 * adapter. Keeping repositories behind this interface is also what makes
 * a future sync layer possible without touching screens.
 */
export type SqlParam = string | number | null;

export interface Db {
  execAsync(sql: string): Promise<void>;
  runAsync(sql: string, params: SqlParam[]): Promise<{ changes: number; lastInsertRowId: number }>;
  getFirstAsync<T>(sql: string, params: SqlParam[]): Promise<T | null>;
  getAllAsync<T>(sql: string, params: SqlParam[]): Promise<T[]>;
  withTransactionAsync(task: () => Promise<void>): Promise<void>;
}
