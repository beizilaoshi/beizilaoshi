// Run with "node scripts/skill-sheets.mjs" after editing the badge strips.
// Each sheet embeds the local paths so it works as a standalone GitHub image.
import {readFileSync, writeFileSync} from 'node:fs'

const dir = new URL('../assets/skills/', import.meta.url)
const categories = [
  ['languages', '语言与脚本'],
  ['desktop', '桌面与网页'],
  ['models', '模型训练与推理'],
  ['tools', 'AI 工具与接口'],
  ['media', '游戏与多媒体'],
  ['bots', '移动端与机器人'],
  ['shipping', '测试与发布'],
]
function strip(id) {
  const svg = readFileSync(new URL(id + '.svg', dir), 'utf8')
  const title = svg.match(/<title>([^<]+)<\/title>/)[1]
  const content = svg.split('</title>')[1].split('</svg>')[0].trimEnd()
  return {title, content}
}
const rows = categories.map(([id, label]) => ({
  label, left: strip(id + '-1'), right: strip(id + '-2')
}))

const decorations = `<defs>
    <linearGradient id="cover" x2="1" y2=".2"><stop stop-color="#ffbbd6"/><stop offset=".46" stop-color="#ffe2ef"/><stop offset="1" stop-color="#cebfff"/></linearGradient>
    <linearGradient id="wire" x2="0" y2="1"><stop stop-color="#d37ba0"/><stop offset=".28" stop-color="#fff"/><stop offset=".55" stop-color="#f8a3c8"/><stop offset="1" stop-color="#ae618a"/></linearGradient>
    <pattern id="check" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M6 0v22M0 6h22" stroke="#fff" stroke-width="6" stroke-opacity=".35"/></pattern>
    <g id="ring">
      <circle r="6.8" cx="24" fill="#b06b99" stroke="#fff" stroke-width="2"/>
      <rect x=".5" y="-4" width="27" height="9" rx="4.5" fill="url(#wire)" stroke="#c779a3" stroke-width=".7"/>
    </g>
    <g id="blossom">
      <path d="M0-5C-9-16-16-4-7 1C-20 5-6 19 0 7C6 19 20 5 7 1C16-4 9-16 0-5" fill="#ffafcd" stroke="#fff" stroke-width="1.5"/>
      <circle r="3.5" fill="#ffdc99" stroke="#fff" stroke-width="1.5"/>
    </g>
    <path id="star" d="M0-9Q1-1 8 0Q1 1 0 9Q-1 1-8 0Q-1-1 0-9" fill="#fff"/>
    <g id="lace">
      <path d="M0 0Q-15 5-36 19L-26 20-27 28Q-16 14 0 5M0 0Q15 5 36 19L26 20 27 28Q16 14 0 5" fill="#ec85ae" stroke="#fff" stroke-linejoin="round"/>
      <path d="M0-1Q-28-20-28-8L-31 4Q-33 15-2 3L2 3Q33 15 31 4L28-8Q28-20 0-1" fill="url(#wire)" stroke="#fff" stroke-width="1.5"/>
      <circle r="6" fill="#fffdf9" stroke="#eeb472" stroke-width="2"/>
    </g>
  </defs>`

function desktopRow({label,left,right}, i) {
  return `<g transform="translate(0 ${61 + i*47})">
    <use href="#ring"/>
    <text x="105" y="5.5" text-anchor="middle" font-size="15" fill="#55365c">${label}</text>
    <g transform="translate(170 -15)">${left.content}
    </g>
    <g transform="translate(522 -15)">${right.content}
    </g>
    ${i < rows.length-1 ? '<path d="M46 23H868" stroke="#edcee2" stroke-dasharray="2 5"/>' : ''}
  </g>`
}

function compactRow({label,left,right}, i) {
  return `<g transform="translate(8 ${i*99+4})">
    <rect width="344" height="91" rx="12" fill="#fff9fc" stroke="#eccfe3"/>
    <use href="#blossom" transform="translate(17 14) scale(.62)"/>
    <text x="31" y="19.5" font-size="14" fill="#533858">${label}</text>
    <g transform="translate(4 27) scale(.974)">${left.content}
    </g>
    <g transform="translate(4 58) scale(.974)">${right.content}
    </g>
  </g>`
}

function render(file, width, height, content) {
  const description = rows.map(row => [row.label, row.left.title, row.right.title].join(' · ')).join(' / ')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="Arial, PingFang SC, Microsoft YaHei, sans-serif" font-weight="bold" font-size="12.5" role="img">
  <title>杯艺萱的技术栈</title>
  <desc>${description}</desc>
  ${decorations}
  ${content}
</svg>\n`
  writeFileSync(new URL(file, dir), svg.replace(/[ \t]+$/gm, ''))
}

const height = 70 + rows.length*47
render('notebook.svg', 900, height, `<rect x="8" y="2" width="891" height="${height-4}" rx="21" fill="url(#cover)"/>
  <rect x="8" y="2" width="891" height="${height-4}" rx="21" fill="url(#check)"/>
  <rect x="17" y="10" width="873" height="${height-20}" rx="18" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 4"/>
  <rect x="17" y="32" width="862" height="${height-57}" rx="14" fill="#c781a5" opacity=".34"/>
  <rect x="17" y="28" width="862" height="${height-57}" rx="14" fill="#fff9fc" stroke="white" stroke-width="2"/>
  <path d="M164 37V${height-39}" stroke="#f5d4e6" stroke-width="1.4"/>
  <path d="M300 10Q378 42 450 16Q522 42 600 10" fill="none" stroke-linecap="round" stroke="#fff" stroke-width="4.8" stroke-dasharray=".1 8"/>
  <use href="#lace" x="450" y="16"/>
  <use href="#star" x="299" y="11"/><use href="#star" x="601" y="11"/>
  <use href="#blossom" transform="translate(50 25) rotate(-8) scale(1.34)"/>
  <use href="#blossom" transform="translate(71 21) rotate(27) scale(.7)"/>
  <use href="#blossom" transform="translate(852 22) rotate(-32) scale(1.28)"/>
  <use href="#blossom" transform="translate(828 22) rotate(23) scale(.73)"/>
  ${rows.map(desktopRow).join('\n  ')}
  <g transform="translate(452 ${height-16})">
    <use href="#star" x="-26"/><use href="#star" x="26"/>
    <path d="M0 7C-20-4-6-13 0-5C6-13 20-4 0 7Z" fill="#ec87af" stroke="white" stroke-width="1.8"/>
  </g>`)
render('notebook-compact.svg', 360, rows.length*99, rows.map(compactRow).join('\n  '))
