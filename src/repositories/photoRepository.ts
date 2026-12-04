import { Directory, File, Paths } from 'expo-file-system';
import type { Db } from '../db/types';
import { newId } from '../lib/id';

/**
 * Progress photos stay on the device: the picked image is copied into the
 * app's private documents folder and only its local URI is stored.
 * Nothing is uploaded.
 */

export interface ProgressPhoto {
  id: string;
  takenOn: string;
  fileUri: string;
  pose: string | null;
  note: string;
}

interface Row {
  id: string;
  taken_on: string;
  file_uri: string;
  pose: string | null;
  note: string;
}
const fromRow = (r: Row): ProgressPhoto => ({ id: r.id, takenOn: r.taken_on, fileUri: r.file_uri, pose: r.pose, note: r.note });

export const PHOTO_POSES = ['Front', 'Side', 'Back'] as const;

function photoDir(): Directory {
  const dir = new Directory(Paths.document, 'progress-photos');
  if (!dir.exists) dir.create({ intermediates: true });
  return dir;
}

/** Documents path changes between iOS app updates; store the file name and resolve at read time. */
function resolve(stored: string): string {
  if (stored.startsWith('file://')) {
    const name = stored.split('/').pop()!;
    return new File(photoDir(), name).uri;
  }
  return new File(photoDir(), stored).uri;
}

export const photoRepository = {
  async add(db: Db, sourceUri: string, takenOn: string, pose: string | null): Promise<ProgressPhoto> {
    const id = newId();
    const ext = (sourceUri.split('?')[0].split('.').pop() || 'jpg').toLowerCase().slice(0, 4);
    const name = `${id}.${ext}`;
    const dest = new File(photoDir(), name);
    await new File(sourceUri).copy(dest);
    await db.runAsync('INSERT INTO progress_photos (id, taken_on, file_uri, pose, note) VALUES (?, ?, ?, ?, ?)', [
      id,
      takenOn,
      name,
      pose,
      '',
    ]);
    return { id, takenOn, fileUri: dest.uri, pose, note: '' };
  },

  async list(db: Db): Promise<ProgressPhoto[]> {
    const rows = await db.getAllAsync<Row>('SELECT * FROM progress_photos ORDER BY taken_on DESC, rowid DESC', []);
    return rows.map((r) => ({ ...fromRow(r), fileUri: resolve(r.file_uri) }));
  },

  async remove(db: Db, photo: ProgressPhoto): Promise<void> {
    try {
      const f = new File(photo.fileUri);
      if (f.exists) f.delete();
    } catch {
      // File already gone — still remove the record.
    }
    await db.runAsync('DELETE FROM progress_photos WHERE id = ?', [photo.id]);
  },

  /** Delete all photo files (used by "delete all data"). */
  deleteAllFiles(): void {
    try {
      const dir = new Directory(Paths.document, 'progress-photos');
      if (dir.exists) dir.delete();
    } catch {
      // ignore
    }
  },
};
