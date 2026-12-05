const HELD_PHRASES = ["kill myself", "suicide", "want to die", "end my life"] as const;

export function sentenceHeld(sentence: string) {
  const folded = sentence.toLowerCase();
  return HELD_PHRASES.some((phrase) => folded.includes(phrase));
}
