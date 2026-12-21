import { dictionary, destinations, services, manager, reel } from './content.js'
import { icon } from './icons.js'

// For the single-file preview Vite supplies the six photos at build time.
function photo(name) {
  return typeof __TOUR_IMAGES__ === 'undefined'
    ? '/images/' + name + '.webp'
    : __TOUR_IMAGES__[name]
}

const tours = document.querySelector('#tours')
const panel = document.querySelector('#services')
const footer = document.querySelector('#contacts')
const modal = document.createElement('dialog')
modal.setAttribute('aria-labelledby', 'city')
document.body.append(modal)

const order = (index) => String(index + 1).padStart(2, '0')
let lang = 'uz'
let size = 2
const days = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tashkent' }).format(new Date())
const pick = (pair) => pair[lang === 'uz' ? 0 : 1]
const t = (key) => pick(dictionary[key])

function changeSize(value) {
  size = Math.max(1, Math.min(value, 24))
  modal.querySelector('output').value = size
  modal.querySelector('[data-change="-1"]').disabled = size === 1
  modal.querySelector('[data-change="1"]').disabled = size === 24
}

function showDestination(destination) {
  const city = pick(destination.city)
  const image = photo(destination.image)
  modal.innerHTML = `
    <div class="booking">
      <div class="booking-image" style="background-image:url(${image})"></div>
      <button class="circle close" aria-label="${t('close')}" autofocus>×</button>
      <form>
        <p class="kicker">${pick(destination.country)}</p>
        <h2 id="city">${city}</h2>
        <p>${pick(destination.story)}</p>
        ${destination.image === 'harbin' ? `<a class="reel" href="${reel}" target="_blank" rel="noopener noreferrer">${icon('instagram')}${t('video')}${icon('arrow')}</a>` : ''}
        <div class="fields">
          <label>${t('date')}<input type="date" required min="${days()}"></label>
          <div><span>${t('people')}</span><div class="counter">
            <button type="button" aria-label="${t('less')}" data-change="-1">−</button>
            <output>2</output>
            <button type="button" aria-label="${t('more')}" data-change="1">+</button>
          </div></div>
        </div>
        <button class="button" type="submit">${t('send')}${icon('telegram')}</button>
        <small>${t('hint')}</small>
        <a class="phone" href="tel:+998975875555">+998 97 587 55 55</a>
      </form>
    </div>`
  changeSize(2)
  modal.querySelector('.close').onclick = () => modal.close()
  modal
    .querySelectorAll('[data-change]')
    .forEach((b) => (b.onclick = () => changeSize(size + Number(b.dataset.change))))
  modal.querySelector('form').onsubmit = (e) => {
    e.preventDefault()
    const input = modal.querySelector('input')
    input.min = days()
    if (!input.reportValidity()) return
    const date = input.value.split('-').reverse().join('.')
    const message = pick([
      `Assalomu alaykum! ${date} sanasida Toshkentdan ${city} yo‘nalishi bo‘yicha ${size} kishilik tur narxi va bo‘sh joylar haqida ma’lumot bersangiz.`,
      `Здравствуйте! Подскажите, пожалуйста, стоимость и наличие мест на тур из Ташкента. Направление — ${city}. Вылет ${date}. Туристов — ${size}.`,
    ])
    window.open(manager + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer')
  }
  modal.showModal()
  modal.scrollTop = 0
}
modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.close()
})

function tourGallery() {
  tours.innerHTML = `
    <div class="gallery">
      <div class="tour-heading">
        <div>
          <p class="kicker">${t('origin')}</p>
          <h2>${t('popular')} <span class="gold">${t('tours')}</span></h2>
        </div>
        <div class="switches">
          <button class="circle prev" aria-label="${t('previous')}">${icon('down')}</button>
          <button class="circle next" aria-label="${t('next')}">${icon('down')}</button>
        </div>
      </div>
      <div class="rail">
        ${destinations
          .map(
            (d, i) => `
          <button class="place" data-index="${i}" aria-label="${pick(d.city)}, ${pick(d.country)}">
            <img src="${photo(d.image)}" alt="" width="454" height="568" loading="lazy">
            <span class="ticket">TAS <span></span>${icon('flight')}<span></span> ${d.code}</span>
            <span class="city"><small>${pick(d.country)}</small>${pick(d.city)}</span>
            <span class="circle">${icon('arrow')}</span>
          </button>`,
          )
          .join('')}
      </div>
      <div class="progress"><span class="current">01</span><span class="line"></span><span class="total"></span></div>
    </div>`
}

function serviceList() {
  panel.innerHTML = `
    <div class="film">
      <a href="${reel}" target="_blank" rel="noopener noreferrer">
        <img src="${photo('harbin')}" alt="" loading="lazy" width="454" height="568">
        <span class="play">${icon('play')}</span>
        <span class="film-title">${icon('instagram')}${t('video')}${icon('arrow')}</span>
      </a>
    </div>
    <div class="service-list">
      <p class="kicker">${t('planning')}</p>
      <h2>${t('services')}</h2>
      ${services
        .map(
          (s, i) => `
        <details name="services" ${i === 0 ? 'open' : ''}>
          <summary><small>${order(i)}</small>${pick(s.name)}<span></span></summary>
          <p>${pick(s.detail)}</p>
        </details>`,
        )
        .join('')}
      <a class="text-link" target="_blank" rel="noopener noreferrer" href="${manager}">${t('consultation')}${icon('arrow')}</a>
    </div>`
}

