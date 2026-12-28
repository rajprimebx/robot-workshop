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
    step: { id, speak, find, place, newIds: added.map((item) => item.id) },
  }
}

/** The pieces that are new in this step. */
function added(before: Placement[], after: Placement[]): Placement[] {
  return after.filter((item) => !before.some((old) => old.id === item.id))
}

function finish(steps: Array<{ placement: Placement[]; step: Manual['steps'][number] }>) {
  return steps.map((entry) => entry.step)
}

const rocket1 = [piece('r-fin-l', 'mega-2x2', 'blue', 1, 2, 0), piece('r-fin-r', 'mega-2x2', 'blue', 5, 2, 0)]
const rocket2 = [...rocket1, piece('r-bridge', 'mega-2x4', 'red', 2, 2, 1, 90)]
const rocket3 = [...rocket2, piece('r-mid-l', 'mega-2x2', 'orange', 2, 2, 2), piece('r-mid-r', 'mega-2x2', 'orange', 4, 2, 2)]
const rocket4 = [...rocket3, piece('r-top', 'mega-2x2', 'yellow', 3, 2, 3)]
const rocket5 = [...rocket4, piece('r-nose', 'mega-slope', 'teal', 3, 2, 4)]

const giraffe1 = [piece('g-foot-l', 'mega-2x2', 'yellow', 1, 2, 0), piece('g-foot-r', 'mega-2x2', 'yellow', 5, 2, 0)]
const giraffe2 = [...giraffe1, piece('g-body', 'mega-2x4', 'yellow', 2, 2, 1, 90)]
const giraffe3 = [...giraffe2, piece('g-neck-1', 'mega-2x2', 'yellow', 3, 2, 2), piece('g-neck-2', 'mega-2x2', 'yellow', 3, 2, 3)]
const giraffe4 = [...giraffe3, piece('g-head', 'mega-2x4', 'yellow', 2, 2, 4, 90)]
const giraffe5 = [...giraffe4, piece('g-ear-l', 'mega-2x2', 'orange', 2, 2, 5), piece('g-ear-r', 'mega-2x2', 'orange', 4, 2, 5)]

const castle1 = [piece('c-base-a', 'mega-2x4', 'blue', 1, 2, 0), piece('c-base-b', 'mega-2x4', 'blue', 3, 2, 0)]
const castle2 = [...castle1, piece('c-wall-l', 'mega-2x2', 'blue', 1, 2, 1), piece('c-wall-r', 'mega-2x2', 'blue', 3, 2, 1)]
const castle3 = [...castle2, piece('c-door', 'mega-2x2', 'orange', 2, 4, 1)]
const castle4 = [...castle3, piece('c-tow-l', 'mega-2x2', 'yellow', 1, 2, 2), piece('c-tow-r', 'mega-2x2', 'yellow', 3, 2, 2)]
const castle5 = [...castle4, piece('c-roof', 'mega-slope', 'red', 2, 2, 3)]

const table: Placement[] = [piece('table', 'duplo-base-grey', 'lightGray', 0, 0, 0)]
const house2 = [...table, piece('h-window-a', 'duplo-window', 'yellow', 3, 5, 1)]
const house3 = [...house2, piece('h-window-b', 'duplo-window', 'yellow', 7, 5, 1)]
const house4 = [...house3, piece('h-roof-l', 'duplo-2x4', 'red', 3, 5, 4, 90), piece('h-roof-r', 'duplo-2x4', 'red', 7, 5, 4, 90)]
const house5 = [...house4, piece('h-top', 'duplo-2x4', 'orange', 5, 5, 5, 90)]
const house6 = [...house5, piece('h-flower-g', 'duplo-2x2', 'green', 2, 10, 1), piece('h-flower-b', 'duplo-2x2', 'blue', 10, 10, 1)]

const garden2 = [...table, piece('d-gear-b', 'duplo-gear', 'blue', 4, 4, 1)]
const garden3 = [...garden2, piece('d-gear-g', 'duplo-gear', 'green', 8, 4, 1)]
const garden4 = [...garden3, piece('d-gear-o', 'duplo-gear', 'orange', 4, 8, 1)]
const garden5 = [...garden4, piece('d-gear-r', 'duplo-gear', 'red', 8, 8, 1)]

