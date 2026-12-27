const menu = document.querySelector('.toggle')
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  document.querySelector('header').classList.toggle('open', open)
}
document.addEventListener('click', (event) => {
  setMenu(menu.contains(event.target) && menu.getAttribute('aria-expanded') === 'false')
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})

const player = document.querySelector('#player')
const video = player.querySelector('video')
const viewer = document.querySelector('#viewer')
for (const dialog of [player, viewer]) {
  dialog.querySelector('.dismiss').onclick = () => dialog.close()
  dialog.onclick = (event) => {
    if (event.target === dialog) dialog.close()
  }
}
document.querySelector('.trailer').onclick = (event) => {
  if (!player.showModal || event.metaKey || event.ctrlKey) return
  event.preventDefault()
  player.showModal()
  video.play().catch(() => {
    /* Native controls and the download remain available. */
  })
}
player.onclose = () => {
  video.pause()
  video.currentTime = 0
}

const row = document.querySelector('.shots')
const shots = [...row.querySelectorAll('a')]
let slide = 0
function showImage(index) {
  slide = (index + shots.length) % shots.length
  const shot = shots[slide]
  const image = viewer.querySelector('img')
  image.src = shot.href
  image.alt = shot.querySelector('img').alt
  viewer.querySelector('span').textContent = slide + 1 + ' / ' + shots.length + '　' + image.alt
  if (!viewer.open) viewer.showModal()
}
shots.forEach((shot, index) => {
  shot.onclick = (event) => {
    if (!viewer.showModal || event.metaKey || event.ctrlKey) return
    event.preventDefault()
    showImage(index)
  }
})
viewer.onkeydown = (event) => {
  if (event.key === 'ArrowLeft') showImage(slide - 1)
  if (event.key === 'ArrowRight') showImage(slide + 1)
}
for (const button of document.querySelectorAll('[data-step]')) {
  const step = Number(button.dataset.step)
  button.onclick = () => {
    if (viewer.open) return showImage(slide + step)
    const end = row.scrollWidth - row.clientWidth
    const stride = shots[1].offsetLeft - shots[0].offsetLeft
    const next = row.scrollLeft + stride * step
    row.scrollTo({ left: next > end + 2 ? 0 : next < -2 ? end : next })
  }
}

const copy = document.querySelector('[data-handle]')
const response = document.querySelector('.response')
copy.onclick = async () => {
  const username = copy.dataset.handle.slice(1)
  try {
    await navigator.clipboard.writeText(username)
    response.textContent = 'Username copied. In Discord, go to Friends → Add Friend.'
  } catch {
    response.textContent = 'In Discord, go to Friends → Add Friend and enter ' + username + '.'
    const range = document.createRange()
    range.selectNodeContents(document.querySelector('#contact b'))
    range.setStart(document.querySelector('#contact b').firstChild, 1)
    window.getSelection().removeAllRanges()
    window.getSelection().addRange(range)
  }
}
