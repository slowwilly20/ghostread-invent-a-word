// Entry for make.fun "Invent a Word We Need" bounty.
// The entry is ONE line, at most 140 characters: one new English word
// plus its definition in a single clear line (bounty brief).
// "Ghosting" already exists, but "read but never replied" was only
// ever a phrase ("left on read") — never one word. Ghost + read
// receipt = instantly understood.
const ENTRY =
  'ghostread — to read someone\'s message (blue ticks / "seen" appears) and never reply to it.';

// Guard: the entry must stay exactly one line of at most 140 characters.
if (ENTRY.includes("\n") || ENTRY.length > 140) {
  console.error(`entry must be one line of at most 140 characters, got ${ENTRY.length}`);
  process.exit(1);
}

console.log(ENTRY);
