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

function finish(steps: Array<{ placement: Placement[]; step: Manual['steps'][number] }>) {
  return steps.map((entry) => entry.step)
}

const rocket1 = [piece('r-base-l', 'mega-2x2', 'red', 2, 2, 0), piece('r-base-r', 'mega-2x2', 'red', 4, 2, 0)]
const rocket2 = [...rocket1, piece('r-bridge', 'mega-2x4', 'red', 2, 2, 1, 90)]
const rocket3 = [...rocket2, piece('r-mid-l', 'mega-2x2', 'orange', 2, 2, 2), piece('r-mid-r', 'mega-2x2', 'orange', 4, 2, 2)]
const rocket4 = [...rocket3, piece('r-top', 'mega-2x2', 'yellow', 3, 2, 3), piece('r-nose', 'mega-slope', 'teal', 3, 2, 4)]
const rocket5 = [...rocket4, piece('r-fin-l', 'mega-2x2', 'blue', 0, 2, 0), piece('r-fin-r', 'mega-2x2', 'blue', 6, 2, 0)]

const giraffe1 = [piece('g-foot-l', 'mega-2x2', 'yellow', 1, 2, 0), piece('g-foot-r', 'mega-2x2', 'yellow', 5, 2, 0)]
const giraffe2 = [...giraffe1, piece('g-body', 'mega-2x4', 'yellow', 2, 2, 1, 90)]
const giraffe3 = [...giraffe2, piece('g-neck-1', 'mega-2x2', 'yellow', 3, 2, 2), piece('g-neck-2', 'mega-2x2', 'yellow', 3, 2, 3)]
const giraffe4 = [...giraffe3, piece('g-head', 'mega-2x4', 'yellow', 2, 2, 4, 90)]
const giraffe5 = [...giraffe4, piece('g-ear-l', 'mega-2x2', 'orange', 2, 2, 5), piece('g-ear-r', 'mega-2x2', 'orange', 4, 2, 5)]

const castle1 = [piece('c-base-a', 'mega-2x4', 'blue', 1, 2, 0), piece('c-base-b', 'mega-2x4', 'blue', 3, 2, 0)]
const castle2 = [...castle1, piece('c-wall-l', 'mega-2x2', 'blue', 1, 2, 1), piece('c-wall-r', 'mega-2x2', 'blue', 3, 2, 1)]
const castle3 = [...castle2, piece('c-tow-l', 'mega-2x2', 'yellow', 1, 2, 2), piece('c-tow-r', 'mega-2x2', 'yellow', 3, 2, 2)]
const castle4 = [...castle3, piece('c-roof', 'mega-slope', 'red', 2, 2, 3)]
const castle5 = [...castle4, piece('c-door', 'mega-2x2', 'orange', 2, 0, 0)]

const house1 = [piece('h-base', 'duplo-base-grey', 'lightGray', 0, 0, 0)]
const house2 = [...house1, piece('h-window', 'duplo-window', 'yellow', 2, 4, 1)]
const house3 = [...house2, piece('h-door', 'duplo-door', 'yellow', 6, 4, 1)]
const house4 = [...house3, piece('h-roof-l', 'duplo-slope', 'orange', 2, 4, 3), piece('h-roof-r', 'duplo-slope', 'orange', 6, 4, 3)]
const house5 = [...house4, piece('h-flower-g', 'duplo-2x2', 'green', 1, 10, 1), piece('h-flower-p', 'duplo-2x2', 'pink', 11, 10, 1)]

const garden1 = [piece('d-base', 'duplo-base-green', 'green', 0, 0, 0)]
const garden2 = [...garden1, piece('d-gear-b', 'duplo-gear', 'blue', 2, 2, 1)]
const garden3 = [...garden2, piece('d-gear-g', 'duplo-gear', 'green', 6, 2, 1)]
const garden4 = [...garden3, piece('d-gear-o', 'duplo-gear', 'orange', 2, 6, 1)]
const garden5 = [...garden4, piece('d-gear-r', 'duplo-gear', 'red', 6, 6, 1), piece('d-sun', 'duplo-2x2', 'yellow', 9, 2, 1)]

