import { addIcons } from './icons.js'

import { renderContent, wireGallery } from './travel.js'
import { bindSound } from './sound.js'

addIcons()
bindSound(document.querySelector('#sound'))
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const header = document.querySelector('header')
const stage = document.querySelector('.stage')
const intro = document.querySelector('.intro')
const about = document.querySelector('.about')
const journey = document.querySelector('.journey')
const menu = document.querySelector('#menu')
const languages = document.querySelector('#languages')
const language = document.querySelector('#language')
const links = [...document.querySelectorAll('nav a')]
const sections = links.map((a) => document.querySelector(a.hash))
let current = -1
let gallery
let fly
let activeLanguage = 'uz'
try {
  activeLanguage = localStorage.getItem('piramit-language') || 'uz'
} catch {}
function localise(locale) {
  renderContent(locale)
  gallery = wireGallery()
  document.fonts.ready.then(() => gallery.resize())
}
localise(activeLanguage)
function showMenu(open) {
  menu.setAttribute('aria-expanded', open)
  header.classList.toggle('open', open)
  if (open) links[0].focus({ preventScroll: true })
}
function showLanguages(open) {
  languages.hidden = !open
  language.setAttribute('aria-expanded', open)
}
menu.onclick = () => showMenu(!header.classList.contains('open'))
language.onclick = () => showLanguages(languages.hidden)
for (const option of languages.children) {
  option.onclick = () => {
    localise(option.lang)
    try {
      localStorage.setItem('piramit-language', option.lang)
    } catch {}
    language.focus()
    showLanguages(false)
    requestScroll()
  }
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('.language')) showLanguages(false)
  if (!e.target.closest('#menu')) showMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!languages.hidden) language.focus()
    if (header.classList.contains('open')) menu.focus()
    showLanguages(false)
    showMenu(false)
  }
})
header.addEventListener('focusout', (e) => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) {
    showLanguages(false)
    showMenu(false)
  }
})
function activeSection() {
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  const index = bottom
    ? sections.length - 1
    : sections.findLastIndex((el) => el.getBoundingClientRect().top <= innerHeight * 0.42)
  if (index === current) return
  current = index
  links.forEach((link, i) => {
    link.classList.toggle('active', i === index)
    if (i === index) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
let lastProgress
let queued = false
const clamp = (v) => Math.max(0, Math.min(1, v))
function scrollScene() {
  queued = false
  activeSection()
  gallery.update()
  const p = clamp(scrollY / Math.max(1, journey.offsetHeight - stage.offsetHeight))
  if (lastProgress === p) return
  lastProgress = p
  const eased = p * p * (3 - 2 * p)
  const leaving = clamp(p * 2.5)
  const entering = clamp((p - 0.52) * 2.3)
  header.classList.toggle('solid', scrollY > 45)
  intro.style.opacity = 1 - leaving
  intro.inert = p >= 0.4
  intro.style.transform = reduced.matches
    ? ''
    : 'translateY(' + -leaving * 17 + '%) scale(' + (1 + leaving * 0.13) + ')'
  about.style.opacity = entering
  about.querySelector('em').style.setProperty('--entry', reduced.matches ? 1 : entering)
  about.style.transform = reduced.matches ? '' : 'translateY(' + (1 - entering) * 80 + 'px)'
  about.inert = p < 0.55
  stage.style.setProperty('--progress', eased)
  fly?.(eased)
}
function requestScroll() {
  if (!queued) requestAnimationFrame(scrollScene)
  queued = true
}
window.addEventListener('scroll', requestScroll, { passive: true })
function measure() {
  lastProgress = undefined
  gallery.resize()
  requestScroll()
}
window.addEventListener('resize', measure)
reduced.addEventListener('change', measure)
window.addEventListener('pageshow', measure)
scrollScene()
import('./flight.js')
  .then(async ({ startFlight }) => {
    fly = await startFlight(document.querySelector('.airspace'), reduced)
    lastProgress = undefined
    requestScroll()
  })
  .catch(() => document.querySelector('.airspace').classList.remove('ready'))
