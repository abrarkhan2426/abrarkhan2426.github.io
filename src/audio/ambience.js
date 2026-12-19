// Background song (replaces the synthesised garden ambience)
let song = null

function getSong() {
  if (!song) {
    song = new Audio(`${import.meta.env.BASE_URL}music/bg.mp3`)
    song.loop = true
    song.volume = 0.6
  }
  return song
}

let fadeTimer = null
function fadeTo(target, done) {
  const a = getSong()
  clearInterval(fadeTimer)
  fadeTimer = setInterval(() => {
    const step = 0.04
    if (Math.abs(a.volume - target) <= step) {
      a.volume = target
      clearInterval(fadeTimer)
      if (done) done()
    } else {
      a.volume += a.volume < target ? step : -step
    }
  }, 50)
}

export function setAmbience(on) {
  const a = getSong()
  if (on) {
    a.volume = Math.min(a.volume, 0.05)
    a.play().catch(() => {})
    fadeTo(0.6)
  } else {
    fadeTo(0, () => a.pause())
  }
}