// One line to my past self, moments before that trade.
// The entry writes its single line to /output/entry.txt and prints
// exactly that one line to stdout — nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const warning =
  "Hey, past me: that 3 a.m. 'buy the dip' is a trap — the coin drops another 80%, so close the app and go back to sleep.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", warning, "utf8");
console.log(warning);
