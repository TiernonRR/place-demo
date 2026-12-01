const screen = document.querySelector('#screen');
const selected = document.querySelector('#selected');
const clips = document.querySelectorAll('.clip');

for (const clip of clips) {
  clip.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const title = clip.textContent.trim();
    if (clip.getAttribute('aria-current') !== 'true') {
      for (const other of clips) other.removeAttribute('aria-current');
      clip.setAttribute('aria-current', 'true');
      screen.poster = clip.dataset.poster;
      screen.src = clip.href;
      screen.setAttribute('aria-label', title + ', video with binaural audio');
      selected.textContent = title;
    }
    screen.play().catch(() => {});
  });
}

const players = document.querySelectorAll('video, audio');
for (const player of players) {
  player.addEventListener('play', () => {
    for (const other of players) if (other !== player) other.pause();
  });
}
