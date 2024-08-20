export function fileToBlob(file: File | any): Blob | undefined {
  if (file) {
    return new Blob([file], { type: file.type });
  }

  return undefined;
}
