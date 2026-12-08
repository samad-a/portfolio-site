import { defineSprite } from "./grid";
import { items } from "./items";

export const cloud = defineSprite([
  "........KKKK............",
  ".......KWWWWK...KKK.....",
  "....KKKWWWWWWK.KWWWK....",
  "...KWWWWWWWWWWKWWWWWK...",
  ".KKWWWWWWWWWWWWWWWWWWKK.",
  "KWWWWWWWWWWWWWWWWWWWWWWK",
  "KWWWWWWWWWWWWWWWWWWWWWWK",
  "KWWLLWWWWWWWWWWWWWLLWWWK",
  "KLLLLLLWWWWWWLLLLLLLLLLK",
  ".KLLLLLLLLLLLLLLLLLLLLK.",
  "..KKLLLLLLKKKKKLLLLLKK..",
  "....KKKKKK.....KKKKK....",
]);

// More clouds, so the navigation isn't a row of copies.
// Three even puffs.
export const cloudPuffy = defineSprite([
  "........KKKKKKK........",
  "....KKKKWWWWWWWKKKK....",
  "...KWWWWWWWWWWWWWWWK...",
  "..KWWWWWWWWWWWWWWWWWK..",
  "..KWWWWWWWWWWWWWWWWWK..",
  ".KWWWWWWWWWWWWWWWWWWWK.",
  "KWWWWWWWWWWWWWWWWWWWWWK",
  "KWWWWWWWWWWWWWWWWWWWWWK",
  "KWWLLLLLWWWLLLLWWWLLWWK",
  ".KLLLLLLLLLLLLLLLLLLLK.",
  "..KLLLLLKKKLLLLKKKLLK..",
  "...KKKKK...KKKK...KK...",
]);

// Long and low.
export const cloudLong = defineSprite([
  "............KKKKKKK.........",
  "......KKKKKKWWWWWWWKKKKK....",
  ".....KWWWWWWWWWWWWWWWWWWK...",
  "....KWWWWWWWWWWWWWWWWWWWWK..",
  "....KWWWWWWWWWWWWWWWWWWWWK..",
  ".KKKKWWWWWWWWWWWWWWWWWWWWKK.",
  "KWWWWWWWWWWWWWWWWWWWWWWWWWWK",
  "KWWWWLLLLLLWWWWWLLLLLLLLWWWK",
  ".KLLLLLLLLLLLLLLLLLLLLLLLLK.",
  "..KKKLLLLLLKKKKKLLLLLLLLKK..",
  ".....KKKKKK.....KKKKKKKK....",
]);

// One tall puff in the middle.
export const cloudTall = defineSprite([
  ".......KKKKKKK.......",
  "......KWWWWWWWK......",
  ".....KWWWWWWWWWK.....",
  "....KKWWWWWWWWWKK....",
  "...KWWWWWWWWWWWWWK...",
  "..KWWWWWWWWWWWWWWWK..",
  ".KKWWWWWWWWWWWWWWWKK.",
  "KWWWWWWWWWWWWWWWWWWWK",
  "KWWWWWWWWWWWWWWWWWWWK",
  "KWWWLLLLLLWWWLLLLWWWK",
  ".KLLLLLLLLLLLLLLLLLK.",
  "..KKLLLLLLKKKLLLLKK..",
  "....KKKKKK...KKKK....",
]);

// Two big puffs, heavier on the left.
export const cloudPair = defineSprite([
  "......KKKKKKK...KKKK.......",
  ".....KWWWWWWWK.KWWWWK......",
  "....KWWWWWWWWWKWWWWWWK.....",
  "....KWWWWWWWWWWWWWWWWWK....",
  "....KWWWWWWWWWWWWWWWWWK....",
  ".KKKKWWWWWWWWWWWWWWWWWKKKK.",
  "KWWWWWWWWWWWWWWWWWWWWWWWWWK",
  "KWWWWWWWWWWWWWWWWWWWWWWWWWK",
  "KWWWLLLLLLLLLWWWWWLLLLLWWWK",
  ".KLLLLLLLLLLLLLLLLLLLLLLLK.",
  "..KKLLLLLLLLLKKKKKLLLLLKK..",
  "....KKKKKKKKK.....KKKKK....",
]);

