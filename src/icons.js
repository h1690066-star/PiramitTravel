const paths = {
  flight:
    '<path stroke="none" fill="currentColor" d="M1 8.3 3 8l3.5 2.6h4.3L7.2 2.5l2.3-.4 6.8 8.5H21q5 1.4 0 2.8h-4.7l-6.8 8.5-2.3-.4 3.6-8.1H6.5L3 16l-2-.3 1.5-3.7Z"/>',
  play: '<path d="M7 4.5 20 12 7 19.5Z" fill="currentColor" />',
  arrow: '<path d="M5 19 19 5M5.5 5H19v13.5"/>',
  down: '<path d="M12 3v18m-7-7 7 7 7-7"/>',
  globe:
    '<circle cx="12" cy="12" r="9.75"/><ellipse cx="12" cy="12" rx="4.45" ry="9.75"/><path d="M2.5 12h19"/>',
  chevron: '<path d="m5 9 7 7 7-7"/>',
  instagram:
    '<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.8" cy="6.5" r=".67" fill="currentColor"/>',
  telegram:
    '<path stroke="none" fill="currentColor" d="M21.85 4.54c-.28 2.9-2.78 14-2.78 14-.21 1-.68 1.34-1.64.86l-6.07-4.5c-.8-.56-.64-1.03.1-1.7l6.16-5.78c.3-.32.06-.59-.31-.35l-8.54 5.4c-.59.36-.91.49-1.64.3l-4.43-1.4c-1.03-.36-1.02-1.01.2-1.53L20.36 3.2c.97-.36 1.62.04 1.49 1.34Z"/>',
}
export function icon(name) {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    paths[name] +
    '</svg>'
  )
}
export function addIcons() {
  document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)))
}
