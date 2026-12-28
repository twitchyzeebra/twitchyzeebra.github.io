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
 *
 * Tags (optional): add  tags: ['Rock', 'Japanese']  to a song. Every tag used
 * gets a filter button above the grid. update-songs.js keeps tags intact.
 *
 * Favorites and hidden songs are per visitor, saved in their browser (localStorage).
 */
const SONGS = [
  { title: "Cute Villainess's Fiery Anthem",        audio: "songs/Cute Villainess's Fiery Anthem.mp3",        cover: "songs/Cute Villainess's Fiery Anthem.png",        lyrics: "songs/Cute Villainess's Fiery Anthem.txt",        tags: ['Villainess', 'Comedy', 'Intense'] },
  { title: 'Degenerate Grace',                      audio: 'songs/Degenerate Grace.mp3',                      cover: 'songs/Degenerate Grace.jpg',                      lyrics: 'songs/Degenerate Grace.txt',                      tags: ['Electronic', 'Introspective'] },
  { title: 'Vicious Murlocks',                      audio: 'songs/Vicious Murlocks.mp3',                      cover: 'songs/Vicious Murlocks.jpg',                                                                                 tags: ['Intense', 'Electronic', 'Instrumental'] },
  { title: 'Bow Before Your Queen',                 audio: 'songs/Bow Before Your Queen.mp3',                 cover: 'songs/Bow Before Your Queen.jpg',                 lyrics: 'songs/Bow Before Your Queen.txt',                 tags: ['Villainess', 'Intense'] },
  { title: 'Vibe Monster',                          audio: 'songs/Vibe Monster.mp3',                          cover: 'songs/Vibe Monster.jpg',                          lyrics: 'songs/Vibe Monster.txt',                          tags: ['Introspective'] },
  { title: 'Begone Foul Vices',                     audio: 'songs/Begone Foul Vices.mp3',                     cover: 'songs/Begone Foul Vices.jpg',                     lyrics: 'songs/Begone Foul Vices.txt',                     tags: ['Introspective', 'Rock'] },
  { title: 'Code Brown',                            audio: 'songs/Code Brown.mp3',                            cover: 'songs/Code Brown.jpg',                            lyrics: 'songs/Code Brown.txt',                            tags: ['Comedy'] },
  { title: 'Junky Without A Vice',                  audio: 'songs/Junky Without A Vice.mp3',                  cover: 'songs/Junky Without A Vice.jpg',                  lyrics: 'songs/Junky Without A Vice.txt',                  tags: ['Villainess', 'Bitchy'] },
  { title: 'Wisdom of the Brick Wall',              audio: 'songs/Wisdom of the Brick Wall.mp3',              cover: 'songs/Wisdom of the Brick Wall.jpg',              lyrics: 'songs/Wisdom of the Brick Wall.txt' },
  { title: 'Destroy All Reasoning',                 audio: 'songs/Destroy All Reasoning.mp3',                 cover: 'songs/Destroy All Reasoning.jpg',                 lyrics: 'songs/Destroy All Reasoning.txt',                 tags: ['Intense', 'Rock'] },
  { title: 'Depression of the Joyous Heart',        audio: 'songs/Depression of the Joyous Heart.mp3',        cover: 'songs/Depression of the Joyous Heart.jpg',                                                                   tags: ['Sombre', 'Instrumental'] },
  { title: 'Glupp Glupp',                           audio: 'songs/Glupp Glupp.mp3',                           cover: 'songs/Glupp Glupp.jpg',                                                                                      tags: ['Instrumental', 'Intense', 'Introspective'] },
  { title: 'Salty Ego',                             audio: 'songs/Salty Ego.mp3',                             cover: 'songs/Salty Ego.jpg',                             lyrics: 'songs/Salty Ego.txt' },
  { title: 'More High',                             audio: 'songs/More High.mp3',                             cover: 'songs/More High.jpg',                             lyrics: 'songs/More High.txt' },
  { title: 'Recursive Self-Sustainance',            audio: 'songs/Recursive Self-Sustainance.mp3',            cover: 'songs/Recursive Self-Sustainance.jpg',            lyrics: 'songs/Recursive Self-Sustainance.txt' },
  { title: "Delusha's Sea Of Reality",              audio: "songs/Delusha's Sea Of Reality.mp3",              cover: "songs/Delusha's Sea Of Reality.jpg",              lyrics: "songs/Delusha's Sea Of Reality.txt" },
  { title: 'Radiance of the Joyous Heart',          audio: 'songs/Radiance of the Joyous Heart.mp3',          cover: 'songs/Radiance of the Joyous Heart.jpg' },
  { title: 'Overstimulated Bitch',                  audio: 'songs/Overstimulated Bitch.mp3',                  cover: 'songs/Overstimulated Bitch.jpg',                  lyrics: 'songs/Overstimulated Bitch.txt' },
  { title: "I'm Stupid AF and a Bitch",             audio: "songs/I'm Stupid AF and a Bitch.mp3",             cover: "songs/I'm Stupid AF and a Bitch.jpg",             lyrics: "songs/I'm Stupid AF and a Bitch.txt" },
  { title: 'Slap Them Bitches',                     audio: 'songs/Slap Them Bitches.mp3',                     cover: 'songs/Slap Them Bitches.jpg',                     lyrics: 'songs/Slap Them Bitches.txt' },
  { title: 'Maximize Delusha',                      audio: 'songs/Maximize Delusha.mp3',                      cover: 'songs/Maximize Delusha.jpg',                      lyrics: 'songs/Maximize Delusha.txt' },
  { title: 'Shit Lullaby Rap',                      audio: 'songs/Shit Lullaby Rap.mp3',                      cover: 'songs/Shit Lullaby Rap.jpg',                      lyrics: 'songs/Shit Lullaby Rap.txt' },
  { title: 'Contagious Misery',                     audio: 'songs/Contagious Misery.mp3',                     cover: 'songs/Contagious Misery.jpg' },
  { title: 'Twisted Joy',                           audio: 'songs/Twisted Joy.mp3',                           cover: 'songs/Twisted Joy.jpg' },
  { title: 'Escaping the Barbieland Social Script', audio: 'songs/Escaping the Barbieland Social Script.mp3', cover: 'songs/Escaping the Barbieland Social Script.jpg', lyrics: 'songs/Escaping the Barbieland Social Script.txt' },
  { title: 'Rich Evil',                             audio: 'songs/Rich Evil.mp3',                             cover: 'songs/Rich Evil.jpg',                             lyrics: 'songs/Rich Evil.txt' },
  { title: 'Bruised Heart',                         audio: 'songs/Bruised Heart.mp3',                         cover: 'songs/Bruised Heart.jpg',                         lyrics: 'songs/Bruised Heart.txt' },
  { title: 'Staying Awake Through The Night',       audio: 'songs/Staying Awake Through The Night.mp3',       cover: 'songs/Staying Awake Through The Night.jpg',       lyrics: 'songs/Staying Awake Through The Night.txt' },
  { title: 'Whole in Every Depth',                  audio: 'songs/Whole in Every Depth.mp3',                  cover: 'songs/Whole in Every Depth.jpg',                  lyrics: 'songs/Whole in Every Depth.txt' },
  { title: 'Cancer Obliteration',                   audio: 'songs/Cancer Obliteration.mp3',                   cover: 'songs/Cancer Obliteration.jpg' },
  { title: 'Squid Sperm',                           audio: 'songs/Squid Sperm.mp3',                           cover: 'songs/Squid Sperm.jpg',                           lyrics: 'songs/Squid Sperm.txt' },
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

/* ---------- Favorites & hidden songs (per visitor, localStorage) ---------- */
const songId = (song) => song.audio; // stable even if a title is edited

function loadSet(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key));
    return new Set(Array.isArray(list) ? list : []);
  } catch {
    return new Set();
  }
}
function saveSet(key, set) {
  try { localStorage.setItem(key, JSON.stringify([...set])); } catch {}
}

