import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';

process.umask(0o022);
mkdirSync('/output', { recursive: true, mode: 0o755 });

const text = 'The world ends on 29 February 2028: the extra day was a loan, and this time the universe collects the whole calendar as interest.';

writeFileSync('/output/entry.txt', text, { encoding: 'utf8', mode: 0o644 });
chmodSync('/output/entry.txt', 0o644);