const car1 = [piece('dc-body', 'duplo-car', 'red', 4, 3, 0)]
const car2 = [...car1, piece('dc-red-l', 'duplo-2x2', 'red', 5, 4, 1), piece('dc-red-r', 'duplo-2x2', 'red', 5, 6, 1)]
const car3 = [...car2, piece('dc-blue-l', 'duplo-2x2', 'blue', 5, 4, 2), piece('dc-blue-r', 'duplo-2x2', 'blue', 5, 6, 2)]
const car4 = [...car3, piece('dc-top', 'duplo-2x2', 'yellow', 5, 5, 3)]

const ice1 = [piece('i-base', 'baseplate-grey', 'lightGray', 0, 0, 0)]
const ice2 = [...ice1, piece('i-b1', 'brick-2x4-trans', 'transBlue', 10, 10, 1), piece('i-b2', 'brick-2x4-trans', 'transBlue', 12, 10, 1)]
const ice3 = [...ice2, piece('i-c1', 'brick-2x4-trans', 'transClear', 10, 10, 4, 90), piece('i-c2', 'brick-2x4-trans', 'transClear', 10, 12, 4, 90)]
const ice4 = [...ice3, piece('i-b3', 'brick-2x2-trans', 'transBlue', 10, 11, 7), piece('i-b4', 'brick-2x2-trans', 'transBlue', 12, 11, 7)]
const ice5 = [...ice4, piece('i-c3', 'brick-2x2-trans', 'transClear', 10, 11, 10), piece('i-c4', 'brick-2x2-trans', 'transClear', 12, 11, 10)]
const ice6 = [...ice5, piece('i-cap', 'brick-2x2', 'white', 11, 11, 13)]

const rc1 = [piece('rc-axle', 'axle-2x4', 'black', 4, 4, 0)]
const rc2 = [...rc1, piece('rc-w1', 'wheel', 'black', 4, 3, 0), piece('rc-w2', 'wheel', 'black', 4, 8, 0)]
const rc3 = [...rc2, piece('rc-body', 'brick-2x3', 'red', 4, 4, 1)]
const rc4 = [...rc3, piece('rc-cab', 'brick-2x2', 'yellow', 4, 5, 4)]
const rc5 = [...rc4, piece('rc-nose', 'slope-2x2', 'blue', 4, 3, 4)]

const fl1 = [piece('f-base', 'baseplate-green', 'green', 0, 0, 0)]
const fl2 = [...fl1, piece('f-grass-a', 'plate-2x2', 'lime', 8, 9, 1), piece('f-grass-b', 'plate-2x2', 'lime', 13, 12, 1)]
const fl3 = [...fl2, piece('f-stem-a', 'brick-1x1', 'brown', 8, 9, 2), piece('f-stem-b', 'brick-1x1', 'brown', 13, 12, 2)]
const fl4 = [...fl3, piece('f-petal-a', 'plate-1x1', 'pink', 8, 9, 5), piece('f-petal-b', 'plate-1x1', 'pink', 13, 12, 5)]
const fl5 = [...fl4, piece('f-dot-a', 'plate-1x1', 'yellow', 8, 9, 6), piece('f-dot-b', 'plate-1x1', 'yellow', 13, 12, 6)]

const cat1 = [piece('p-head', 'mega-2x2', 'orange', 2, 2, 0)]
const cat2 = [...cat1, piece('p-b1', 'mega-2x2', 'yellow', 4, 2, 0)]
const cat3 = [...cat2, piece('p-b2', 'mega-2x2', 'orange', 6, 2, 0), piece('p-b3', 'mega-2x2', 'orange', 8, 2, 0)]
const cat4 = [...cat3, piece('p-b4', 'mega-2x2', 'yellow', 10, 2, 0)]
const cat5 = [...cat4, piece('p-tail', 'mega-2x2', 'orange', 12, 2, 0)]

