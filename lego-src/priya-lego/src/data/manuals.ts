import type { ColorId, Manual, Placement } from './types'

function piece(
  id: string,
  partId: string,
  color: ColorId,
  x: number,
  y: number,
  z: number,
  rot?: 0 | 90,
): Placement {
  return rot ? { id, partId, color, x, y, z, rot } : { id, partId, color, x, y, z }
}

function step(
  id: string,
  speak: string,
  find: Manual['steps'][number]['find'],
  previous: Placement[],
  added: Placement[],
): { placement: Placement[]; step: Manual['steps'][number] } {
  const place = [...previous, ...added]
  return {
    placement: place,
    step: {
      id,
      speak,
      find,
      place,
      newIds: added.map((item) => item.id),
    },
  }
}

function finish(steps: Array<{ placement: Placement[]; step: Manual['steps'][number] }>) {
  return steps.map((entry) => entry.step)
}

const rocket1 = [
  piece('r-base-l', 'mega-2x2', 'red', 2, 2, 0),
  piece('r-base-r', 'mega-2x2', 'red', 4, 2, 0),
]
const rocket2 = [...rocket1, piece('r-mid-l', 'mega-2x2', 'orange', 2, 2, 1), piece('r-mid-r', 'mega-2x2', 'orange', 4, 2, 1)]
const rocket3 = [...rocket2, piece('r-top-l', 'mega-2x2', 'yellow', 2, 2, 2), piece('r-top-r', 'mega-2x2', 'yellow', 4, 2, 2)]
const rocket4 = [...rocket3, piece('r-nose', 'mega-slope', 'teal', 3, 2, 3)]
const rocket5 = [
  ...rocket4,
  piece('r-fin-l', 'mega-2x2', 'blue', 0, 2, 0),
  piece('r-fin-r', 'mega-2x2', 'blue', 6, 2, 0),
]

const giraffe1 = [piece('g-foot-l', 'mega-2x2', 'yellow', 1, 2, 0), piece('g-foot-r', 'mega-2x2', 'yellow', 5, 2, 0)]
const giraffe2 = [...giraffe1, piece('g-body', 'mega-2x4', 'yellow', 2, 2, 1, 90)]
const giraffe3 = [
  ...giraffe2,
  piece('g-neck-1', 'mega-2x2', 'yellow', 3, 2, 2),
  piece('g-neck-2', 'mega-2x2', 'yellow', 3, 2, 3),
]
const giraffe4 = [...giraffe3, piece('g-head', 'mega-2x2', 'yellow', 3, 2, 4)]
const giraffe5 = [
  ...giraffe4,
  piece('g-ear-l', 'mega-2x2', 'orange', 1, 2, 4),
  piece('g-ear-r', 'mega-2x2', 'orange', 5, 2, 4),
]

const castle1 = [piece('c-base-a', 'mega-2x4', 'blue', 1, 2, 0), piece('c-base-b', 'mega-2x4', 'blue', 3, 2, 0)]
const castle2 = [...castle1, piece('c-wall-l', 'mega-2x2', 'blue', 1, 3, 1), piece('c-wall-r', 'mega-2x2', 'blue', 4, 3, 1)]
const castle3 = [...castle2, piece('c-tow-l', 'mega-2x2', 'yellow', 1, 3, 2), piece('c-tow-r', 'mega-2x2', 'yellow', 4, 3, 2)]
const castle4 = [...castle3, piece('c-roof', 'mega-slope', 'red', 2.5, 3, 1)]
const castle5 = [...castle4, piece('c-door', 'mega-2x2', 'orange', 2.5, 2, 1)]

const house1 = [piece('h-base', 'duplo-base-grey', 'lightGray', 0, 0, 0)]
const house2 = [...house1, piece('h-window', 'duplo-window', 'yellow', 4, 6, 1)]
const house3 = [...house2, piece('h-door', 'duplo-door', 'yellow', 8, 6, 1)]
const house4 = [
  ...house3,
  piece('h-roof-l', 'duplo-slope', 'orange', 4, 4, 3),
  piece('h-roof-r', 'duplo-slope', 'orange', 8, 4, 3),
]
const house5 = [
  ...house4,
  piece('h-flower-g', 'duplo-2x2', 'green', 3, 10, 1),
  piece('h-flower-p', 'duplo-2x2', 'pink', 11, 10, 1),
]