const car1 = [piece('dc-body', 'duplo-car', 'red', 4, 2, 0)]
const car2 = [...car1, piece('dc-end-a', 'duplo-2x2', 'white', 4, 2, 1), piece('dc-end-b', 'duplo-2x2', 'white', 4, 6, 1)]
const car3 = [...car2, piece('dc-long', 'duplo-2x4', 'blue', 4, 3, 2)]
const car4 = [...car3, piece('dc-top', 'duplo-2x2', 'yellow', 4, 4, 3)]

const ice1 = [piece('i-base', 'baseplate-grey', 'lightGray', 0, 0, 0)]
const ice2 = [...ice1, piece('i-b1', 'brick-2x4-trans', 'transBlue', 10, 10, 1), piece('i-b2', 'brick-2x4-trans', 'transBlue', 12, 10, 1)]
const ice3 = [...ice2, piece('i-c1', 'brick-2x4-trans', 'transClear', 10, 10, 4, 90), piece('i-c2', 'brick-2x4-trans', 'transClear', 10, 12, 4, 90)]
const ice4 = [...ice3, piece('i-b3', 'brick-2x2-trans', 'transBlue', 10, 11, 7), piece('i-b4', 'brick-2x2-trans', 'transBlue', 12, 11, 7)]
const ice5 = [...ice4, piece('i-c3', 'brick-2x2-trans', 'transClear', 10, 11, 10), piece('i-c4', 'brick-2x2-trans', 'transClear', 12, 11, 10)]
const ice6 = [...ice5, piece('i-cap', 'brick-2x2', 'white', 11, 11, 13)]

// The long axle plate has four pins, so this car stands and rolls.
const rc1 = [piece('rc-axle', 'axle-2x6', 'black', 4, 4, 0, 90)]
const rc2 = [...rc1, piece('rc-w1', 'wheel', 'black', 5, 6, 0), piece('rc-w2', 'wheel', 'black', 8, 6, 0)]
const rc3 = [...rc2, piece('rc-w3', 'wheel', 'black', 5, 3, 0), piece('rc-w4', 'wheel', 'black', 8, 3, 0)]
const rc4 = [...rc3, piece('rc-red', 'brick-2x3', 'red', 4, 4, 1, 90), piece('rc-orange', 'brick-2x3', 'orange', 7, 4, 1, 90)]
const rc5 = [...rc4, piece('rc-cab', 'brick-2x2', 'yellow', 6, 4, 4)]
const rc6 = [...rc5, piece('rc-nose', 'slope-2x2', 'blue', 8, 4, 4, 90)]

const fl1 = [piece('f-base', 'baseplate-green', 'green', 0, 0, 0)]
const fl2 = [...fl1, piece('f-grass-a', 'plate-2x2', 'lime', 8, 9, 1), piece('f-grass-b', 'plate-2x2', 'lime', 13, 12, 1)]
const fl3 = [...fl2, piece('f-stem-a', 'brick-1x1', 'brown', 8, 9, 2), piece('f-stem-b', 'brick-1x1', 'brown', 13, 12, 2)]
const fl4 = [...fl3, piece('f-petal-a', 'plate-1x1', 'pink', 8, 9, 5), piece('f-petal-b', 'plate-1x1', 'pink', 13, 12, 5)]
const fl5 = [...fl4, piece('f-dot-a', 'plate-1x1', 'yellow', 8, 9, 6), piece('f-dot-b', 'plate-1x1', 'yellow', 13, 12, 6)]

// Long teal blocks underneath hold the pattern together.
const cat1 = [piece('p-leaf-a', 'mega-2x4', 'teal', 3, 2, 0, 90), piece('p-leaf-b', 'mega-2x4', 'teal', 7, 2, 0, 90)]
const cat2 = [...cat1, piece('p-leaf-c', 'mega-2x4', 'teal', 11, 2, 0, 90), piece('p-1', 'mega-2x2', 'orange', 2, 2, 1)]
const cat3 = [...cat2, piece('p-2', 'mega-2x2', 'yellow', 4, 2, 1), piece('p-3', 'mega-2x2', 'orange', 6, 2, 1)]
const cat4 = [...cat3, piece('p-4', 'mega-2x2', 'yellow', 8, 2, 1), piece('p-5', 'mega-2x2', 'orange', 10, 2, 1)]
const cat5 = [...cat4, piece('p-6', 'mega-2x2', 'yellow', 12, 2, 1)]

