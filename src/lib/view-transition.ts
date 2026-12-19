export function photoTransitionName(src: string) {
  const file = src.slice(src.lastIndexOf('/') + 1);
  const name = file.includes('.') ? file.slice(0, file.lastIndexOf('.')) : file;
  return `photo-${name.replace(/[^a-z0-9-]/gi, '-')}`;
}