const garden1 = [piece('d-base', 'duplo-base-green', 'green', 0, 0, 0)]
const garden2 = [...garden1, piece('d-gear-b', 'duplo-gear', 'blue', 1.5, 3.5, 1)]
const garden3 = [...garden2, piece('d-gear-g', 'duplo-gear', 'green', 5, 3.5, 1)]
const garden4 = [...garden3, piece('d-gear-o', 'duplo-gear', 'orange', 3.2, 7, 1)]
const garden5 = [
  ...garden4,
  piece('d-gear-r', 'duplo-gear', 'red', 6.8, 7, 1),
  piece('d-sun', 'duplo-2x2', 'yellow', 1.5, 1.2, 1),
]

const car1 = [piece('dc-body', 'duplo-car', 'blue', 4, 3, 0)]
const car2 = [...car1, piece('dc-red-l', 'duplo-2x2', 'red', 5, 4, 1), piece('dc-red-r', 'duplo-2x2', 'red', 5, 6, 1)]
const car3 = [...car2, piece('dc-blue-l', 'duplo-2x2', 'blue', 5, 4, 2), piece('dc-blue-r', 'duplo-2x2', 'blue', 5, 6, 2)]
const car4 = [...car3, piece('dc-top', 'duplo-2x2', 'yellow', 5, 5, 3)]

const ice1 = [piece('i-base', 'baseplate-grey', 'lightGray', 0, 0, 0)]
const ice2 = [
  ...ice1,
  piece('i-b1', 'brick-2x4-trans', 'transBlue', 10, 10, 1),
  piece('i-b2', 'brick-2x4-trans', 'transBlue', 12, 10, 1),
]
const ice3 = [
  ...ice2,
  piece('i-c1', 'brick-2x4-trans', 'transClear', 10, 10, 4),
  piece('i-c2', 'brick-2x4-trans', 'transClear', 12, 10, 4),
]
const ice4 = [
  ...ice3,
  piece('i-b3', 'brick-2x2-trans', 'transBlue', 10, 11, 7),
  piece('i-b4', 'brick-2x2-trans', 'transBlue', 12, 11, 7),
]
const ice5 = [
  ...ice4,
  piece('i-c3', 'brick-2x2-trans', 'transClear', 10, 11, 10),
  piece('i-c4', 'brick-2x2-trans', 'transClear', 12, 11, 10),
]
const ice6 = [...ice5, piece('i-cap', 'brick-2x2', 'white', 11, 11, 13)]

const rc1 = [piece('rc-axle', 'axle-2x4', 'black', 4, 4, 0)]
const rc2 = [...rc1, piece('rc-w1', 'wheel', 'black', 3.15, 4.35, 0), piece('rc-w2', 'wheel', 'black', 5.85, 4.35, 0)]
const rc3 = [...rc2, piece('rc-w3', 'wheel', 'black', 3.15, 6.7, 0), piece('rc-w4', 'wheel', 'black', 5.85, 6.7, 0)]
const rc4 = [...rc3, piece('rc-body', 'brick-2x3', 'red', 4, 4, 1)]
const rc5 = [...rc4, piece('rc-cab', 'brick-2x2', 'yellow', 4, 5, 4)]
const rc6 = [...rc5, piece('rc-nose', 'slope-1x2', 'blue', 4.5, 4, 4)]

