// Ambient type declaration for the open-source word list package.
// `an-array-of-english-words` ships a JSON array of ~275k lowercase English
// words (MIT licensed, SCOWL-derived) with no bundled TypeScript types.
declare module "an-array-of-english-words" {
  const words: string[];
  export default words;
}
