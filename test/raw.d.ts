/* Minimal declarations for the style tests: the package has no @types/node. */
declare module '*?raw' {
  const text: string;
  export default text;
}
declare module 'node:fs' {
  export function readFileSync(path: string, encoding: 'utf8'): string;
}
