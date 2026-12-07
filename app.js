/*
 * AURELIA // Music Vault
 *
 * To add a song: drop the audio + cover into the songs/ folder,
 * then add a line to the SONGS list below.
 */
const SONGS = [
  { title: "Cute Villainess's Fiery Anthem", audio: "songs/Cute Villainess's Fiery Anthem.mp3", cover: "songs/Cute Villainess's Fiery Anthem.png" },
  { title: 'Degenerate Grace',               audio: 'songs/Degenerate Grace.mp3',               cover: 'songs/Degenerate Grace.jpg' },
  { title: 'Vicious Murlocks',               audio: 'songs/Vicious Murlocks.mp3',               cover: 'songs/Vicious Murlocks.jpg' },
];

const $ = (id) => document.getElementById(id);
const audio = $('audio');
const grid = $('songGrid');
const seek = $('seek');
const volume = $('volume');

let current = -1;   // index of the loaded song
const cards = [];

// Encode each path segment so spaces/apostrophes work everywhere
const url = (path) => path.split('/').map(encodeURIComponent).join('/');

function formatTime(sec) {
  if (!isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

/* ---------- Song grid ---------- */
function renderGrid() {
  SONGS.forEach((song, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'song-card';
    card.innerHTML = `
      <div class="cover-wrap">
        <img class="cover" loading="lazy" alt="">
        <span class="cover-play" aria-hidden="true">
          <svg class="i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          <svg class="i-pause" viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>
        </span>
      </div>
      <div class="song-info">
        <span class="song-title"></span>
        <span class="song-duration">--:--</span>
      </div>`;
    card.querySelector('.cover').src = url(song.cover);
    card.querySelector('.cover').alt = `${song.title} cover art`;
    card.querySelector('.song-title').textContent = song.title;
    card.setAttribute('aria-label', `Play ${song.title}`);
    card.addEventListener('click', () => (i === current ? togglePlay() : playSong(i)));

    // Read the real duration from the file
    const probe = new Audio();
    probe.preload = 'metadata';
    probe.src = url(song.audio);
    probe.addEventListener('loadedmetadata', () => {
      card.querySelector('.song-duration').textContent = formatTime(probe.duration);
    });

    grid.appendChild(card);
    cards.push(card);
  });
}

/* ---------- Playback ---------- */
function playSong(i) {
  current = (i + SONGS.length) % SONGS.length;
  const song = SONGS[current];

  audio.src = url(song.audio);
  audio.play().catch((err) => {
    if (err.name !== 'AbortError') showError(`Couldn't play: ${err.message}`);
  });

  $('playerTitle').textContent = song.title;
  $('playerCover').src = url(song.cover);
  $('playerCover').hidden = false;

  const dl = $('downloadBtn');
  dl.href = url(song.audio);
  dl.setAttribute('download', song.audio.split('/').pop());
  dl.classList.remove('is-disabled');

  document.title = `${song.title} // AURELIA`;
  updateUI();
}

function togglePlay() {
  if (current === -1) return playSong(0);
  if (audio.paused) audio.play().catch((err) => showError(`Couldn't play: ${err.message}`));
  else audio.pause();
}

function showError(msg) {
  console.error(msg);
  $('playerTitle').textContent = msg;
}

function updateUI() {
  const playing = !audio.paused;
  $('playBtn').classList.toggle('is-playing', playing);
  $('playBtn').setAttribute('aria-label', playing ? 'Pause' : 'Play');
  cards.forEach((card, i) => {
    card.classList.toggle('is-active', i === current);
    card.classList.toggle('is-playing', i === current && playing);
  });
}

function setRangeFill(input) {
  const pct = ((input.value - input.min) / (input.max - input.min)) * 100;
  input.style.setProperty('--fill', `${pct}%`);
}

/* ---------- Events ---------- */
$('playBtn').addEventListener('click', togglePlay);
$('prevBtn').addEventListener('click', () => {
  if (audio.currentTime > 3) audio.currentTime = 0;
  else playSong(current - 1);
});
$('nextBtn').addEventListener('click', () => playSong(current + 1));

// Auto replay: loop the current track instead of advancing (remembered between visits)
function setRepeat(on) {
  audio.loop = on;
  const btn = $('repeatBtn');
  btn.classList.toggle('is-on', on);
  btn.setAttribute('aria-pressed', on);
  btn.title = `Auto replay: ${on ? 'on' : 'off'}`;
  try { localStorage.setItem('autoReplay', on ? '1' : '0'); } catch {}
}
$('repeatBtn').addEventListener('click', () => setRepeat(!audio.loop));

audio.addEventListener('play', updateUI);
audio.addEventListener('pause', updateUI);
audio.addEventListener('ended', () => playSong(current + 1));
audio.addEventListener('error', () => {
  if (current !== -1) showError(`Couldn't load "${SONGS[current].audio}" (error ${audio.error?.code})`);
});
audio.addEventListener('loadedmetadata', () => {
  $('duration').textContent = formatTime(audio.duration);
});
audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  seek.value = (audio.currentTime / audio.duration) * 100;
  setRangeFill(seek);
  $('currentTime').textContent = formatTime(audio.currentTime);
});

seek.addEventListener('input', () => {
  if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
  setRangeFill(seek);
});

volume.addEventListener('input', () => {
  audio.volume = volume.value;
  setRangeFill(volume);
});

// Spacebar = play/pause (focused buttons/sliders keep their normal behaviour)
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !['INPUT', 'BUTTON', 'A'].includes(e.target.tagName)) {
    e.preventDefault();
    togglePlay();
  }
});

/* ---------- Init ---------- */
audio.volume = volume.value;
try { setRepeat(localStorage.getItem('autoReplay') === '1'); } catch { setRepeat(false); }
setRangeFill(volume);
setRangeFill(seek);
renderGrid();
