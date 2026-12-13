const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const hero = document.querySelector<HTMLElement>('.hero')!
const scene = hero.querySelector<SVGSVGElement>('.landscape svg')!
const button = hero.querySelector<HTMLButtonElement>('.motion')!
const pauseLabel = button.getAttribute('aria-label')!
let paused = reduced.matches
let visible = true

function sync() {
  if (paused || !visible || document.hidden) scene.pauseAnimations()
  else scene.unpauseAnimations()
  button.classList.toggle('paused', paused)
  button.setAttribute('aria-label', paused ? button.dataset.play! : pauseLabel)
}

new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting
  sync()
}).observe(scene)
document.addEventListener('visibilitychange', sync)
reduced.onchange = () => { paused = reduced.matches; sync() }
button.onclick = () => { paused = !paused; sync() }
button.hidden = false
sync()

const entrances = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    entry.target.classList.add('arrived')
    entrances.unobserve(entry.target)
  }
}, { threshold: .12 })
document.querySelectorAll('h2, .services article, .project, #team > div, .email')
  .forEach(element => entrances.observe(element))
