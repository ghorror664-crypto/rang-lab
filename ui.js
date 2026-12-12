const get = selector => document.querySelector(selector)
const fg = get('#fg'), bg = get('#bg')
function update() {
  get("#copyStatus").textContent = ""
  const ratio = contrast(fg.value, bg.value)
  get('article').style.color = fg.value
  get('article').style.backgroundColor = bg.value
  get('#ink').textContent = fg.value
  get('#paper').textContent = bg.value
  get('#ratio').textContent = ratio.toFixed(2) + ':1'
  get('#grade').textContent = ratio >= 7 ? 'AAA · Normal text' :
    ratio >= 4.5 ? 'AA · Normal text' : ratio >= 3 ? 'AA · Large text only' : 'Below AA'
}
fg.oninput = bg.oninput = update
get('#swap').onclick = () => {
  const initial = fg.value
  fg.value = bg.value
  bg.value = initial
  update()
}
for (const button of document.querySelectorAll('[data-pair]')) {
  button.onclick = () => {
    const pair = button.dataset.pair.split(' ')
    fg.value = '#' + pair[0]
    bg.value = '#' + pair[1]
    update()
  }
}
get('#save').onclick = () => {
  const link = document.createElement('a')
  const css = ':root {\n  --ink: '+fg.value+';\n  --paper: '+bg.value+';\n}\n'
  link.href = URL.createObjectURL(new Blob([css], {type:'text/css'}))
  link.download = 'rang.css'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href),1000)
}

function fromURL() {
  const pair = parsePalette(location.hash)
  if (pair) {
    fg.value = pair[0]
    bg.value = pair[1]
  }
  update()
}
window.addEventListener('hashchange',fromURL)
get('#share').onclick = async () => {
  const url = new URL(location.href)
  url.hash = fg.value.slice(1) + '-' + bg.value.slice(1)
  try {
    await navigator.clipboard.writeText(url.href)
    get('#copyStatus').textContent = 'Link copied'
  } catch {
    window.prompt('Copy this palette link',url.href)
  }
}
fromURL()