const fl1 = [piece('f-base', 'baseplate-green', 'green', 0, 0, 0)]
const fl2 = [
  ...fl1,
  piece('f-grass-a', 'plate-2x2', 'lime', 8, 9, 1),
  piece('f-grass-b', 'plate-2x2', 'lime', 13, 12, 1),
]
const fl3 = [
  ...fl2,
  piece('f-stem-a', 'brick-1x1', 'brown', 8.5, 9.5, 2),
  piece('f-stem-b', 'brick-1x1', 'brown', 13.5, 12.5, 2),
]
const fl4 = [
  ...fl3,
  piece('f-petal-a', 'round-1x1', 'pink', 8.5, 9.5, 5),
  piece('f-petal-b', 'round-1x1', 'pink', 13.5, 12.5, 5),
]
const fl5 = [
  ...fl4,
  piece('f-dot-a', 'round-1x1', 'yellow', 8.5, 9.5, 6),
  piece('f-dot-b', 'round-1x1', 'yellow', 13.5, 12.5, 6),
]

export const MANUALS: Manual[] = [
  {
    id: 'rainbow-rocket',
    kit: 'mega',
    title: 'Rainbow Rocket',
    subtitle: 'A tall colorful rocket',
    coverPrompt:
      'Friendly toddler picture-book cover of a chunky Mega Bloks rainbow rocket, red base, orange middle, yellow top, teal nose, blue side fins, soft studio light, no text, no logos',
    scenePrompt:
      'Warm playroom table with giant colorful toddler blocks stacked as a rainbow rocket, cheerful, no text',
    celebrateSpeak: 'You did it, Priya! You built the Rainbow Rocket! Give yourself a big star!',
    steps: finish([
      step('s1', 'Let us find 2 red blocks! Count 1, 2. R is for Red! Put them side by side.', [{ partId: 'mega-2x2', color: 'red', count: 2 }], [], rocket1),
      step('s2', 'Now find 2 orange blocks! Count 1, 2. Stack them on the red blocks.', [{ partId: 'mega-2x2', color: 'orange', count: 2 }], rocket1, rocket2.slice(2)),
      step('s3', 'Find 2 yellow blocks! Count 1, 2. Y is for Yellow! Stack them on top.', [{ partId: 'mega-2x2', color: 'yellow', count: 2 }], rocket2, rocket3.slice(4)),
      step('s4', 'Find 1 teal slope block. Put it on top like a rocket nose.', [{ partId: 'mega-slope', color: 'teal', count: 1 }], rocket3, rocket4.slice(6)),
      step('s5', 'Last, find 2 blue blocks! Count 1, 2. B is for Blue! Put them on the sides for fins.', [{ partId: 'mega-2x2', color: 'blue', count: 2 }], rocket4, rocket5.slice(7)),
    ]),
  },
  {
    id: 'tall-giraffe',
    kit: 'mega',
    title: 'Tall Giraffe',
    subtitle: 'A giraffe with a long neck',
    coverPrompt:
      'Cute toddler illustration of a tall giraffe built from chunky yellow and orange Mega Bloks, cream background, no text, no logos',
    scenePrompt:
      'Play table with a tall yellow block giraffe and orange ears, sunny and friendly, no text',
    celebrateSpeak: 'Hooray, Priya! Your Tall Giraffe is ready! You earned a star!',
    steps: finish([
      step('s1', 'Find 2 yellow blocks! Count 1, 2. These are the giraffe feet.', [{ partId: 'mega-2x2', color: 'yellow', count: 2 }], [], giraffe1),
      step('s2', 'Find 1 long yellow block. Lay it across the feet for the body.', [{ partId: 'mega-2x4', color: 'yellow', count: 1 }], giraffe1, giraffe2.slice(2)),
      step('s3', 'Find 2 yellow blocks! Count 1, 2. Stack them up for a long neck.', [{ partId: 'mega-2x2', color: 'yellow', count: 2 }], giraffe2, giraffe3.slice(3)),
      step('s4', 'Find 1 yellow block. Put it on the neck for the head.', [{ partId: 'mega-2x2', color: 'yellow', count: 1 }], giraffe3, giraffe4.slice(5)),
      step('s5', 'Find 2 orange blocks! Count 1, 2. O is for Orange! Put them by the head for ears.', [{ partId: 'mega-2x2', color: 'orange', count: 2 }], giraffe4, giraffe5.slice(6)),
    ]),
  },
  {
    id: 'cozy-castle',
    kit: 'mega',
    title: 'Cozy Castle',
    subtitle: 'A little castle with towers',
    coverPrompt:
      'Friendly picture-book castle made of big blue, yellow, red, and orange toddler blocks, cozy and simple, no text, no logos',
    scenePrompt:
      'Chunky block castle on a play table, blue walls, yellow towers, red roof, orange door, no text',
    celebrateSpeak: 'Wonderful, Priya! Your Cozy Castle is finished! Here is your star!',
    steps: finish([
      step('s1', 'Find 2 long blue blocks! Count 1, 2. B is for Blue! Make the castle floor.', [{ partId: 'mega-2x4', color: 'blue', count: 2 }], [], castle1),
      step('s2', 'Find 2 blue blocks! Count 1, 2. Put them on the ends for walls.', [{ partId: 'mega-2x2', color: 'blue', count: 2 }], castle1, castle2.slice(2)),
      step('s3', 'Find 2 yellow blocks! Count 1, 2. Stack them for two towers.', [{ partId: 'mega-2x2', color: 'yellow', count: 2 }], castle2, castle3.slice(4)),
      step('s4', 'Find 1 red slope block. Put it in the middle for the roof.', [{ partId: 'mega-slope', color: 'red', count: 1 }], castle3, castle4.slice(6)),
      step('s5', 'Find 1 orange block. Put it in front for the castle door.', [{ partId: 'mega-2x2', color: 'orange', count: 1 }], castle4, castle5.slice(7)),
    ]),
  },
  {
    id: 'sunny-window-house',
    kit: 'duplo',
    title: 'Sunny Window House',
    subtitle: 'A house with a window and door',
    coverPrompt:
      'Cheerful DUPLO house on a grey baseplate, yellow window wall, yellow door wall, orange roof, green and pink garden bricks, no text, no logos',
    scenePrompt:
      'DUPLO play table with a sunny yellow house, window, door, and orange roof, no text',
    celebrateSpeak: 'You built the Sunny Window House, Priya! What a happy home! Star for you!',
    steps: finish([
      step('s1', 'Find the big grey plate. Set it on the table.', [{ partId: 'duplo-base-grey', color: 'lightGray', count: 1 }], [], house1),
      step('s2', 'Find the yellow window wall. Stand it on the plate.', [{ partId: 'duplo-window', color: 'yellow', count: 1 }], house1, house2.slice(1)),
      step('s3', 'Find the yellow door wall. Stand it next to the window.', [{ partId: 'duplo-door', color: 'yellow', count: 1 }], house2, house3.slice(2)),
      step('s4', 'Find 2 orange roof pieces! Count 1, 2. Put them on top.', [{ partId: 'duplo-slope', color: 'orange', count: 2 }], house3, house4.slice(3)),
      step('s5', 'Find 1 green brick and 1 pink brick. Plant them by the house like flowers.', [
        { partId: 'duplo-2x2', color: 'green', count: 1 },
        { partId: 'duplo-2x2', color: 'pink', count: 1 },
      ], house4, house5.slice(5)),
    ]),
  },
  {
    id: 'spinning-gear-garden',
    kit: 'duplo',
    title: 'Spinning Gear Garden',
    subtitle: 'Gears that spin together',
    coverPrompt:
      'DUPLO green plate with four interlocking spinning gears in blue, green, orange, and red, plus a yellow sun brick, joyful, no text, no logos',
    scenePrompt:
      'Close view of colorful DUPLO gears meshing on a green plate, playful motion, no text',
    celebrateSpeak: 'Spin, spin, spin! Your Gear Garden works, Priya! You got a star!',
    steps: finish([
      step('s1', 'Find the green plate. Set it down.', [{ partId: 'duplo-base-green', color: 'green', count: 1 }], [], garden1),
      step('s2', 'Find the blue gear. Press it onto the plate. G is for Gear!', [{ partId: 'duplo-gear', color: 'blue', count: 1 }], garden1, garden2.slice(1)),
      step('s3', 'Find the green gear. Put it next to the blue gear so they can spin.', [{ partId: 'duplo-gear', color: 'green', count: 1 }], garden2, garden3.slice(2)),
      step('s4', 'Find the orange gear. Nestle it beside the others.', [{ partId: 'duplo-gear', color: 'orange', count: 1 }], garden3, garden4.slice(3)),
      step('s5', 'Find the red gear and 1 yellow brick. Count 1, 2 pieces. Add the last gear and a sunny brick.', [
        { partId: 'duplo-gear', color: 'red', count: 1 },
        { partId: 'duplo-2x2', color: 'yellow', count: 1 },
      ], garden4, garden5.slice(4)),
    ]),
  },
  {
    id: 'zooming-car',
    kit: 'duplo',
    title: 'Zooming Car',
    subtitle: 'A car with yellow wheels',
    coverPrompt:
      'Chunky DUPLO car with yellow wheels, red and blue bricks, yellow top brick, bright and simple, no text, no logos',
    scenePrompt:
      'DUPLO car rolling on a play table, yellow wheels, colorful brick cabin, no text',
    celebrateSpeak: 'Zoom zoom! Your car is ready, Priya! Here comes a star!',
    steps: finish([
      step('s1', 'Find the car with yellow wheels. Set it on the table.', [{ partId: 'duplo-car', color: 'blue', count: 1 }], [], car1),
      step('s2', 'Find 2 red bricks! Count 1, 2. R is for Red! Put them on the car.', [{ partId: 'duplo-2x2', color: 'red', count: 2 }], car1, car2.slice(1)),
      step('s3', 'Find 2 blue bricks! Count 1, 2. Stack them on the red bricks.', [{ partId: 'duplo-2x2', color: 'blue', count: 2 }], car2, car3.slice(3)),
      step('s4', 'Find 1 yellow brick. Put it on top like a sunny roof.', [{ partId: 'duplo-2x2', color: 'yellow', count: 1 }], car3, car4.slice(5)),
    ]),
  },
  {
    id: 'ice-castle-tower',
    kit: 'little',
    title: 'Ice Castle Tower',
    subtitle: 'A sparkly ice tower',
    coverPrompt:
      'Small brick ice castle tower on a grey 24 by 24 baseplate, translucent blue and clear bricks, white snow cap, sparkly winter light, no text, no logos',
    scenePrompt:
      'Little translucent blue and clear bricks stacked into an ice tower on a grey baseplate, no text',
    celebrateSpeak: 'Sparkle sparkle! Your Ice Castle Tower is done, Priya! A shiny star for you!',
    steps: finish([
      step('s1', 'Find the grey plate. Set the big plate on the table.', [{ partId: 'baseplate-grey', color: 'lightGray', count: 1 }], [], ice1),
      step('s2', 'Find 2 ice-blue long bricks! Count 1, 2. B is for Blue! Make the tower floor.', [{ partId: 'brick-2x4-trans', color: 'transBlue', count: 2 }], ice1, ice2.slice(1)),
      step('s3', 'Find 2 clear long bricks! Count 1, 2. C is for Clear! Stack them on top.', [{ partId: 'brick-2x4-trans', color: 'transClear', count: 2 }], ice2, ice3.slice(3)),
      step('s4', 'Find 2 ice-blue square bricks! Count 1, 2. Build the tower higher.', [{ partId: 'brick-2x2-trans', color: 'transBlue', count: 2 }], ice3, ice4.slice(5)),
      step('s5', 'Find 2 clear square bricks! Count 1, 2. Stack them up high.', [{ partId: 'brick-2x2-trans', color: 'transClear', count: 2 }], ice4, ice5.slice(7)),
      step('s6', 'Find 1 white brick. Put it on top like snow.', [{ partId: 'brick-2x2', color: 'white', count: 1 }], ice5, ice6.slice(9)),
    ]),
  },
  {
    id: 'little-rainbow-car',
    kit: 'little',
    title: 'Little Rainbow Car',
    subtitle: 'A tiny car that can roll',
    coverPrompt:
      'Small brick rainbow car with black axle plate and four wheels, red body, yellow cabin, blue slope nose, no text, no logos',
    scenePrompt:
      'Tiny brick car on a table, black wheels, red yellow and blue bricks, ready to roll, no text',
    celebrateSpeak: 'Beep beep! Your Little Rainbow Car can roll, Priya! Star time!',
    steps: finish([
      step('s1', 'Find 1 black car plate with side sticks.', [{ partId: 'axle-2x4', color: 'black', count: 1 }], [], rc1),
      step('s2', 'Find 2 black wheels! Count 1, 2. Push them on the front sticks.', [{ partId: 'wheel', color: 'black', count: 2 }], rc1, rc2.slice(1)),
      step('s3', 'Find 2 more black wheels! Count 1, 2. Push them on the back sticks.', [{ partId: 'wheel', color: 'black', count: 2 }], rc2, rc3.slice(3)),
      step('s4', 'Find 1 red long brick. Press it on the car plate.', [{ partId: 'brick-2x3', color: 'red', count: 1 }], rc3, rc4.slice(5)),
      step('s5', 'Find 1 yellow square brick. Put it on the back for the cabin.', [{ partId: 'brick-2x2', color: 'yellow', count: 1 }], rc4, rc5.slice(6)),
      step('s6', 'Find 1 blue slope. Put it on the front like a windshield. B is for Blue!', [{ partId: 'slope-1x2', color: 'blue', count: 1 }], rc5, rc6.slice(7)),
    ]),
  },
  {
    id: 'flower-garden',
    kit: 'little',
    title: 'Flower Garden',
    subtitle: 'Two flowers on a green plate',
    coverPrompt:
      'Little brick flower garden on a green 24 by 24 baseplate, lime grass plates, brown stems, pink and yellow flower tops, sunny, no text, no logos',
    scenePrompt:
      'Green baseplate with two tiny brick flowers, pink petals and yellow centers, no text',
    celebrateSpeak: 'Pretty flowers! Your garden is blooming, Priya! You earned a star!',
    steps: finish([
      step('s1', 'Find the green plate. Set it on the table. G is for Green!', [{ partId: 'baseplate-green', color: 'green', count: 1 }], [], fl1),
      step('s2', 'Find 2 lime square plates! Count 1, 2. Put them down for grass.', [{ partId: 'plate-2x2', color: 'lime', count: 2 }], fl1, fl2.slice(1)),
      step('s3', 'Find 2 brown tiny bricks! Count 1, 2. Stand them up for stems.', [{ partId: 'brick-1x1', color: 'brown', count: 2 }], fl2, fl3.slice(3)),
      step('s4', 'Find 2 pink round plates! Count 1, 2. P is for Pink! Put them on the stems.', [{ partId: 'round-1x1', color: 'pink', count: 2 }], fl3, fl4.slice(5)),
      step('s5', 'Find 2 yellow round plates! Count 1, 2. Put them on top like flower centers.', [{ partId: 'round-1x1', color: 'yellow', count: 2 }], fl4, fl5.slice(7)),
    ]),
  },
]

export const MANUAL_BY_ID: Record<string, Manual> = Object.fromEntries(
  MANUALS.map((manual) => [manual.id, manual]),
)

export const HOME_SPEAK =
  'Hi Priya! Tap a picture to build. You can pick big blocks, DUPLO and gears, or little bricks!'

export const STICKER_SPEAK = 'These are your stars! Tap a picture to build it again.'

export function manualsForKit(kit: Manual['kit']): Manual[] {
  return MANUALS.filter((manual) => manual.kit === kit)
}

export function voiceLines(): Array<{ id: string; path: string; text: string }> {
  const lines = [
    { id: 'home', path: 'home.mp3', text: HOME_SPEAK },
    { id: 'stickers', path: 'stickers.mp3', text: STICKER_SPEAK },
  ]
  for (const manual of MANUALS) {
    manual.steps.forEach((manualStep, index) => {
      lines.push({
        id: `${manual.id}-step-${index + 1}`,
        path: `${manual.id}/step-${index + 1}.mp3`,
        text: manualStep.speak,
      })
    })
    lines.push({
      id: `${manual.id}-celebrate`,
      path: `${manual.id}/celebrate.mp3`,
      text: manual.celebrateSpeak,
    })
  }
  return lines
}