const cake1 = [piece('k-base', 'mega-2x4', 'yellow', 2, 2, 0), piece('k-base2', 'mega-2x4', 'yellow', 2, 6, 0)]
const cake2 = [...cake1, piece('k-layer', 'mega-2x4', 'pink', 2, 2, 1), piece('k-layer2', 'mega-2x4', 'pink', 2, 6, 1)]
const cake3 = [...cake2, piece('k-c1', 'mega-2x2', 'red', 2, 2, 2), piece('k-c2', 'mega-2x2', 'blue', 2, 4, 2)]
const cake4 = [...cake3, piece('k-c3', 'mega-2x2', 'green', 2, 6, 2), piece('k-c4', 'mega-2x2', 'orange', 2, 8, 2)]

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
      step('s1', 'Find 2 red blocks.', [{ partId: 'mega-2x2', color: 'red', count: 2 }], [], rocket1),
      step('s2', 'Bridge them with a long red block.', [{ partId: 'mega-2x4', color: 'red', count: 1 }], rocket1, rocket2.slice(2)),
      step('s3', 'Stack 2 orange blocks.', [{ partId: 'mega-2x2', color: 'orange', count: 2 }], rocket2, rocket3.slice(3)),
      step('s4', 'Add yellow, then the teal nose.', [{ partId: 'mega-2x2', color: 'yellow', count: 1 }, { partId: 'mega-slope', color: 'teal', count: 1 }], rocket3, rocket4.slice(5)),
      step('s5', 'Put 2 blue fins on the sides.', [{ partId: 'mega-2x2', color: 'blue', count: 2 }], rocket4, rocket5.slice(7)),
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
      step('s1', 'Find 2 long blue blocks.', [{ partId: 'mega-2x4', color: 'blue', count: 2 }], [], castle1),
      step('s2', 'Put 2 blue walls on the floor.', [{ partId: 'mega-2x2', color: 'blue', count: 2 }], castle1, castle2.slice(2)),
      step('s3', 'Stack 2 yellow towers.', [{ partId: 'mega-2x2', color: 'yellow', count: 2 }], castle2, castle3.slice(4)),
      step('s4', 'Put the red roof in the middle.', [{ partId: 'mega-slope', color: 'red', count: 1 }], castle3, castle4.slice(6)),
      step('s5', 'Put the orange door in front.', [{ partId: 'mega-2x2', color: 'orange', count: 1 }], castle4, castle5.slice(7)),
    ]),
  },
  {
    id: 'sunny-window-house',
    kit: 'duplo',
    title: 'Sunny Window House',
    subtitle: 'A house with a window and door',
    coverPrompt: 'DUPLO house from plastic building bricks, yellow walls, orange roof, no text, no logos',
    scenePrompt: 'DUPLO play table with a sunny house, no text',
    celebrateSpeak: 'You built the Sunny Window House!',
    steps: finish([
      step('s1', 'Set the big grey plate.', [{ partId: 'duplo-base-grey', color: 'lightGray', count: 1 }], [], house1),
      step('s2', 'Stand the yellow window wall.', [{ partId: 'duplo-window', color: 'yellow', count: 1 }], house1, house2.slice(1)),
      step('s3', 'Stand the yellow door wall.', [{ partId: 'duplo-door', color: 'yellow', count: 1 }], house2, house3.slice(2)),
      step('s4', 'Put 2 orange roof pieces on top.', [{ partId: 'duplo-slope', color: 'orange', count: 2 }], house3, house4.slice(3)),
      step('s5', 'Plant green and pink flowers.', [{ partId: 'duplo-2x2', color: 'green', count: 1 }, { partId: 'duplo-2x2', color: 'pink', count: 1 }], house4, house5.slice(5)),
    ]),
  },
  {
    id: 'spinning-gear-garden',
    kit: 'duplo',
    title: 'Spinning Gear Garden',
    subtitle: 'Gears that spin together',
    coverPrompt: 'DUPLO gears from plastic building bricks on a green plate, no text, no logos',
    scenePrompt: 'Colorful DUPLO gears meshing on a green plate, no text',
    celebrateSpeak: 'Your Gear Garden works!',
    steps: finish([
      step('s1', 'Set the green plate.', [{ partId: 'duplo-base-green', color: 'green', count: 1 }], [], garden1),
      step('s2', 'Press the blue gear on.', [{ partId: 'duplo-gear', color: 'blue', count: 1 }], garden1, garden2.slice(1)),
      step('s3', 'Put the green gear 4 studs away.', [{ partId: 'duplo-gear', color: 'green', count: 1 }], garden2, garden3.slice(2)),
      step('s4', 'Add the orange gear.', [{ partId: 'duplo-gear', color: 'orange', count: 1 }], garden3, garden4.slice(3)),
      step('s5', 'Add the red gear and sun.', [{ partId: 'duplo-gear', color: 'red', count: 1 }, { partId: 'duplo-2x2', color: 'yellow', count: 1 }], garden4, garden5.slice(4)),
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
      step('s1', 'Set the red car base.', [{ partId: 'duplo-car', color: 'red', count: 1 }], [], car1),
      step('s2', 'Put 2 red bricks on the car.', [{ partId: 'duplo-2x2', color: 'red', count: 2 }], car1, car2.slice(1)),
      step('s3', 'Stack 2 blue bricks.', [{ partId: 'duplo-2x2', color: 'blue', count: 2 }], car2, car3.slice(3)),
      step('s4', 'Put 1 yellow roof brick.', [{ partId: 'duplo-2x2', color: 'yellow', count: 1 }], car3, car4.slice(5)),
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
    coverPrompt: 'Small car from plastic building bricks with two wheels, no text, no logos',
    scenePrompt: 'Tiny brick car on a table, no text',
    celebrateSpeak: 'Your Little Rainbow Car can roll!',
    steps: finish([
      step('s1', 'Find 1 black car plate.', [{ partId: 'axle-2x4', color: 'black', count: 1 }], [], rc1),
      step('s2', 'Push 2 wheels on the ends.', [{ partId: 'wheel', color: 'black', count: 2 }], rc1, rc2.slice(1)),
      step('s3', 'Press 1 red long brick.', [{ partId: 'brick-2x3', color: 'red', count: 1 }], rc2, rc3.slice(3)),
      step('s4', 'Put 1 yellow cabin brick.', [{ partId: 'brick-2x2', color: 'yellow', count: 1 }], rc3, rc4.slice(4)),
      step('s5', 'Put 1 blue slope in front.', [{ partId: 'slope-2x2', color: 'blue', count: 1 }], rc4, rc5.slice(5)),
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
    subtitle: 'AB then AAB colors',
    coverPrompt: 'Caterpillar from orange and yellow plastic building bricks, no text, no logos',
    scenePrompt: 'Brick caterpillar in an orange yellow pattern, no text',
    celebrateSpeak: 'Your Pattern Caterpillar is done!',
    steps: finish([
      step('s1', 'Start with 1 orange head.', [{ partId: 'mega-2x2', color: 'orange', count: 1 }], [], cat1),
      step('s2', 'Add 1 yellow. Orange, yellow.', [{ partId: 'mega-2x2', color: 'yellow', count: 1 }], cat1, cat2.slice(1)),
      step('s3', 'Add 2 orange blocks.', [{ partId: 'mega-2x2', color: 'orange', count: 2 }], cat2, cat3.slice(2)),
      step('s4', 'Add 1 yellow block.', [{ partId: 'mega-2x2', color: 'yellow', count: 1 }], cat3, cat4.slice(4)),
      step('s5', 'Finish with 1 orange tail.', [{ partId: 'mega-2x2', color: 'orange', count: 1 }], cat4, cat5.slice(5)),
    ]),
  },
  {
    id: 'heeler-window-playhouse',
    kit: 'duplo',
    title: 'Heeler Window Playhouse',
    subtitle: 'A house with openable windows',
    coverPrompt: 'DUPLO playhouse from plastic building bricks with openable windows, no text, no logos',
    scenePrompt: 'DUPLO play table with a window playhouse, no text',
    celebrateSpeak: 'Your window playhouse is ready!',
    steps: finish([
      step('s1', 'Set the big grey plate.', [{ partId: 'duplo-base-grey', color: 'lightGray', count: 1 }], [], house1),
      step('s2', 'Stand 2 yellow window walls.', [{ partId: 'duplo-window', color: 'yellow', count: 2 }], house1, [
        ...house1,
        piece('hw-win-a', 'duplo-window', 'yellow', 2, 4, 1),
        piece('hw-win-b', 'duplo-window', 'yellow', 6, 4, 1),
      ].slice(1)),
      step('s3', 'Stand 2 orange window walls.', [{ partId: 'duplo-window', color: 'orange', count: 2 }], [
        ...house1,
        piece('hw-win-a', 'duplo-window', 'yellow', 2, 4, 1),
        piece('hw-win-b', 'duplo-window', 'yellow', 6, 4, 1),
      ], [
        piece('hw-win-c', 'duplo-window', 'orange', 2, 8, 1),
        piece('hw-win-d', 'duplo-window', 'orange', 6, 8, 1),
      ]),
      step('s4', 'Put the yellow door in front.', [{ partId: 'duplo-door', color: 'yellow', count: 1 }], [
        ...house1,
        piece('hw-win-a', 'duplo-window', 'yellow', 2, 4, 1),
        piece('hw-win-b', 'duplo-window', 'yellow', 6, 4, 1),
        piece('hw-win-c', 'duplo-window', 'orange', 2, 8, 1),
        piece('hw-win-d', 'duplo-window', 'orange', 6, 8, 1),
      ], [piece('hw-door', 'duplo-door', 'yellow', 4, 1, 1)]),
      step('s5', 'Put 2 orange roof slopes on top.', [{ partId: 'duplo-slope', color: 'orange', count: 2 }], [
        ...house1,
        piece('hw-win-a', 'duplo-window', 'yellow', 2, 4, 1),
        piece('hw-win-b', 'duplo-window', 'yellow', 6, 4, 1),
        piece('hw-win-c', 'duplo-window', 'orange', 2, 8, 1),
        piece('hw-win-d', 'duplo-window', 'orange', 6, 8, 1),
        piece('hw-door', 'duplo-door', 'yellow', 4, 1, 1),
      ], [
        piece('hw-roof-a', 'duplo-slope', 'orange', 2, 4, 3),
        piece('hw-roof-b', 'duplo-slope', 'orange', 6, 4, 3),
      ]),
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
      step('s1', 'Make the yellow cake floor.', [{ partId: 'mega-2x4', color: 'yellow', count: 2 }], [], cake1),
      step('s2', 'Add 2 pink cake layers.', [{ partId: 'mega-2x4', color: 'pink', count: 2 }], cake1, cake2.slice(2)),
      step('s3', 'Put 2 candles on the cake.', [{ partId: 'mega-2x2', color: 'red', count: 1 }, { partId: 'mega-2x2', color: 'blue', count: 1 }], cake2, cake3.slice(4)),
      step('s4', 'Put 2 more candles. Four!', [{ partId: 'mega-2x2', color: 'green', count: 1 }, { partId: 'mega-2x2', color: 'orange', count: 1 }], cake3, cake4.slice(6)),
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