const cake1 = [piece('k-base', 'mega-2x4', 'yellow', 2, 2, 0), piece('k-base2', 'mega-2x4', 'yellow', 2, 6, 0)]
const cake2 = [...cake1, piece('k-mid', 'mega-2x4', 'orange', 2, 4, 1)]
const cake3 = [...cake2, piece('k-end-a', 'mega-2x2', 'orange', 2, 2, 1), piece('k-end-b', 'mega-2x2', 'orange', 2, 8, 1)]
const cake4 = [...cake3, piece('k-c1', 'mega-2x2', 'red', 2, 2, 2), piece('k-c2', 'mega-2x2', 'blue', 2, 4, 2)]
const cake5 = [...cake4, piece('k-c3', 'mega-2x2', 'lime', 2, 6, 2), piece('k-c4', 'mega-2x2', 'teal', 2, 8, 2)]

const brick1 = [...table, piece('b-wall-a', 'duplo-2x4', 'cyan', 4, 5, 1), piece('b-wall-b', 'duplo-2x4', 'cyan', 8, 5, 1)]
const brick2 = [...brick1, piece('b-wall-c', 'duplo-2x4', 'lightYellow', 4, 5, 2), piece('b-wall-d', 'duplo-2x4', 'lightYellow', 8, 5, 2)]
const brick3 = [...brick2, piece('b-roof-a', 'duplo-2x4', 'coral', 5, 5, 3, 90), piece('b-roof-b', 'duplo-2x4', 'coral', 5, 7, 3, 90)]
const brick4 = [...brick3, piece('b-top', 'duplo-2x4', 'coral', 6, 5, 4)]
const brick5 = [...brick4, piece('b-chimney', 'duplo-2x2', 'red', 6, 5, 5)]