// Messy dark curls, flat brows, a small smile and a green striped polo.
export const avatar = defineSprite([
  "...KK.KKK.KKK...",
  "..KHhKHhhKHhhK..",
  ".KHHhHHHHhHHHhK.",
  "KHhhHHhhHHHhhHHK",
  "KHHHHhHHHhhHHHhK",
  "KHhHHHhHHHHhHHHK",
  "KHHhFHHFhHHFHhHK",
  "KHHFFFFFFFFFFHHK",
  ".KHFKKFFFFKKFHK.",
  ".KFFFFFFFFFFFFK.",
  ".KFFFKFFFFKFFFK.",
  ".KFFFKFFFFKFFFK.",
  ".KFNFFFFFFFFNFK.",
  "..KFFMFFFFMFFK..",
  "..KFFFMMMMFFFK..",
  "...KKFFFFFFKK...",
  "....KKTFFTKK....",
  "..KKQQqFFqQQKK..",
  ".KZZZZZZZZZZZZK.",
  "KQQQQQQQQQQQQQQK",
  "KZZZZZZZZZZZZZZK",
  "KFKQQQQQQQQQQKFK",
  ".KKQQQQQQQQQQKK.",
  "..KJJJJJJJJJJK..",
  "..KJJJIKKJJJIK..",
  "..KJJJIKKJJJIK..",
  "..KooooKKooooK..",
  "..KKKKK..KKKKK..",
]);

export const coin = defineSprite([
  "..KKKK..",
  ".KYYYYK.",
  "KYWYYOYK",
  "KYWYYOYK",
  "KYWYYOYK",
  "KYYYYOYK",
  ".KYOOOK.",
  "..KKKK..",
]);

// A twinkle, for the sky background.
export const spark = defineSprite([
  "...Y...",
  "...Y...",
  "..YWY..",
  "YYWWWYY",
  "..YWY..",
  "...Y...",
  "...Y...",
]);

// Hangs over the Konami dance. Its mirror tiles glint in turn.
export const discoBall = defineSprite([
  "....KKKK....",
  "..KKLWLLKK..",
  ".KLLWLLELLK.",
  ".KWLLELLWLK.",
  "KLLELLWLLELK",
  "KLWLLELLWLLK",
  "KELLWLLELLWK",
  "KLLELLWLLELK",
  ".KLWLLELLWK.",
  ".KLLELLWLLK.",
  "..KKLLELKK..",
  "....KKKK....",
]);

// Night sky visitors, for the background.
export const squid = defineSprite([
  "....GGG....",
  "..GGGGGGG..",
  ".GGWWGWWGG.",
  ".GGWKGWKGG.",
  "GGGGGGGGGGG",
  "GGG.GGG.GGG",
  ".G..G.G..G.",
  "G...G.G...G",
]);

export const rocket = defineSprite([
  "...R...",
  "..RWR..",
  "..WCW..",
  ".WWCWW.",
  ".WWWWW.",
  "RWWWWWR",
  "R.WWW.R",
  "...O...",
  "..OYO..",
  "...O...",
]);

// A newspaper with a red headline, for WikiWatch until it has a screenshot.
export const newspaper = defineSprite([
  "KKKKKKKKKKKKKK",
  "KWWWWWWWWWWWWK",
  "KWRRRRRRRRRRWK",
  "KWWWWWWWWWWWWK",
  "KWEEEEWEEEEEWK",
  "KWEEEEWWWWWWWK",
  "KWEEEEWEEEEEWK",
  "KWWWWWWWWWWWWK",
  "KWEEEEEEEEEEWK",
  "KWWWWWWWWWWWWK",
  "KKKKKKKKKKKKKK",
]);

// The tail of the avatar's speech bubble. Its top row sits over the bubble's
// border, opening it up.
export const bubbleTail = defineSprite([
  "KWWWWK",
  "KWWWK.",
  "KWWK..",
  "KWK...",
  "KK....",
]);

