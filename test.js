const assert = require('node:assert/strict')
const contrast = require('./colors')
assert.equal(contrast('#000000','#ffffff'),21)
assert.equal(contrast('#fafafa','#fafafa'),1)
assert.ok(contrast('#777777','#ffffff') < 4.5)
assert.ok(contrast('#767676','#ffffff') > 4.5)
assert.equal(contrast('#aa00bb','#ffffff'),contrast('#ffffff','#aa00bb'))
const {parsePalette} = contrast
assert.deepEqual(parsePalette('#FFFfff-192f29'),['#ffffff','#192f29'])
for(const input of ['','#ffffff','#fff-000','#gggggg-000000','#ffffff-ffffff-extra']) {
  assert.equal(parsePalette(input),null)
}