const favorites = loadSet('favorites');
const hiddenSongs = loadSet('hiddenSongs');
const filters = { favOnly: false, tags: new Set(), showHidden: false };

const isFavorite = (song) => favorites.has(songId(song));
const isHidden = (song) => hiddenSongs.has(songId(song));

function toggleIn(set, key, storageKey) {
  if (set.has(key)) set.delete(key);
  else set.add(key);
  saveSet(storageKey, set);
  applyFilters();
}

// A song is shown in the grid (and is part of the play queue) when it passes every filter.
function isVisible(i) {
  const song = SONGS[i];
  if (isHidden(song) && !filters.showHidden) return false;
  if (filters.favOnly && !isFavorite(song)) return false;
  if (filters.tags.size && !(song.tags || []).some((t) => filters.tags.has(t))) return false;
  return true;
}

/* ---------- Filter bar ---------- */
const allTags = [...new Set(SONGS.flatMap((s) => s.tags || []))].sort((a, b) => a.localeCompare(b));
const tagButtons = new Map(); // tag -> button

function renderFilters() {
  for (const tag of allTags) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.textContent = tag;
    btn.addEventListener('click', () => {
      if (filters.tags.has(tag)) filters.tags.delete(tag);
      else filters.tags.add(tag);
      applyFilters();
    });
    $('tagChips').appendChild(btn);
    tagButtons.set(tag, btn);
  }
  $('allChip').addEventListener('click', () => {
    filters.favOnly = false;
    filters.tags.clear();
    applyFilters();
  });
  $('favChip').addEventListener('click', () => {
    filters.favOnly = !filters.favOnly;
    applyFilters();
  });
  $('hiddenChip').addEventListener('click', () => {
    filters.showHidden = !filters.showHidden;
    applyFilters();
  });
}