// Project console sprites.
export const shield = defineSprite([
  "KKKKKKKKK",
  "KEEEREEEK",
  "KEEEREEEK",
  "KRRRRRRRK",
  "KEEEREEEK",
  ".KEEREEK.",
  "..KEEEK..",
  "...KKK...",
]);

export const leaf = defineSprite([
  "......KK",
  "....KKgK",
  "..KKggGK",
  ".KggGGGK",
  ".KgGGGK.",
  "KgGGKK..",
  "KGKK....",
  "K.......",
]);

export const heart = defineSprite([
  ".KK.KK.",
  "KRRKRRK",
  "KRWRRRK",
  "KRRRRRK",
  ".KRRRK.",
  "..KRK..",
  "...K...",
]);

// Points right. Flip it with CSS to point left.
export const arrow = defineSprite([
  "...K...",
  "...KK..",
  "KKKKKK.",
  "KKKKKKK",
  "KKKKKK.",
  "...KK..",
  "...K...",
]);

// The sun crossing the day sky, and the same sun reddening as it sets.
export const sun = defineSprite([
  ".......YY.......",
  "..Y....YY....Y..",
  "...Y........Y...",
  ".....KKKKKK.....",
  "....KYYYYYYK....",
  "...KYWWYYYYOK...",
  "...KYWYYYYYOK...",
  "YY.KYYYYYYYOK.YY",
  "YY.KYYYYYYYOK.YY",
  "...KYYYYYYOOK...",
  "...KOYYYYOOOK...",
  "....KOOOOOOK....",
  ".....KKKKKK.....",
  "...Y........Y...",
  "..Y....YY....Y..",
  ".......YY.......",
]);

export const sunset = defineSprite([
  ".......OO.......",
  "..O....OO....O..",
  "...O........O...",
  ".....KKKKKK.....",
  "....KOOOOOOK....",
  "...KOYYOOOORK...",
  "...KOYOOOOORK...",
  "OO.KOOOOOOORK.OO",
  "OO.KOOOOOOORK.OO",
  "...KOOOOOORRK...",
  "...KROOOORRRK...",
  "....KRRRRRRK....",
  ".....KKKKKK.....",
  "...O........O...",
  "..O....OO....O..",
  ".......OO.......",
]);

// A full moon that rises as night falls.
export const moon = defineSprite([
  "....KKKK....",
  "..KKWWWWKK..",
  ".KWWWWWWWLK.",
  ".KWLLWWWWLK.",
  "KWWLLWWWWWLK",
  "KWWWWWWLLWLK",
  "KWWWWWWLLWLK",
  "KWLWWWWWWLLK",
  ".KWWWWWWLLK.",
  ".KLWWWWLLLK.",
  "..KKLLLLKK..",
  "....KKKK....",
]);

// Scenery for the sky: three birds flying home, and a hot air balloon.
export const birds = defineSprite([
  "KK.KK..........",
  "..K............",
  "........KK.KK..",
  "..........K....",
  "...KK.KK.......",
  ".....K.........",
]);

export const balloon = defineSprite([
  "..KKKKK..",
  ".KRRWRRK.",
  "KRRRWRRRK",
  "KRRRWRRRK",
  "KRRRWRRRK",
  ".KRRWRRK.",
  "..KRWRK..",
  "...KKK...",
  "...K.K...",
  "...K.K...",
  "..KDDDK..",
  "..KDDDK..",
  "...KKK...",
]);

// Every sprite, so tests can check them all.
export const sprites = {
  cloud,
  cloudPuffy,
  cloudLong,
  cloudTall,
  cloudPair,
  avatar,
  coin,
  arrow,
  bubbleTail,
  newspaper,
  heart,
  shield,
  leaf,
  spark,
  discoBall,
  squid,
  rocket,
  sun,
  sunset,
  moon,
  birds,
  balloon,
  ...items,
};

export type SpriteName = keyof typeof sprites;
export const spriteNames = Object.keys(sprites) as [
  SpriteName,
  ...SpriteName[],
];