function contactInfo() {
  footer.innerHTML = `
    <div class="footer-invite">
      <h2>${t('question')} <span class="gold">${t('fly')}</span></h2>
      <a class="button" target="_blank" rel="noopener noreferrer" href="${manager}">${t('send')}${icon('telegram')}</a>
    </div>
    <div class="contacts">
      ${document.querySelector('header .brand').outerHTML}
      <div>
        <h3>${t('contact')}</h3>
        <a href="tel:+998975875555">+998 97 587 55 55</a>
        <a href="mailto:piramittravel@inbox.ru">piramittravel@inbox.ru</a>
      </div>
      <div>
        <h3>${t('office')}</h3>
        <a href="https://www.google.com/maps/search/?api=1&query=Piramit+Tower+Bobur+44B+Tashkent" rel="noopener noreferrer" target="_blank">${t('location')}<br>Piramit Tower ${icon('arrow')}</a>
      </div>
      <div>
        <h3>${t('channels')}</h3>
        <a href="https://www.instagram.com/piramittravel/" rel="noopener noreferrer" target="_blank">Instagram ${icon('arrow')}</a>
        <a href="https://t.me/PIRAMMITTRAVEL" rel="noopener noreferrer" target="_blank">Telegram ${icon('arrow')}</a>
      </div>
    </div>
    <div class="end">
      <span>© ${new Date().getFullYear()} Piramit Travel</span>
      <a href="/3d/LICENSE.txt" target="_blank" rel="noopener noreferrer">${t('credit')} · amvlab</a>
      <a href="#home">${t('top')}${icon('down')}</a>
    </div>`
}

export function renderContent(locale) {
  lang = locale === 'ru' ? 'ru' : 'uz'
  document.documentElement.lang = lang
  document.title = t('title')
  document.querySelectorAll('[data-t]').forEach((el) => (el.textContent = t(el.dataset.t)))
  for (const key of ['language', 'menu'])
    document.getElementById(key).setAttribute('aria-label', t(key))
  document.querySelector('#language span').textContent = lang.toUpperCase()
  tourGallery()
  serviceList()
  contactInfo()
}

// On wide screens vertical travel advances the horizontal gallery.
// On small screens and with reduced motion this becomes a native swipe list.
export function wireGallery() {
  const rail = tours.querySelector('.rail')
  const gallery = tours.querySelector('.gallery')
  const prev = tours.querySelector('.prev')
  const next = tours.querySelector('.next')
  const current = tours.querySelector('.current')
  const count = tours.querySelector('.total')
  const cards = Array.from(rail.children)
  const pinned = matchMedia(
    '(min-width: 921px) and (min-height: 630px) and (prefers-reduced-motion: no-preference)',
  )
  let overflow,
    stride,
    stops,
    start,
    travel,
    index = 0
  function resize() {
    overflow = rail.scrollWidth - rail.clientWidth
    stride = cards[1].offsetLeft - cards[0].offsetLeft
    stops = cards.map((_, i) => i * stride).filter((x) => x < overflow - 2)
    stops.push(overflow)
    count.textContent = order(stops.length - 1)
    gallery.querySelector('.switches').hidden = !overflow
    gallery.querySelector('.progress').hidden = !overflow
    travel = pinned.matches ? Math.ceil(overflow * 0.95) : 0
    tours.style.setProperty('--distance', travel + 'px')
    start = tours.offsetTop
    update()
  }
  function update() {
    if (travel) {
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / travel))
      const x = Math.round(progress * overflow)
      if (rail.scrollLeft !== x) rail.scrollLeft = x
    }
    const x = rail.scrollLeft
    const fraction = overflow ? x / overflow : 0
    index = stops.reduce(
      (best, pos, i) => (Math.abs(pos - x) < Math.abs(stops[best] - x) ? i : best),
      0,
    )
    prev.disabled = x <= 1
    next.disabled = x >= overflow - 1
    if (current.textContent !== order(index)) current.textContent = order(index)
    gallery.style.setProperty('--fraction', fraction)
  }
  function go(i, behavior = 'smooth') {
    const x = stops[Math.max(0, Math.min(i, stops.length - 1))]
    if (travel) window.scrollTo({ top: start + travel * (x / overflow), behavior })
    else
      rail.scrollTo({
        left: x,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : behavior,
      })
  }
  prev.onclick = () => go(index - 1)
  next.onclick = () => go(index + 1)
  rail.addEventListener(
    'scroll',
    () => {
      if (!travel) update()
    },
    { passive: true },
  )
  for (const [i, card] of cards.entries()) {
    card.onclick = () => showDestination(destinations[i])
    card.onfocus = () => {
      if (!travel || !card.matches(':focus-visible')) return
      const { left, right } = card.getBoundingClientRect()
      if (left < 0 || right > innerWidth) go(i, 'instant')
    }
  }
  resize()
  return { resize, update }
}
