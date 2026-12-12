// Content stays in index.html. All enhancements work without a server.
const root = document.documentElement
const theme = document.querySelector('#theme')
const dark = matchMedia('(prefers-color-scheme: dark)')

function syncTheme() {
  const isDark = root.dataset.theme ? root.dataset.theme === 'dark' : dark.matches
  theme.setAttribute('aria-pressed', String(isDark))
}
syncTheme()
theme.hidden = false
dark.addEventListener('change', syncTheme)
theme.addEventListener('click', () => {
  root.dataset.theme = theme.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark'
  syncTheme()
  try { localStorage.setItem('am-theme', root.dataset.theme) } catch {}
})

// Mobile navigation. Without JS, links stay visible in a second row.
const menu = document.querySelector('#menu')
const nav = document.querySelector('#nav')
const mobile = matchMedia('(max-width: 760px)')
function showMenu(open) {
  menu.hidden = !mobile.matches
  menu.setAttribute('aria-expanded', String(open))
  menu.textContent = open ? 'Close' : 'Menu'
  nav.hidden = mobile.matches && !open
}
showMenu(false)
mobile.addEventListener('change', () => showMenu(false))
menu.addEventListener('click', () => showMenu(nav.hidden))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden && !nav.hidden) {
    showMenu(false)
    menu.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) showMenu(false)
})

// Discover sections from navigation links. A short final section may never reach the header.
const sections = Array.from(nav.querySelectorAll('a[href^="#"]'), link => ({
  link, section: document.getElementById(link.hash.slice(1))
})).filter(item => item.section)
function highlight() {
  const bottom = window.scrollY + innerHeight >= root.scrollHeight - 2
  const current = bottom ? sections.at(-1) : sections.filter(item =>
    item.section.getBoundingClientRect().top <= 110
  ).at(-1) || sections[0]
  for (const item of sections) {
    if (item === current) item.link.setAttribute('aria-current', 'location')
    else item.link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', highlight, { passive: true })
window.addEventListener('resize', highlight)
window.addEventListener('load', highlight)
document.addEventListener('toggle', highlight, true)
highlight()

// Keep the still image for reduced motion and when JavaScript is disabled.
const photo = document.querySelector('[data-animation]')
const motion = document.querySelector('#motion')
if (photo && motion) {
  const still = photo.src
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  function play(on) {
    photo.src = on ? photo.dataset.animation : still
    motion.setAttribute('aria-label', on ? 'Pause animation' : 'Play animation')
    motion.dataset.playing = String(on)
  }
  play(!reduced.matches)
  motion.hidden = false
  motion.addEventListener('click', () => play(motion.dataset.playing !== 'true'))
  reduced.addEventListener('change', () => play(!reduced.matches))
}

// Each data-label becomes a control. Static and single-image figures need no controls.
for (const figure of document.querySelectorAll('.viewer')) {
  const frames = Array.from(figure.querySelectorAll('.frames > [data-label]'))
  if (frames.length < 2) continue
  const controls = document.createElement('div')
  controls.className = 'controls'
  controls.setAttribute('role', 'group')
  controls.setAttribute('aria-label', figure.getAttribute('aria-label') || 'Compare images')
  function select(active) {
    frames.forEach((frame, index) => {
      frame.hidden = frame !== active
      controls.children[index].setAttribute('aria-pressed', String(frame === active))
    })
  }
  for (const frame of frames) {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = frame.dataset.label
    button.addEventListener('click', () => select(frame))
    controls.append(button)
  }
  figure.append(controls)
  select(frames.find(frame => frame.hasAttribute('data-start')) || frames[0])
  figure.classList.add('ready')
}
