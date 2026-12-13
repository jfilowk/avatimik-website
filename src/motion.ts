const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const scene = document.querySelector<SVGSVGElement>('.landscape svg')!
let visible = true

function sync() {
  if (reduced.matches || !visible || document.hidden) scene.pauseAnimations()
  else scene.unpauseAnimations()
}

new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting
  sync()
}).observe(scene)
document.addEventListener('visibilitychange', sync)
reduced.onchange = sync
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
