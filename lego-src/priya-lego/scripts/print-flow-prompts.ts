import { MEDIA_MANIFEST } from '../src/data/mediaManifest.ts'

for (const asset of MEDIA_MANIFEST.assets) {
  console.log(`\n# ${asset.id}`)
  console.log(`Save as: public${asset.path}`)
  console.log(asset.prompt)
}
