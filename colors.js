function luminance(hex) {
  const [r,g,b] = hex.slice(1).match(/../g).map(pair => {
    const channel = parseInt(pair,16)/255
    return channel <= 0.04045 ? channel/12.92 : ((channel+0.055)/1.055)**2.4
  })
  return 0.2126*r + 0.7152*g + 0.0722*b
}

function contrast(text, background) {
  const a = luminance(text), b = luminance(background)
  return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)
}

if (typeof module !== 'undefined') module.exports = contrast

function parsePalette(hash) {
  const pair = /^#([a-f0-9]{6})-([a-f0-9]{6})$/i.exec(hash)
  return pair ? pair.slice(1).map(s => '#' + s.toLowerCase()) : null
}
if (typeof module !== 'undefined') module.exports.parsePalette = parsePalette
