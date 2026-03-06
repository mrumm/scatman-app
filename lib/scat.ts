export type ScatOptions = {
  silliness: number;
  turboYodel: boolean;
};

const openers = [
  "Skibba",
  "Wobba",
  "Flip-flop",
  "Bing-bong",
  "Zooma",
  "Noodle",
  "Bop-a",
  "Whoopity",
  "Jelly",
  "Ding dong"
];

const syllables = [
  "ba",
  "bop",
  "zoo",
  "dee",
  "wah",
  "plip",
  "shoo",
  "tiki",
  "mow",
  "zing",
  "doo",
  "fla",
  "sko",
  "yak",
  "brr"
];

const spiceWords = [
  "banana-cha-cha",
  "moon-spaghetti",
  "pickle-jazz",
  "disco-pigeon",
  "rubber-trombone",
  "waffle-thunder",
  "goose-rumba",
  "tiny-kazoo"
];

const endings = ["!!", "?!", "~", "!!!", "... maybe.", "(crowd goes wild)"];

function randomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function makeChunk(size: number): string {
  return new Array(size).fill(0).map(() => randomItem(syllables)).join("-");
}

export function generateScatLine(options: ScatOptions): string {
  const silliness = Math.min(10, Math.max(1, Math.round(options.silliness)));
  const baseChunks = 2 + Math.floor(silliness / 2);
  const turboBonus = options.turboYodel ? 3 : 0;
  const totalChunks = baseChunks + turboBonus;

  const chunks = [randomItem(openers)];

  for (let i = 0; i < totalChunks; i += 1) {
    const chunkSize = 2 + Math.floor(Math.random() * 3);
    chunks.push(makeChunk(chunkSize));

    if (Math.random() < silliness / 14) {
      chunks.push(randomItem(spiceWords));
    }
  }

  if (options.turboYodel) {
    chunks.push("YODEL-WIGGLE");
  }

  return `${chunks.join(" ")} ${randomItem(endings)}`;
}
