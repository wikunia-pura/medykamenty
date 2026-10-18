// File dialogs that reopen in the folder last used.
//
// Since Electron 43 a dialog without `defaultPath` starts in Downloads every
// time, and the OS no longer restores the last-used folder on its own. The
// imports are usually picked from the same folder over and over, so it is
// remembered here (across restarts) and passed in explicitly.

import { dialog, BrowserWindow } from 'electron';
import type { OpenDialogOptions, SaveDialogOptions } from 'electron';
import path from 'path';
import Store from 'electron-store';

const store = new Store<{ lastDialogDir?: string }>({ name: 'app-state' });

function withLastDir(defaultPath: string | undefined): string | undefined {
  const lastDir = store.get('lastDialogDir');
  if (!lastDir) return defaultPath;
  if (!defaultPath) return lastDir;
  // A bare file name ("cutis-backup-….json") lands in the last folder; an
  // absolute path chosen by the caller (e.g. the backups folder) wins.
  return path.isAbsolute(defaultPath) ? defaultPath : path.join(lastDir, defaultPath);
}

function remember(filePath: string | undefined): void {
  if (filePath) store.set('lastDialogDir', path.dirname(filePath));
}

export async function openDialog(win: BrowserWindow, options: OpenDialogOptions) {
  const result = await dialog.showOpenDialog(win, {
    ...options,
    defaultPath: withLastDir(options.defaultPath),
  });
  if (!result.canceled) remember(result.filePaths[0]);
  return result;
}

export async function saveDialog(win: BrowserWindow, options: SaveDialogOptions) {
  const result = await dialog.showSaveDialog(win, {
    ...options,
    defaultPath: withLastDir(options.defaultPath),
  });
  if (!result.canceled) remember(result.filePath);
  return result;
}