export const MANUALS: Manual[] = [
  {
    id: 'rainbow-rocket',
    kit: 'mega',
    title: 'Rainbow Rocket',
    subtitle: 'A tall colorful rocket',
    coverPrompt: 'Friendly toddler picture of plastic building bricks rainbow rocket, no text, no logos',
    scenePrompt: 'Play table with giant colorful plastic building bricks stacked as a rocket, no text',
    celebrateSpeak: 'You built the Rainbow Rocket!',
    steps: finish([
      step('s1', 'Find 2 blue fins.', [{ partId: 'mega-2x2', color: 'blue', count: 2 }], [], added([], rocket1)),
      step('s2', 'Bridge them with a long red block.', [{ partId: 'mega-2x4', color: 'red', count: 1 }], rocket1, added(rocket1, rocket2)),
      step('s3', 'Stack 2 orange blocks.', [{ partId: 'mega-2x2', color: 'orange', count: 2 }], rocket2, added(rocket2, rocket3)),
      step('s4', 'Add 1 yellow block in the middle.', [{ partId: 'mega-2x2', color: 'yellow', count: 1 }], rocket3, added(rocket3, rocket4)),
      step('s5', 'Put the teal nose on top.', [{ partId: 'mega-slope', color: 'teal', count: 1 }], rocket4, added(rocket4, rocket5)),
    ]),
  },
  {
    id: 'tall-giraffe',
    kit: 'mega',
    title: 'Tall Giraffe',
    subtitle: 'A giraffe with a long neck',
    coverPrompt: 'Cute giraffe from yellow and orange plastic building bricks, no text, no logos',
    scenePrompt: 'Play table with a yellow brick giraffe, no text',
    celebrateSpeak: 'Your Tall Giraffe is ready!',
    steps: finish([
      step('s1', 'Find 2 yellow feet.', [{ partId: 'mega-2x2', color: 'yellow', count: 2 }], [], giraffe1),
      step('s2', 'Lay the long yellow body.', [{ partId: 'mega-2x4', color: 'yellow', count: 1 }], giraffe1, giraffe2.slice(2)),
      step('s3', 'Stack 2 yellow neck blocks.', [{ partId: 'mega-2x2', color: 'yellow', count: 2 }], giraffe2, giraffe3.slice(3)),
      step('s4', 'Put a long yellow head on top.', [{ partId: 'mega-2x4', color: 'yellow', count: 1 }], giraffe3, giraffe4.slice(5)),
      step('s5', 'Add 2 orange ears on the head.', [{ partId: 'mega-2x2', color: 'orange', count: 2 }], giraffe4, giraffe5.slice(6)),
    ]),
  },
  {
    id: 'cozy-castle',
    kit: 'mega',
    title: 'Cozy Castle',
    subtitle: 'A little castle with towers',
    coverPrompt: 'Castle made of blue, yellow, red, and orange plastic building bricks, no text, no logos',
    scenePrompt: 'Chunky brick castle on a play table, no text',
    celebrateSpeak: 'Your Cozy Castle is finished!',
    steps: finish([
      step('s1', 'Find 2 long blue blocks.', [{ partId: 'mega-2x4', color: 'blue', count: 2 }], [], added([], castle1)),
      step('s2', 'Put 2 blue walls on the back.', [{ partId: 'mega-2x2', color: 'blue', count: 2 }], castle1, added(castle1, castle2)),
      step('s3', 'Put the orange door in front.', [{ partId: 'mega-2x2', color: 'orange', count: 1 }], castle2, added(castle2, castle3)),
      step('s4', 'Stack 2 yellow towers.', [{ partId: 'mega-2x2', color: 'yellow', count: 2 }], castle3, added(castle3, castle4)),
      step('s5', 'Put the red roof in the middle.', [{ partId: 'mega-slope', color: 'red', count: 1 }], castle4, added(castle4, castle5)),
    ]),
  },
  {
    id: 'sunny-window-house',
    kit: 'duplo',
    title: 'Sunny Window House',
    subtitle: 'A house with two windows',
    coverPrompt: 'DUPLO house from plastic building bricks, yellow walls, orange roof, no text, no logos',
    scenePrompt: 'DUPLO play table with a sunny house, no text',
    celebrateSpeak: 'You built the Sunny Window House!',
    steps: finish([
      step('s1', 'Clear a spot on the grey table.', [{ partId: 'duplo-base-grey', color: 'lightGray', count: 1 }], [], added([], table)),
      step('s2', 'Stand 1 yellow window.', [{ partId: 'duplo-window', color: 'yellow', count: 1 }], table, added(table, house2)),
      step('s3', 'Stand 1 more window next to it.', [{ partId: 'duplo-window', color: 'yellow', count: 1 }], house2, added(house2, house3)),
      step('s4', 'Put 2 long red bricks on top.', [{ partId: 'duplo-2x4', color: 'red', count: 2 }], house3, added(house3, house4)),
      step('s5', 'Lock them with 1 long orange brick.', [{ partId: 'duplo-2x4', color: 'orange', count: 1 }], house4, added(house4, house5)),
      step('s6', 'Plant 1 green and 1 blue brick.', [{ partId: 'duplo-2x2', color: 'green', count: 1 }, { partId: 'duplo-2x2', color: 'blue', count: 1 }], house5, added(house5, house6)),
    ]),
  },
  {
    id: 'spinning-gear-garden',
    kit: 'duplo',
    title: 'Spinning Gear Garden',
    subtitle: 'Gears that spin together',
    coverPrompt: 'Four gears on a grey plate, no text, no logos',
    scenePrompt: 'Colorful DUPLO gears meshing on a grey plate, no text',
    celebrateSpeak: 'Your Gear Garden works!',
    steps: finish([
      step('s1', 'Clear a spot on the grey table.', [{ partId: 'duplo-base-grey', color: 'lightGray', count: 1 }], [], added([], table)),
      step('s2', 'Press the blue gear on.', [{ partId: 'duplo-gear', color: 'blue', count: 1 }], table, added(table, garden2)),
      step('s3', 'Add the green gear. Teeth touch!', [{ partId: 'duplo-gear', color: 'green', count: 1 }], garden2, added(garden2, garden3)),
      step('s4', 'Add the orange gear.', [{ partId: 'duplo-gear', color: 'orange', count: 1 }], garden3, added(garden3, garden4)),
      step('s5', 'Add the red gear. Now turn one!', [{ partId: 'duplo-gear', color: 'red', count: 1 }], garden4, added(garden4, garden5)),
    ]),
  },
  {
    id: 'zooming-car',
    kit: 'duplo',
    title: 'Zooming Car',
    subtitle: 'A car with yellow wheels',
    coverPrompt: 'DUPLO car from plastic building bricks with yellow wheels, no text, no logos',
    scenePrompt: 'DUPLO car on a play table, no text',
    celebrateSpeak: 'Your car is ready!',
    steps: finish([
      step('s1', 'Find the red car.', [{ partId: 'duplo-car', color: 'red', count: 1 }], [], added([], car1)),
      step('s2', 'Put 2 white bricks on the ends.', [{ partId: 'duplo-2x2', color: 'white', count: 2 }], car1, added(car1, car2)),
      step('s3', 'Lay 1 long blue brick across.', [{ partId: 'duplo-2x4', color: 'blue', count: 1 }], car2, added(car2, car3)),
      step('s4', 'Put 1 yellow brick on top.', [{ partId: 'duplo-2x2', color: 'yellow', count: 1 }], car3, added(car3, car4)),
    ]),
  },
  {
    id: 'ice-castle-tower',
    kit: 'little',
    title: 'Ice Castle Tower',
    subtitle: 'A sparkly ice tower',
    coverPrompt: 'Ice tower from translucent plastic building bricks, no text, no logos',
    scenePrompt: 'Translucent bricks stacked into an ice tower, no text',
    celebrateSpeak: 'Your Ice Castle Tower is done!',
    steps: finish([
      step('s1', 'Set the grey plate.', [{ partId: 'baseplate-grey', color: 'lightGray', count: 1 }], [], ice1),
      step('s2', 'Find 2 ice-blue long bricks.', [{ partId: 'brick-2x4-trans', color: 'transBlue', count: 2 }], ice1, ice2.slice(1)),
      step('s3', 'Turn 2 clear long bricks.', [{ partId: 'brick-2x4-trans', color: 'transClear', count: 2 }], ice2, ice3.slice(3)),
      step('s4', 'Stack 2 ice-blue squares.', [{ partId: 'brick-2x2-trans', color: 'transBlue', count: 2 }], ice3, ice4.slice(5)),
      step('s5', 'Stack 2 clear squares.', [{ partId: 'brick-2x2-trans', color: 'transClear', count: 2 }], ice4, ice5.slice(7)),
      step('s6', 'Put 1 white snow brick.', [{ partId: 'brick-2x2', color: 'white', count: 1 }], ice5, ice6.slice(9)),
    ]),
  },
  {
    id: 'little-rainbow-car',
    kit: 'little',
    title: 'Little Rainbow Car',
    subtitle: 'A tiny car that can roll',
    coverPrompt: 'Small car from plastic building bricks with four wheels, no text, no logos',
    scenePrompt: 'Tiny brick car on a table, no text',
    celebrateSpeak: 'Your Little Rainbow Car can roll!',
    steps: finish([
      step('s1', 'Find the long black wheel plate.', [{ partId: 'axle-2x6', color: 'black', count: 1 }], [], added([], rc1)),
      step('s2', 'Push 2 wheels on this side.', [{ partId: 'wheel', color: 'black', count: 2 }], rc1, added(rc1, rc2)),
      step('s3', 'Push 2 wheels on the other side.', [{ partId: 'wheel', color: 'black', count: 2 }], rc2, added(rc2, rc3)),
      step('s4', 'Press on 1 red and 1 orange.', [{ partId: 'brick-2x3', color: 'red', count: 1 }, { partId: 'brick-2x3', color: 'orange', count: 1 }], rc3, added(rc3, rc4)),
      step('s5', 'Put 1 yellow brick in the middle.', [{ partId: 'brick-2x2', color: 'yellow', count: 1 }], rc4, added(rc4, rc5)),
      step('s6', 'Put 1 blue slope in front.', [{ partId: 'slope-2x2', color: 'blue', count: 1 }], rc5, added(rc5, rc6)),
    ]),
  },
  {
    id: 'flower-garden',
    kit: 'little',
    title: 'Flower Garden',
    subtitle: 'Two flowers on a green plate',
    coverPrompt: 'Flower garden from plastic building bricks on a green plate, no text, no logos',
    scenePrompt: 'Green plate with two tiny brick flowers, no text',
    celebrateSpeak: 'Your garden is blooming!',
    steps: finish([
      step('s1', 'Set the green plate.', [{ partId: 'baseplate-green', color: 'green', count: 1 }], [], fl1),
      step('s2', 'Put 2 lime grass plates.', [{ partId: 'plate-2x2', color: 'lime', count: 2 }], fl1, fl2.slice(1)),
      step('s3', 'Stand 2 brown stems.', [{ partId: 'brick-1x1', color: 'brown', count: 2 }], fl2, fl3.slice(3)),
      step('s4', 'Add 2 pink flower plates.', [{ partId: 'plate-1x1', color: 'pink', count: 2 }], fl3, fl4.slice(5)),
      step('s5', 'Add 2 yellow centers.', [{ partId: 'plate-1x1', color: 'yellow', count: 2 }], fl4, fl5.slice(7)),
    ]),
  },
  {
    id: 'pattern-caterpillar',
    kit: 'mega',
    title: 'Pattern Caterpillar',
    subtitle: 'Orange, yellow, orange, yellow',
    coverPrompt: 'Caterpillar from orange and yellow plastic building bricks, no text, no logos',
    scenePrompt: 'Brick caterpillar in an orange yellow pattern, no text',
    celebrateSpeak: 'Your Pattern Caterpillar is done!',
    steps: finish([
      step('s1', 'Find 2 long teal blocks.', [{ partId: 'mega-2x4', color: 'teal', count: 2 }], [], added([], cat1)),
      step('s2', 'Add 1 more teal. Then 1 orange.', [{ partId: 'mega-2x4', color: 'teal', count: 1 }, { partId: 'mega-2x2', color: 'orange', count: 1 }], cat1, added(cat1, cat2)),
      step('s3', 'Yellow, then orange.', [{ partId: 'mega-2x2', color: 'yellow', count: 1 }, { partId: 'mega-2x2', color: 'orange', count: 1 }], cat2, added(cat2, cat3)),
      step('s4', 'Yellow, orange again.', [{ partId: 'mega-2x2', color: 'yellow', count: 1 }, { partId: 'mega-2x2', color: 'orange', count: 1 }], cat3, added(cat3, cat4)),
      step('s5', 'What comes next? Yellow!', [{ partId: 'mega-2x2', color: 'yellow', count: 1 }], cat4, added(cat4, cat5)),
    ]),
  },
  {
    id: 'blue-brick-house',
    kit: 'duplo',
    title: 'Blue Brick House',
    subtitle: 'A little house to drive through',
    coverPrompt: 'Exact picture of the finished build, plain background, no extra pieces, no text, no logos',
    scenePrompt: 'The finished house on a grey table, exactly as built, no text',
    celebrateSpeak: 'Your Blue Brick House is ready!',
    steps: finish([
      step('s1', 'Find 2 long light blue bricks.', [{ partId: 'duplo-2x4', color: 'cyan', count: 2 }], table, added(table, brick1)),
      step('s2', 'Stack 2 light yellow on them.', [{ partId: 'duplo-2x4', color: 'lightYellow', count: 2 }], brick1, added(brick1, brick2)),
      step('s3', 'Lay 2 roof bricks across.', [{ partId: 'duplo-2x4', color: 'coral', count: 2 }], brick2, added(brick2, brick3)),
      step('s4', 'Lock the roof with 1 more.', [{ partId: 'duplo-2x4', color: 'coral', count: 1 }], brick3, added(brick3, brick4)),
      step('s5', 'Add 1 red chimney.', [{ partId: 'duplo-2x2', color: 'red', count: 1 }], brick4, added(brick4, brick5)),
    ]),
  },
  {
    id: 'birthday-cake',
    kit: 'mega',
    title: 'Birthday Cake',
    subtitle: 'A cake with 4 candles',
    coverPrompt: 'Birthday cake from plastic building bricks with four candles, no text, no logos',
    scenePrompt: 'Brick birthday cake with four candles, no text',
    celebrateSpeak: 'Happy birthday cake!',
    steps: finish([
      step('s1', 'Make the yellow cake floor.', [{ partId: 'mega-2x4', color: 'yellow', count: 2 }], [], added([], cake1)),
      step('s2', 'Lay 1 long orange in the middle.', [{ partId: 'mega-2x4', color: 'orange', count: 1 }], cake1, added(cake1, cake2)),
      step('s3', 'Fill both ends with orange.', [{ partId: 'mega-2x2', color: 'orange', count: 2 }], cake2, added(cake2, cake3)),
      step('s4', 'Put 2 candles on the cake.', [{ partId: 'mega-2x2', color: 'red', count: 1 }, { partId: 'mega-2x2', color: 'blue', count: 1 }], cake3, added(cake3, cake4)),
      step('s5', 'Put 2 more candles. Four!', [{ partId: 'mega-2x2', color: 'lime', count: 1 }, { partId: 'mega-2x2', color: 'teal', count: 1 }], cake4, added(cake4, cake5)),
    ]),
  },
]

export const MANUAL_BY_ID: Record<string, Manual> = Object.fromEntries(MANUALS.map((manual) => [manual.id, manual]))

export const HOME_SPEAK = 'Hi Priya! Tap a picture to build.'
export const STICKER_SPEAK = 'These are your stars!'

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
