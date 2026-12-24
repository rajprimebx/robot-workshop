import { ManualBuilder } from './builder'
import type { Manual } from '../../engine/types'

export function battleMech(): Manual {
  const b = new ManualBuilder('mech')

  b.step('Left foot', 'Plant the left foot.', [
    b.p('plate_2x2', 'dark_gray', 0, 0, 2),
    b.p('plate_1x2', 'black', 0, 0, 1, 90),
  ])
  b.step('Right foot', 'Plant the right foot.', [
    b.p('plate_2x2', 'dark_gray', 4, 0, 2),
    b.p('plate_1x2', 'black', 4, 0, 1, 90),
  ])
  b.step('Ankles', 'Stack both ankles.', [
    b.p('brick_2x2', 'black', 0, 1, 2),
    b.p('brick_2x2', 'black', 4, 1, 2),
  ])
  b.step('Shins', 'Raise both shins.', [
    b.p('brick_2x2', 'dark_gray', 0, 4, 2),
    b.p('brick_2x2', 'dark_gray', 4, 4, 2),
  ])
  b.step('Knees', 'Lock the knee plates.', [
    b.p('plate_2x2', 'light_gray', 0, 7, 2),
    b.p('plate_2x2', 'light_gray', 4, 7, 2),
  ])
  b.step('Thighs', 'Build both thighs.', [
    b.p('brick_2x2', 'dark_gray', 0, 8, 2),
    b.p('brick_2x2', 'dark_gray', 4, 8, 2),
  ])
  b.step('Hip deck', 'Bridge the hips.', [
    b.p('plate_1x6', 'black', 0, 11, 2, 90),
    b.p('plate_1x6', 'black', 0, 11, 3, 90),
  ])
  b.step('Pelvis', 'Seat the pelvis bricks.', [
    b.p('brick_2x2', 'red', 2, 12, 2),
  ])
  b.step('Torso', 'Raise the torso core.', [
    b.p('brick_2x2', 'red', 2, 15, 2),
  ])
  b.step('Chest armor', 'Armor the chest.', [
    b.p('plate_2x2', 'yellow', 2, 18, 2),
    b.p('brick_1x1', 'orange', 2, 19, 2),
    b.p('brick_1x1', 'orange', 3, 19, 2),
  ])
  b.step('Left shoulder', 'Mount the left shoulder.', [
    b.p('brick_2x2', 'dark_gray', 0, 12, 2),
  ])
  b.step('Right shoulder', 'Mount the right shoulder.', [
    b.p('brick_2x2', 'dark_gray', 4, 12, 2),
  ])
  b.step('Shoulder caps', 'Cap both shoulders.', [
    b.p('plate_2x2', 'black', 0, 15, 2),
    b.p('plate_2x2', 'black', 4, 15, 2),
  ])
  b.step('Left arm', 'Drop the left arm.', [
    b.p('brick_1x2', 'black', 0, 16, 2),
    b.p('plate_1x2', 'light_gray', 0, 19, 2),
  ])
  b.step('Right arm', 'Drop the right arm.', [
    b.p('brick_1x2', 'black', 4, 16, 2),
    b.p('plate_1x2', 'light_gray', 4, 19, 2),
  ])
  b.step('Neck', 'Set the neck column.', [
    b.p('brick_1x2', 'black', 2, 22, 2),
    b.p('plate_1x2', 'light_gray', 2, 25, 2),
  ])
  b.step('Head', 'Build the head bucket.', [
    b.p('brick_2x2', 'dark_gray', 2, 26, 2),
  ])
  b.step('Crystal visor', 'Press in the crystal visor.', [
    b.p('brick_2x2_trans', 'trans_blue', 2, 29, 2),
  ])
  b.step('Head crest', 'Cap the head with a slope crest.', [
    b.p('slope_2x2', 'red', 2, 32, 2),
    b.p('plate_1x1_round', 'yellow', 2, 35, 2),
  ])
  b.step('Left cannon', 'Mount the left cannon.', [
    b.p('slope_1x2', 'orange', 0, 20, 2),
  ])
  b.step('Right cannon', 'Mount the right cannon.', [
    b.p('slope_1x2', 'orange', 4, 20, 2),
  ])
  b.step(
    'Final armor pins',
    'Pin the last armor rounds and square the stance.',
    [
      b.p('plate_1x1_round', 'yellow', 0, 1, 1),
      b.p('plate_1x1_round', 'yellow', 5, 1, 1),
      b.p('plate_1x1_round', 'orange', 1, 1, 1),
      b.p('plate_1x1_round', 'orange', 4, 1, 1),
    ],
    { checkpoint: 'Mech is standing. Check both knees before the trophy.' },
  )

  return b.finish({
    id: 'battle-mech',
    number: '42110',
    title: 'Battle Mech',
    subtitle: 'Walker with crystal visor and shoulder cannons',
    tier: 2,
    kit: 'standard',
    tags: ['mech', 'figure', 'translucent'],
    trophy: { id: 'battle-mech', name: 'Mechwright', blurb: 'Finished the Battle Mech.' },
    coverPrompt:
      'Brick-built dark grey and red battle mech with blue crystal visor, studio catalog photo, white background, no logos.',
    celebrationPrompt:
      'A brick battle mech silhouette against a dusk sky, clean cinematic lighting, no text.',
  })
}
