const assert = require('node:assert/strict')
const minecraftAssets = require('..')

assert.ok(minecraftAssets.versions.includes('26.3'))
const assets = minecraftAssets('26.3')
assert.equal(assets.version, '26.3')
assert.equal(minecraftAssets('26.3.1'), assets)
assert.equal(minecraftAssets('26.1').version, '26.1')

assert.ok(assets.blocks.poplar_planks)
assert.equal(assets.blocksStates.poplar_planks.variants[''].model, 'minecraft:block/poplar_planks')
assert.equal(assets.blocksModels.poplar_planks.textures.all, 'minecraft:block/poplar_planks')
assert.ok(assets.items.poplar_boat)
assert.equal(assets.getImageContent('air'), null)

for (const [name, texture] of Object.entries({
  fire: 'blocks/fire_0',
  poplar_planks: 'blocks/poplar_planks',
  poplar_boat: 'items/poplar_boat',
  poplar_door: 'items/poplar_door',
  straw_bed: 'blocks/straw_bed'
})) {
  assert.equal(assets.getTexture(name), texture)
  const image = assets.getImageContent(name)
  assert.match(image, /^data:image\/png;base64,iVBOR/)
  assert.equal(assets.textureContent[name].texture, image)
}
