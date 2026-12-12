// The browser may still read the object URL after click returns, so saveFile frees it a minute later.
const FREE_AFTER_MS = 60_000;

// saveFile saves a blob under a file name, such as the answer of a download.
export function saveFile(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), FREE_AFTER_MS);
}
