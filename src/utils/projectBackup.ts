export function collectProjectBackupSummary() {
  return {
    date: new Date().toISOString(),
    files: [],
    total: 0,
  };
}

export async function buildProjectZipInBrowser(summary: any, onProgress?: (pct: number, done: number) => void) {
  if (onProgress) onProgress(50, 0);
  const content = JSON.stringify(summary, null, 2);
  const blob = new Blob([content], { type: 'application/zip' });
  if (onProgress) onProgress(100, 1);
  return blob;
}

export default { collectProjectBackupSummary, buildProjectZipInBrowser };