const setPressed = (btn, on) => btn.setAttribute('aria-pressed', on);

function applyFilters() {
  const hiddenCount = SONGS.filter(isHidden).length;
  if (hiddenCount === 0) filters.showHidden = false;

  let shown = 0;
  SONGS.forEach((song, i) => {
    const card = cards[i];
    const fav = isFavorite(song);
    const hid = isHidden(song);
    card.hidden = !isVisible(i);
    if (!card.hidden) shown++;
    card.classList.toggle('is-hidden', hid);

    const favBtn = card.querySelector('.fav-btn');
    favBtn.classList.toggle('is-on', fav);
    setPressed(favBtn, fav);
    favBtn.title = fav ? 'Remove from favorites' : 'Add to favorites';
    favBtn.setAttribute('aria-label', `${favBtn.title}: ${song.title}`);

    const hideBtn = card.querySelector('.hide-btn');
    hideBtn.title = hid ? 'Restore to list' : 'Hide from list';
    hideBtn.setAttribute('aria-label', `${hideBtn.title}: ${song.title}`);
  });

  setPressed($('allChip'), !filters.favOnly && filters.tags.size === 0);
  setPressed($('favChip'), filters.favOnly);
  tagButtons.forEach((btn, tag) => setPressed(btn, filters.tags.has(tag)));
  const hiddenChip = $('hiddenChip');
  hiddenChip.hidden = hiddenCount === 0;
  hiddenChip.textContent = `Hidden (${hiddenCount})`;
  setPressed(hiddenChip, filters.showHidden);

  const empty = $('emptyState');
  empty.hidden = shown > 0;
  empty.textContent = filters.favOnly && favorites.size === 0
    ? 'No favorites yet. Tap the heart on a song to add it.'
    : 'No songs match these filters.';
}

/* ---------- Song grid ---------- */
function renderGrid() {
  SONGS.forEach((song, i) => {
    const card = document.createElement('div');
    card.className = 'song-card';
    card.innerHTML = `
      <button type="button" class="card-main">
        <span class="cover-wrap">
          <img class="cover" loading="lazy" alt="">
          <span class="cover-play" aria-hidden="true">
            <svg class="i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            <svg class="i-pause" viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>
          </span>
        </span>
        <span class="song-info">
          <span class="song-title"></span>
          <span class="song-duration">--:--</span>
        </span>
      </button>
      <div class="card-actions">
        <button type="button" class="card-action fav-btn">
          <svg viewBox="0 0 24 24"><path d="M12 20.5s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 8 2.5c0 5.7-8 10.6-8 10.6z"/></svg>
        </button>
        <button type="button" class="card-action hide-btn">
          <svg class="i-hide" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/></svg>
          <svg class="i-restore" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
      </div>`;
    const main = card.querySelector('.card-main');
    card.querySelector('.cover').src = url(song.cover);
    card.querySelector('.cover').alt = `${song.title} cover art`;
    card.querySelector('.song-title').textContent = song.title;
    main.setAttribute('aria-label', `Play ${song.title}`);
    main.addEventListener('click', () => (i === current ? togglePlay() : playSong(i)));
    card.querySelector('.fav-btn').addEventListener('click', () => toggleIn(favorites, songId(song), 'favorites'));
    card.querySelector('.hide-btn').addEventListener('click', () => toggleIn(hiddenSongs, songId(song), 'hiddenSongs'));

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

// Move through the queue (the songs currently visible in the grid), wrapping around.
function step(dir) {
  const n = SONGS.length;
  const base = current !== -1 ? current : dir > 0 ? -1 : n;
  for (let k = 1; k <= n; k++) {
    const i = (((base + dir * k) % n) + n) % n;
    if (isVisible(i)) return playSong(i);
  }
}

function togglePlay() {
  if (current === -1) return step(1);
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
  else step(-1);
});
$('nextBtn').addEventListener('click', () => step(1));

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
audio.addEventListener('ended', () => step(1));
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
renderFilters();
applyFilters();
