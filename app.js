/*
 * AURELIA // Music Vault
 *
 * To add a song: drop the audio + cover into the songs/ folder,
 * then add a line to the SONGS list below.
 *
 * Lyrics (optional): add  lyrics: 'songs/Name.txt'  (or .json) to a song.
 *   .txt  — plain text. [Verse] / [Chorus] lines become section headings,
 *           lines wrapped in (parentheses) are shown as translations.
 *   .json — a string, an array of lines, or { "lyrics": string | [lines] }.
 */
const SONGS = [
  { title: "Cute Villainess's Fiery Anthem", audio: "songs/Cute Villainess's Fiery Anthem.mp3", cover: "songs/Cute Villainess's Fiery Anthem.png", lyrics: "songs/Cute Villainess's Fiery Anthem.txt" },
  { title: 'Degenerate Grace',               audio: 'songs/Degenerate Grace.mp3',               cover: 'songs/Degenerate Grace.jpg',               lyrics: 'songs/Degenerate Grace.txt' },
  { title: 'Vicious Murlocks',               audio: 'songs/Vicious Murlocks.mp3',               cover: 'songs/Vicious Murlocks.jpg' },
  { title: 'Bow Before Your Queen',          audio: 'songs/Bow Before Your Queen.mp3',          cover: 'songs/Bow Before Your Queen.jpg',          lyrics: 'songs/Bow Before Your Queen.txt' },
  { title: 'Vibe Monster',                   audio: 'songs/Vibe Monster.mp3',                   cover: 'songs/Vibe Monster.jpg',                   lyrics: 'songs/Vibe Monster.txt' },
  { title: 'Begone Foul Vices',              audio: 'songs/Begone Foul Vices.mp3',              cover: 'songs/Begone Foul Vices.jpg',              lyrics: 'songs/Begone Foul Vices.txt' },
  { title: 'Code Brown',                     audio: 'songs/Code Brown.mp3',                     cover: 'songs/Code Brown.jpg',                     lyrics: 'songs/Code Brown.txt' },
  { title: 'Junky Without A Vice',           audio: 'songs/Junky Without A Vice.mp3',           cover: 'songs/Junky Without A Vice.jpg',           lyrics: 'songs/Junky Without A Vice.txt' },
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
  updateLyrics();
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

/* ---------- Lyrics ---------- */
const lyricsPanel = $('lyricsPanel');
const lyricsBody = $('lyricsBody');
const lyricsBtn = $('lyricsBtn');
const lyricsCache = new Map(); // path -> Promise<string>

function loadLyrics(path) {
  if (!lyricsCache.has(path)) {
    // Fetch the live file; fall back to the copy in lyrics.js (needed when opened from disk).
    const request = fetch(url(path))
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return path.toLowerCase().endsWith('.json') ? res.json().then(lyricsFromJson) : res.text();
      })
      .catch((err) => {
        const embedded = window.LYRICS?.[path];
        if (typeof embedded === 'string') return embedded;
        throw err;
      });
    request.catch(() => lyricsCache.delete(path)); // allow a retry later
    lyricsCache.set(path, request);
  }
  return lyricsCache.get(path);
}

// JSON may be a string, an array of lines, or { "lyrics": string | [lines] }
function lyricsFromJson(data) {
  if (data && typeof data === 'object' && !Array.isArray(data)) data = data.lyrics;
  if (Array.isArray(data)) return data.join('\n');
  if (typeof data === 'string') return data;
  throw new Error('unrecognised lyrics JSON');
}

function lyricsMessage(text) {
  const p = document.createElement('p');
  p.className = 'lyrics-message';
  p.textContent = text;
  lyricsBody.replaceChildren(p);
}

function renderLyrics(text) {
  const nodes = [];
  for (const raw of text.replace(/\r\n?/g, '\n').trim().split('\n')) {
    const line = raw.trim();
    const el = document.createElement('div');
    const section = line.match(/^\[(.+)\]$/);
    if (!line) {
      el.className = 'lyrics-gap';
    } else if (section) {
      el.className = 'lyrics-section';
      el.textContent = section[1];
    } else {
      el.className = /^\(.*\)$/.test(line) ? 'lyrics-line is-translation' : 'lyrics-line';
      el.textContent = line;
    }
    nodes.push(el);
  }
  lyricsBody.replaceChildren(...nodes);
  lyricsBody.scrollTop = 0;
}

// Sync the lyrics button + panel with the current song
function updateLyrics() {
  const song = SONGS[current];
  const open = !lyricsPanel.hidden;
  lyricsBtn.disabled = !song?.lyrics && !open;
  lyricsBtn.classList.toggle('is-on', open);
  lyricsBtn.setAttribute('aria-expanded', open);
  if (!open) return;

  $('lyricsTitle').textContent = song ? song.title : '';
  if (!song?.lyrics) return lyricsMessage('No lyrics for this song.');

  const path = song.lyrics;
  const stillCurrent = () => !lyricsPanel.hidden && SONGS[current]?.lyrics === path;
  lyricsMessage('Loading…');
  loadLyrics(path)
    .then((text) => stillCurrent() && renderLyrics(text))
    .catch((err) => stillCurrent() && lyricsMessage(`Couldn't load lyrics (${err.message}).`));
}

function setLyricsOpen(open) {
  lyricsPanel.hidden = !open;
  updateLyrics();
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

lyricsBtn.addEventListener('click', () => setLyricsOpen(lyricsPanel.hidden));
$('lyricsClose').addEventListener('click', () => setLyricsOpen(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !lyricsPanel.hidden) setLyricsOpen(false);
});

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
