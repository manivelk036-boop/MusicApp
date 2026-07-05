/**
 * ============================================================
 * BeatFlow – script.js
 * Premium Music Streaming Application
 * ============================================================
 * Features: Play/Pause, Next/Prev, Shuffle, Repeat, Volume,
 *           Seek, AutoPlay, Favorites, Search, Filter,
 *           Sleep Timer, Keyboard Shortcuts, Mini Player,
 *           Toast Notifications, Media Session API,
 *           Theme Toggle, Scroll Reveal, Ripple Effects
 * ============================================================
 */

'use strict';

/* ===================== SONG DATABASE ===================== */
const SONGS = [
  {
    id: 1,
    title: 'Rowdy Baby',
    artist: 'Dhanush, Dhee',
    album: 'Maari 2',
    genre: 'Pop',
    year: 2018,
    coverImage: 'https://picsum.photos/seed/tamil1/400/400',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '4:44',
    durationSec: 284,
    liked: false,
    lyrics: '[Chorus]\nRowdy baby...\n'
  },
  {
    id: 2,
    title: 'Why This Kolaveri Di',
    artist: 'Dhanush, Anirudh',
    album: '3',
    genre: 'Pop',
    year: 2011,
    coverImage: 'https://picsum.photos/seed/tamil2/400/400',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '4:11',
    durationSec: 251,
    liked: true,
    lyrics: '[Chorus]\nWhy this kolaveri kolaveri kolaveri di\n'
  },
  {
    id: 3,
    title: 'Aalaporaan Thamizhan',
    artist: 'A.R. Rahman',
    album: 'Mersal',
    genre: 'Folk',
    year: 2017,
    coverImage: 'https://picsum.photos/seed/tamil3/400/400',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:48',
    durationSec: 348,
    liked: false,
    lyrics: '[Verse]\nAalaporaan Thamizhan...\n'
  },
  {
    id: 4,
    title: 'Vaathi Coming',
    artist: 'Anirudh Ravichander',
    album: 'Master',
    genre: 'Kuthu',
    year: 2021,
    coverImage: 'https://picsum.photos/seed/tamil4/400/400',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    duration: '3:18',
    durationSec: 198,
    liked: false,
    lyrics: '[Verse]\nVaathi coming othe...\n'
  },
  {
    id: 5,
    title: 'Hukum',
    artist: 'Anirudh Ravichander',
    album: 'Jailer',
    genre: 'Rock',
    year: 2023,
    coverImage: 'https://picsum.photos/seed/tamil5/400/400',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    duration: '3:27',
    durationSec: 207,
    liked: true,
    lyrics: '[Chorus]\nHukum! Tiger ka hukum...\n'
  },
  {
    id: 6,
    title: 'Arabic Kuthu',
    artist: 'Anirudh, Jonita',
    album: 'Beast',
    genre: 'Pop',
    year: 2022,
    coverImage: 'https://picsum.photos/seed/tamil6/400/400',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    duration: '4:39',
    durationSec: 279,
    liked: false,
    lyrics: '[Chorus]\nHalamithi Habibo...\n'
  },
  {
    id: 7,
    title: 'Enjoy Enjaami',
    artist: 'Dhee ft. Arivu',
    album: 'Enjoy Enjaami',
    genre: 'Indie',
    year: 2021,
    coverImage: 'https://picsum.photos/seed/tamil7/400/400',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    duration: '4:21',
    durationSec: 261,
    liked: false,
    lyrics: '[Chorus]\nEnjoy enjaami...\n'
  },
  {
    id: 8,
    title: 'Kaavaalaa',
    artist: 'Anirudh, Shilpa Rao',
    album: 'Jailer',
    genre: 'Dance',
    year: 2023,
    coverImage: 'https://picsum.photos/seed/tamil8/400/400',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    duration: '3:10',
    durationSec: 190,
    liked: false,
    lyrics: '[Chorus]\nKaavaalaa...\n'
  },
  {
    id: 9,
    title: 'Pathala Pathala',
    artist: 'Anirudh, Kamal Haasan',
    album: 'Vikram',
    genre: 'Folk',
    year: 2022,
    coverImage: 'https://picsum.photos/seed/tamil9/400/400',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    duration: '3:31',
    durationSec: 211,
    liked: false,
    lyrics: '[Chorus]\nPathala pathala...\n'
  },
  {
    id: 10,
    title: 'Vaseegara',
    artist: 'Bombay Jayashri',
    album: 'Minnale',
    genre: 'Romance',
    year: 2001,
    coverImage: 'https://picsum.photos/seed/tamil10/400/400',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    duration: '5:00',
    durationSec: 300,
    liked: true,
    lyrics: '[Chorus]\nVaseegara en nenjinikka...\n'
  }
];

/* ===================== STATE ===================== */
const state = {
  songs: [...SONGS],
  filtered: [...SONGS],
  currentIndex: 0,
  isPlaying: false,
  isShuffle: false,
  repeatMode: 'none',         // 'none' | 'all' | 'one'
  isMuted: false,
  prevVolume: 0.8,
  volume: 0.8,
  speedIndex: 2,              // index into SPEEDS
  sleepTimer: null,
  sleepRemaining: 0,
  recentlyPlayed: [],
  activeFilter: 'all',        // 'all' | 'liked' | 'recent'
  activeGenre: null,
  searchQuery: '',
  lyricsOpen: false,
  miniPlayerVisible: false,
  theme: 'dark'
};

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

/* ===================== DOM REFERENCES ===================== */
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

const audio            = $('audio-player');
const heroCover        = $('hero-cover');
const heroTitle        = $('hero-title');
const heroArtist       = $('hero-artist');
const heroAlbum        = $('hero-album');
const heroGenre        = $('hero-genre');
const heroYear         = $('hero-year');
const progressFill     = $('progress-fill');
const progressBuffered = $('progress-buffered');
const progressThumb    = $('progress-thumb');
const progressWrap     = $('progress-wrap');
const currentTimeEl    = $('current-time');
const remainingTimeEl  = $('remaining-time');
const playBtn          = $('play-btn');
const playIcon         = $('play-icon');
const prevBtn          = $('prev-btn');
const nextBtn          = $('next-btn');
const shuffleBtn       = $('shuffle-btn');
const repeatBtn        = $('repeat-btn');
const repeatIcon       = $('repeat-icon');
const muteBtn          = $('mute-btn');
const volumeIcon       = $('volume-icon');
const volumeSlider     = $('volume-slider');
const speedBtn         = $('speed-btn');
const speedLabel       = $('speed-label');
const favBtn           = $('fav-btn');
const favIcon          = $('fav-icon');
const lyricsBtn        = $('lyrics-btn');
const lyricsPanel      = $('lyrics-panel');
const lyricsContent    = $('lyrics-content');
const lyricsCloseBtn   = $('lyrics-close-btn');
const vinylDisc        = $('vinyl-disc');
const eqBars           = document.querySelector('.now-playing-badge .equalizer-bars');
const playlist         = $('playlist');
const playlistCount    = $('playlist-count');
const playlistHeading  = $('playlist-heading');
const skeletonLoader   = $('skeleton-loader');
const genreTags        = $('genre-tags');
const searchInput      = $('search-input');
const searchBar        = $('search-bar');
const searchToggleBtn  = $('search-toggle-btn');
const searchClose      = $('search-close');
const themeToggle      = $('theme-toggle');
const themeIcon        = $('theme-icon');
const sidebar          = $('sidebar');
const sidebarToggle    = $('sidebar-toggle');
const backToTop        = $('back-to-top');
const loadingScreen    = $('loading-screen');
const toastContainer   = $('toast-container');
const sleepSelect      = $('sleep-timer-select');
const sleepTimerBtn    = $('sleep-timer-btn');
const sleepStatus      = $('sleep-status');
const likedCount       = $('liked-count');
const recentCount      = $('recent-count');
const totalCount       = $('total-count');
const miniPlayer       = $('mini-player');
const miniCover        = $('mini-cover');
const miniTitle        = $('mini-title');
const miniArtist       = $('mini-artist');
const miniPlayIcon     = $('mini-play-icon');
const miniProgressFill = $('mini-progress-fill');
const miniPrev         = $('mini-prev');
const miniPlay         = $('mini-play');
const miniNext         = $('mini-next');
const miniClose        = $('mini-close');
const playAllBtn       = $('play-all-btn');
const shuffleAllBtn    = $('shuffle-all-btn');
const notifBtn         = $('notif-btn');
const heroBg           = $('hero-bg');

/* ===================== INIT ===================== */
window.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  // Build genre tags
  buildGenreTags();

  // Show skeleton then render playlist
  setTimeout(() => {
    skeletonLoader && (skeletonLoader.style.display = 'none');
    renderPlaylist();
  }, 900);

  // Set first song info without playing
  updateHeroInfo(SONGS[0]);
  updateMiniPlayer();

  // Volume
  audio.volume = state.volume;
  volumeSlider.value = state.volume;
  updateVolumeSlider();

  // Setup observers
  setupScrollObserver();
  setupScrollReveal();
  setupEventListeners();

  // Navbar scroll effect
  const navbar = $('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
    backToTop.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });

  // Update sidebar counts
  updateSidebarCounts();

  // Toast welcome
  setTimeout(() => {
    showToast('Welcome to BeatFlow! 🎵', 'info');
  }, 2800);
}

/* ===================== GENRE TAGS ===================== */
function buildGenreTags() {
  const genres = [...new Set(SONGS.map(s => s.genre))].sort();
  genreTags.innerHTML = '';
  genres.forEach(genre => {
    const btn = document.createElement('button');
    btn.className = 'genre-tag';
    btn.textContent = genre;
    btn.setAttribute('role', 'listitem');
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => filterByGenre(genre, btn));
    genreTags.appendChild(btn);
  });
}

function filterByGenre(genre, btn) {
  const allTags = genreTags.querySelectorAll('.genre-tag');
  if (state.activeGenre === genre) {
    // Deselect
    state.activeGenre = null;
    btn.classList.remove('active');
    btn.setAttribute('aria-pressed', 'false');
  } else {
    state.activeGenre = genre;
    allTags.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
  }
  applyFilters();
}

/* ===================== FILTER LOGIC ===================== */
function applyFilters() {
  let songs = [...SONGS];

  // Filter by type
  if (state.activeFilter === 'liked') {
    songs = songs.filter(s => s.liked);
  } else if (state.activeFilter === 'recent') {
    songs = state.recentlyPlayed.slice().reverse();
  }

  // Filter by genre
  if (state.activeGenre) {
    songs = songs.filter(s => s.genre === state.activeGenre);
  }

  // Filter by search
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    songs = songs.filter(s =>
      s.title.toLowerCase().includes(q) ||
      s.artist.toLowerCase().includes(q) ||
      s.album.toLowerCase().includes(q) ||
      s.genre.toLowerCase().includes(q)
    );
  }

  state.filtered = songs;
  renderPlaylist();
  updatePlaylistHeader();
}

function updatePlaylistHeader() {
  const labels = {
    all: 'All Songs',
    liked: 'Liked Songs',
    recent: 'Recently Played'
  };
  const label = state.activeGenre
    ? `${labels[state.activeFilter] || 'All Songs'} · ${state.activeGenre}`
    : (labels[state.activeFilter] || 'All Songs');
  playlistHeading.textContent = label;
  playlistCount.textContent = `${state.filtered.length} track${state.filtered.length !== 1 ? 's' : ''}`;
}

/* ===================== RENDER PLAYLIST ===================== */
function renderPlaylist() {
  // Remove existing song items (keep skeleton)
  const existing = playlist.querySelectorAll('.playlist-item');
  existing.forEach(el => el.remove());

  if (state.filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'playlist-empty fade-in';
    empty.innerHTML = `
      <div style="text-align:center; padding: 48px; color: var(--text-muted);">
        <i class="fa-solid fa-magnifying-glass" style="font-size:2rem; margin-bottom:12px; display:block; color:var(--accent-2); opacity:0.5;"></i>
        <p style="font-size:0.9rem;">No songs match your search.</p>
        <p style="font-size:0.78rem; margin-top:6px;">Try a different keyword or genre.</p>
      </div>`;
    playlist.appendChild(empty);
    playlistCount.textContent = '0 tracks';
    return;
  }

  state.filtered.forEach((song, idx) => {
    const item = createPlaylistItem(song, idx + 1);
    playlist.appendChild(item);
  });

  // Highlight current
  highlightCurrentSong();

  // Animate rows with stagger
  const items = playlist.querySelectorAll('.playlist-item');
  items.forEach((item, i) => {
    item.style.animationDelay = `${i * 30}ms`;
  });
}

function createPlaylistItem(song, num) {
  const item = document.createElement('div');
  item.className = 'playlist-item';
  item.setAttribute('role', 'listitem');
  item.setAttribute('data-song-id', song.id);
  item.setAttribute('aria-label', `${song.title} by ${song.artist}`);
  item.setAttribute('tabindex', '0');

  item.innerHTML = `
    <div class="col-num" aria-hidden="true">${num}</div>
    <div class="item-eq" aria-hidden="true">
      <span class="eq-bar b1"></span>
      <span class="eq-bar b2"></span>
      <span class="eq-bar b3"></span>
    </div>
    <img class="item-cover" src="${song.coverImage}" alt="${song.title} cover" loading="lazy" />
    <div class="item-info">
      <span class="item-title">${escapeHtml(song.title)}</span>
      <span class="item-artist-small">${escapeHtml(song.artist)}</span>
    </div>
    <span class="item-col artist-col">${escapeHtml(song.artist)}</span>
    <span class="item-col album">${escapeHtml(song.album)}</span>
    <span class="item-col genre">${escapeHtml(song.genre)}</span>
    <span class="item-dur">${song.duration}</span>
    <button class="item-like-btn ${song.liked ? 'liked' : ''}"
            data-song-id="${song.id}"
            aria-label="${song.liked ? 'Remove from favorites' : 'Add to favorites'}"
            aria-pressed="${song.liked}">
      <i class="${song.liked ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
    </button>
  `;

  // Click to play
  item.addEventListener('click', e => {
    if (e.target.closest('.item-like-btn')) return; // don't play when clicking like
    const globalIndex = SONGS.findIndex(s => s.id === song.id);
    playFromIndex(globalIndex);
    createRipple(e, item);
  });

  // Keyboard
  item.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const globalIndex = SONGS.findIndex(s => s.id === song.id);
      playFromIndex(globalIndex);
    }
  });

  // Like button
  const likeBtn = item.querySelector('.item-like-btn');
  likeBtn.addEventListener('click', e => {
    e.stopPropagation();
    toggleLike(song.id, likeBtn);
  });

  return item;
}

/* ===================== PLAYBACK ===================== */
function playFromIndex(globalIndex) {
  state.currentIndex = globalIndex;
  const song = SONGS[globalIndex];
  loadSong(song);
  playSong();
  addToRecent(song);
}

function loadSong(song) {
  // Update audio src (empty = demo, no actual audio files)
  if (song.audio) {
    audio.src = song.audio;
  } else {
    // Demo mode: no real audio
    audio.src = '';
  }

  updateHeroInfo(song);
  updateMiniPlayer();
  highlightCurrentSong();
  updateMediaSession(song);
  updateFavButton();

  // Dynamic hero background color based on cover
  updateHeroBgColor(song);
}

function updateHeroInfo(song) {
  heroCover.src = song.coverImage;
  heroCover.alt = `${song.title} album cover`;
  heroTitle.textContent = song.title;
  heroArtist.textContent = song.artist;
  heroAlbum.innerHTML = `<i class="fa-solid fa-compact-disc" aria-hidden="true"></i> ${escapeHtml(song.album)}`;
  heroGenre.innerHTML = `<i class="fa-solid fa-tag" aria-hidden="true"></i> ${escapeHtml(song.genre)}`;
  heroYear.innerHTML  = `<i class="fa-regular fa-calendar" aria-hidden="true"></i> ${song.year}`;
  document.title = `${song.title} · ${song.artist} – BeatFlow`;

  // Lyrics
  if (lyricsPanel && !lyricsPanel.hidden) {
    renderLyrics(song);
  }
}

function updateHeroBgColor(song) {
  // Rotate gradient angle based on song index for variety
  const hues = [260, 200, 280, 160, 320, 40, 180, 340, 220, 300];
  const hue = hues[song.id % hues.length];
  heroBg.style.background = `
    linear-gradient(180deg, hsla(${hue}, 70%, 30%, 0.2) 0%, transparent 70%)
  `;
}

function playSong() {
  if (audio.src && audio.src !== window.location.href) {
    audio.play().catch(() => {});
  }
  state.isPlaying = true;
  playIcon.className = 'fa-solid fa-pause';
  playBtn.setAttribute('aria-label', 'Pause');
  playBtn.classList.add('playing');
  miniPlayIcon.className = 'fa-solid fa-pause';
  vinylDisc.classList.add('spinning');
  eqBars && eqBars.classList.add('active');
  highlightCurrentSong();

  // Demo: simulate progress
  startDemoProgress();
}

function pauseSong() {
  audio.pause();
  state.isPlaying = false;
  playIcon.className = 'fa-solid fa-play';
  playBtn.setAttribute('aria-label', 'Play');
  playBtn.classList.remove('playing');
  miniPlayIcon.className = 'fa-solid fa-play';
  vinylDisc.classList.remove('spinning');
  eqBars && eqBars.classList.remove('active');

  // Update eq on playlist
  $$('.playlist-item.playing').forEach(el => el.classList.remove('is-playing'));

  stopDemoProgress();
}

function togglePlay() {
  if (state.isPlaying) {
    pauseSong();
  } else {
    // If no song has been loaded yet
    if (!state.isPlaying && heroTitle.textContent === '— Select a Song —') {
      playFromIndex(0);
      return;
    }
    playSong();
  }
}

/* ===================== DEMO PROGRESS ===================== */
let demoProgressInterval = null;
let demoCurrentSec = 0;

function startDemoProgress() {
  stopDemoProgress();
  const song = SONGS[state.currentIndex];
  demoProgressInterval = setInterval(() => {
    demoCurrentSec += 0.25;
    const dur = song.durationSec;
    if (demoCurrentSec >= dur) {
      demoCurrentSec = 0;
      handleSongEnd();
      return;
    }
    const pct = (demoCurrentSec / dur) * 100;
    updateProgressUI(demoCurrentSec, dur);
    // Simulate buffered slightly ahead
    const bufPct = Math.min(pct + 15, 100);
    progressBuffered.style.width = bufPct + '%';
    miniProgressFill.style.width = pct + '%';

    // Update progress thumb position
    progressThumb.style.left = pct + '%';
  }, 250);
}

function stopDemoProgress() {
  if (demoProgressInterval) {
    clearInterval(demoProgressInterval);
    demoProgressInterval = null;
  }
}

function updateProgressUI(current, duration) {
  const pct = duration ? (current / duration) * 100 : 0;
  progressFill.style.width  = pct + '%';
  progressThumb.style.left  = pct + '%';
  currentTimeEl.textContent  = formatTime(current);
  remainingTimeEl.textContent = '-' + formatTime(duration - current);
  progressWrap.setAttribute('aria-valuenow', Math.round(pct));
}

/* ===================== NAVIGATION ===================== */
function playNext() {
  if (state.isShuffle) {
    let rand;
    do { rand = Math.floor(Math.random() * SONGS.length); }
    while (rand === state.currentIndex && SONGS.length > 1);
    playFromIndex(rand);
  } else if (state.repeatMode === 'one') {
    demoCurrentSec = 0;
    playSong();
  } else {
    const next = (state.currentIndex + 1) % SONGS.length;
    playFromIndex(next);
  }
}

function playPrev() {
  // If more than 3 seconds in, restart current
  if (demoCurrentSec > 3) {
    demoCurrentSec = 0;
    updateProgressUI(0, SONGS[state.currentIndex].durationSec);
    if (state.isPlaying) startDemoProgress();
    return;
  }
  const prev = (state.currentIndex - 1 + SONGS.length) % SONGS.length;
  playFromIndex(prev);
}

function handleSongEnd() {
  stopDemoProgress();
  demoCurrentSec = 0;
  if (state.repeatMode === 'one') {
    playSong();
  } else if (state.repeatMode === 'all') {
    const next = (state.currentIndex + 1) % SONGS.length;
    playFromIndex(next);
  } else if (state.currentIndex < SONGS.length - 1) {
    // Auto-next
    const next = state.currentIndex + 1;
    playFromIndex(next);
  } else {
    // End of list
    pauseSong();
    demoCurrentSec = 0;
    updateProgressUI(0, SONGS[state.currentIndex].durationSec);
  }
}

/* ===================== SEEK ===================== */
function initSeek() {
  let isDragging = false;

  const seek = e => {
    const rect = progressWrap.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const pct = Math.max(0, Math.min(1, x / rect.width));
    const song = SONGS[state.currentIndex];
    demoCurrentSec = pct * song.durationSec;
    updateProgressUI(demoCurrentSec, song.durationSec);
    miniProgressFill.style.width = (pct * 100) + '%';
  };

  progressWrap.addEventListener('mousedown', e => { isDragging = true; seek(e); });
  progressWrap.addEventListener('touchstart', e => { isDragging = true; seek(e); }, { passive: true });
  document.addEventListener('mousemove', e => { if (isDragging) seek(e); });
  document.addEventListener('touchmove', e => { if (isDragging) seek(e); }, { passive: true });
  document.addEventListener('mouseup',  () => { isDragging = false; });
  document.addEventListener('touchend', () => { isDragging = false; });

  // Keyboard seek
  progressWrap.addEventListener('keydown', e => {
    const song = SONGS[state.currentIndex];
    if (!song) return;
    if (e.key === 'ArrowRight') { demoCurrentSec = Math.min(demoCurrentSec + 5, song.durationSec); updateProgressUI(demoCurrentSec, song.durationSec); }
    if (e.key === 'ArrowLeft')  { demoCurrentSec = Math.max(demoCurrentSec - 5, 0); updateProgressUI(demoCurrentSec, song.durationSec); }
  });
}

/* ===================== VOLUME ===================== */
function setVolume(val) {
  state.volume = val;
  audio.volume = val;
  volumeSlider.value = val;
  updateVolumeSlider();
  updateVolumeIcon(val);
}

function updateVolumeSlider() {
  const pct = state.volume * 100;
  volumeSlider.style.background = `linear-gradient(to right, var(--accent-2) 0%, var(--accent-2) ${pct}%, var(--bg-active) ${pct}%, var(--bg-active) 100%)`;
  volumeSlider.setAttribute('aria-valuenow', Math.round(pct));
}

function updateVolumeIcon(val) {
  if (val === 0 || state.isMuted) {
    volumeIcon.className = 'fa-solid fa-volume-xmark';
  } else if (val < 0.4) {
    volumeIcon.className = 'fa-solid fa-volume-low';
  } else {
    volumeIcon.className = 'fa-solid fa-volume-high';
  }
}

function toggleMute() {
  if (state.isMuted) {
    state.isMuted = false;
    setVolume(state.prevVolume || 0.8);
    muteBtn.setAttribute('aria-pressed', 'false');
    muteBtn.classList.remove('active');
  } else {
    state.prevVolume = state.volume;
    state.isMuted = true;
    setVolume(0);
    muteBtn.setAttribute('aria-pressed', 'true');
    muteBtn.classList.add('active');
    audio.volume = 0;
    updateVolumeIcon(0);
  }
}

/* ===================== SHUFFLE & REPEAT ===================== */
function toggleShuffle() {
  state.isShuffle = !state.isShuffle;
  shuffleBtn.classList.toggle('active', state.isShuffle);
  shuffleBtn.setAttribute('aria-pressed', String(state.isShuffle));
  showToast(state.isShuffle ? 'Shuffle: On 🔀' : 'Shuffle: Off', 'info');
}

function toggleRepeat() {
  const modes = ['none', 'all', 'one'];
  const idx = modes.indexOf(state.repeatMode);
  state.repeatMode = modes[(idx + 1) % modes.length];

  if (state.repeatMode === 'none') {
    repeatBtn.classList.remove('active');
    repeatIcon.className = 'fa-solid fa-repeat';
    repeatBtn.setAttribute('aria-label', 'Repeat: Off');
    showToast('Repeat: Off', 'info');
  } else if (state.repeatMode === 'all') {
    repeatBtn.classList.add('active');
    repeatIcon.className = 'fa-solid fa-repeat';
    repeatBtn.setAttribute('aria-label', 'Repeat: All');
    showToast('Repeat All 🔁', 'info');
  } else {
    repeatBtn.classList.add('active');
    repeatIcon.className = 'fa-solid fa-1';
    repeatBtn.setAttribute('aria-label', 'Repeat: One');
    showToast('Repeat One 🔂', 'info');
  }
}

/* ===================== PLAYBACK SPEED ===================== */
function cycleSpeed() {
  state.speedIndex = (state.speedIndex + 1) % SPEEDS.length;
  const speed = SPEEDS[state.speedIndex];
  audio.playbackRate = speed;
  speedLabel.textContent = speed + '×';
  showToast(`Speed: ${speed}×`, 'info');
}

/* ===================== FAVORITES ===================== */
function toggleLike(songId, btnEl) {
  const song = SONGS.find(s => s.id === songId);
  if (!song) return;
  song.liked = !song.liked;

  // Update button in playlist
  if (btnEl) {
    btnEl.classList.toggle('liked', song.liked);
    btnEl.setAttribute('aria-pressed', String(song.liked));
    btnEl.setAttribute('aria-label', song.liked ? 'Remove from favorites' : 'Add to favorites');
    btnEl.innerHTML = `<i class="${song.liked ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
  }

  showToast(song.liked ? `Added to Favorites ❤️` : `Removed from Favorites`, song.liked ? 'success' : 'info');
  updateFavButton();
  updateSidebarCounts();

  // If filtering by liked, re-render
  if (state.activeFilter === 'liked') applyFilters();
}

function updateFavButton() {
  const song = SONGS[state.currentIndex];
  if (!song) return;
  favBtn.classList.toggle('active', song.liked);
  favBtn.setAttribute('aria-pressed', String(song.liked));
  favIcon.className = song.liked ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
}

/* ===================== RECENTLY PLAYED ===================== */
function addToRecent(song) {
  // Remove if already exists
  state.recentlyPlayed = state.recentlyPlayed.filter(s => s.id !== song.id);
  state.recentlyPlayed.push(song);
  if (state.recentlyPlayed.length > 20) state.recentlyPlayed.shift();
  updateSidebarCounts();
  if (state.activeFilter === 'recent') applyFilters();
}

/* ===================== SIDEBAR COUNTS ===================== */
function updateSidebarCounts() {
  totalCount.textContent = SONGS.length;
  likedCount.textContent = SONGS.filter(s => s.liked).length;
  recentCount.textContent = state.recentlyPlayed.length;
}

/* ===================== HIGHLIGHT CURRENT SONG ===================== */
function highlightCurrentSong() {
  const song = SONGS[state.currentIndex];
  if (!song) return;

  $$('.playlist-item').forEach(el => {
    const id = parseInt(el.getAttribute('data-song-id'));
    const isActive = id === song.id;
    el.classList.toggle('playing', isActive);
    el.classList.toggle('is-playing', isActive && state.isPlaying);
    if (isActive && state.isPlaying) {
      el.querySelector('.item-eq') && el.querySelector('.item-eq .eq-bar') &&
        el.querySelectorAll('.item-eq .eq-bar').forEach(b => b.style.animationPlayState = 'running');
    } else {
      el.querySelectorAll && el.querySelectorAll('.item-eq .eq-bar').forEach(b => b.style.animationPlayState = 'paused');
    }
  });
}

/* ===================== LYRICS ===================== */
function toggleLyrics() {
  state.lyricsOpen = !state.lyricsOpen;
  lyricsPanel.hidden = !state.lyricsOpen;
  lyricsBtn.classList.toggle('active', state.lyricsOpen);
  lyricsBtn.setAttribute('aria-pressed', String(state.lyricsOpen));
  if (state.lyricsOpen) {
    renderLyrics(SONGS[state.currentIndex]);
    lyricsPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function renderLyrics(song) {
  if (!song || !song.lyrics) {
    lyricsContent.innerHTML = `
      <p class="lyrics-placeholder">
        <i class="fa-solid fa-music"></i><br/>
        Lyrics not available for this track.<br/>
        <small>Enjoy the music and feel every beat.</small>
      </p>`;
    return;
  }
  const html = song.lyrics
    .split('\n')
    .map(line => `<p class="lyrics-text">${escapeHtml(line) || '&nbsp;'}</p>`)
    .join('');
  lyricsContent.innerHTML = html;
}

/* ===================== SEARCH ===================== */
function handleSearch(query) {
  state.searchQuery = query.trim();
  applyFilters();
  if (state.searchQuery) {
    playlistHeading.textContent = `Search: "${state.searchQuery}"`;
  }
}

/* ===================== SIDEBAR TOGGLE ===================== */
function toggleSidebar() {
  const isMobile = window.innerWidth <= 768;
  if (isMobile) {
    sidebar.classList.toggle('open');
    sidebarToggle.setAttribute('aria-expanded', String(sidebar.classList.contains('open')));
    // Overlay
    let overlay = document.querySelector('.sidebar-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'sidebar-overlay';
      overlay.addEventListener('click', toggleSidebar);
      document.body.appendChild(overlay);
    }
    overlay.classList.toggle('visible', sidebar.classList.contains('open'));
  } else {
    sidebar.classList.toggle('collapsed');
    sidebarToggle.setAttribute('aria-expanded', String(!sidebar.classList.contains('collapsed')));
  }
}

/* ===================== MINI PLAYER ===================== */
function updateMiniPlayer() {
  const song = SONGS[state.currentIndex];
  if (!song) return;
  miniCover.src = song.coverImage;
  miniCover.alt = `${song.title} cover`;
  miniTitle.textContent = song.title;
  miniArtist.textContent = song.artist;
}

function showMiniPlayer() {
  state.miniPlayerVisible = true;
  miniPlayer.hidden = false;
}

function hideMiniPlayer() {
  state.miniPlayerVisible = false;
  miniPlayer.hidden = true;
}

/* ===================== SLEEP TIMER ===================== */
function startSleepTimer() {
  const minutes = parseInt(sleepSelect.value);
  if (state.sleepTimer) {
    clearInterval(state.sleepTimer);
    state.sleepTimer = null;
    sleepStatus.textContent = '';
    showToast('Sleep timer cancelled', 'info');
    sleepTimerBtn.innerHTML = '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
    return;
  }
  if (!minutes) { showToast('Please select a timer duration', 'warning'); return; }

  state.sleepRemaining = minutes * 60;
  showToast(`Sleep timer set for ${minutes} minutes 🌙`, 'success');
  sleepTimerBtn.innerHTML = '<i class="fa-solid fa-stop" aria-hidden="true"></i>';

  state.sleepTimer = setInterval(() => {
    state.sleepRemaining--;
    const m = Math.floor(state.sleepRemaining / 60);
    const s = state.sleepRemaining % 60;
    sleepStatus.textContent = `Stops in ${m}:${String(s).padStart(2, '0')}`;
    if (state.sleepRemaining <= 0) {
      clearInterval(state.sleepTimer);
      state.sleepTimer = null;
      pauseSong();
      sleepStatus.textContent = '';
      sleepTimerBtn.innerHTML = '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
      showToast('Sleep timer ended. Goodnight! 🌙', 'info');
    }
  }, 1000);
}

/* ===================== KEYBOARD SHORTCUTS ===================== */
function setupKeyboardShortcuts() {
  document.addEventListener('keydown', e => {
    // Skip if typing in an input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;

    switch (e.code) {
      case 'Space':
        e.preventDefault();
        togglePlay();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        playPrev();
        break;
      case 'ArrowRight':
        e.preventDefault();
        playNext();
        break;
      case 'ArrowUp':
        e.preventDefault();
        setVolume(Math.min(1, state.volume + 0.1));
        break;
      case 'ArrowDown':
        e.preventDefault();
        setVolume(Math.max(0, state.volume - 0.1));
        break;
      case 'KeyM':
        toggleMute();
        break;
      case 'KeyL':
        toggleLyrics();
        break;
      case 'KeyF':
        if (SONGS[state.currentIndex]) {
          toggleLike(SONGS[state.currentIndex].id);
          // Update hero fav button
          updateFavButton();
        }
        break;
    }
  });
}

/* ===================== MEDIA SESSION API ===================== */
function updateMediaSession(song) {
  if (!('mediaSession' in navigator)) return;
  navigator.mediaSession.metadata = new MediaMetadata({
    title: song.title,
    artist: song.artist,
    album: song.album,
    artwork: [{ src: song.coverImage, sizes: '400x400', type: 'image/jpeg' }]
  });
  navigator.mediaSession.setActionHandler('play',         () => { playSong(); });
  navigator.mediaSession.setActionHandler('pause',        () => { pauseSong(); });
  navigator.mediaSession.setActionHandler('nexttrack',    () => { playNext(); });
  navigator.mediaSession.setActionHandler('previoustrack',() => { playPrev(); });
}

/* ===================== TOAST NOTIFICATIONS ===================== */
function showToast(message, type = 'info', duration = 3000) {
  const icons = {
    success: 'fa-circle-check',
    info:    'fa-circle-info',
    warning: 'fa-triangle-exclamation',
    error:   'fa-circle-xmark'
  };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', 'alert');
  toast.innerHTML = `
    <span class="toast-icon"><i class="fa-solid ${icons[type] || icons.info}"></i></span>
    <span class="toast-message">${escapeHtml(message)}</span>
  `;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 350);
  }, duration);
}

/* ===================== RIPPLE EFFECT ===================== */
function createRipple(e, element) {
  const rect = element.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left - size / 2;
  const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top  - size / 2;
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
  element.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
}

/* ===================== THEME TOGGLE ===================== */
function toggleTheme() {
  const html = document.documentElement;
  if (state.theme === 'dark') {
    state.theme = 'light';
    html.setAttribute('data-theme', 'light');
    themeIcon.className = 'fa-solid fa-sun';
    showToast('Light mode activated ☀️', 'info');
  } else {
    state.theme = 'dark';
    html.setAttribute('data-theme', 'dark');
    themeIcon.className = 'fa-solid fa-moon';
    showToast('Dark mode activated 🌙', 'info');
  }
}

/* ===================== SCROLL REVEAL ===================== */
function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  $$('.reveal').forEach(el => observer.observe(el));
}

function setupScrollObserver() {
  // Observe playlist items as they come into view
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'none';
      }
    });
  }, { threshold: 0.05 });

  const observe = () => {
    $$('.playlist-item').forEach(el => io.observe(el));
  };

  // Re-observe after rendering
  const mutObs = new MutationObserver(observe);
  mutObs.observe(playlist, { childList: true });
}

/* ===================== BACK TO TOP ===================== */
function initBackToTop() {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ===================== UTILITIES ===================== */
function formatTime(sec) {
  if (isNaN(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ===================== EVENT LISTENERS ===================== */
function setupEventListeners() {
  // Play/Pause
  playBtn.addEventListener('click', e => { togglePlay(); createRipple(e, playBtn); });

  // Prev / Next
  prevBtn.addEventListener('click', () => playPrev());
  nextBtn.addEventListener('click', () => playNext());

  // Shuffle / Repeat
  shuffleBtn.addEventListener('click', toggleShuffle);
  repeatBtn.addEventListener('click', toggleRepeat);

  // Volume
  volumeSlider.addEventListener('input', e => {
    state.isMuted = false;
    muteBtn.classList.remove('active');
    muteBtn.setAttribute('aria-pressed', 'false');
    setVolume(parseFloat(e.target.value));
  });

  // Mute
  muteBtn.addEventListener('click', toggleMute);

  // Speed
  speedBtn.addEventListener('click', cycleSpeed);

  // Favorite (hero)
  favBtn.addEventListener('click', () => {
    const song = SONGS[state.currentIndex];
    if (song) toggleLike(song.id);
  });

  // Lyrics
  lyricsBtn.addEventListener('click', toggleLyrics);
  lyricsCloseBtn.addEventListener('click', toggleLyrics);

  // Search
  searchToggleBtn.addEventListener('click', () => {
    const isOpen = searchBar.classList.toggle('open');
    searchToggleBtn.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) { searchInput.focus(); }
    else { searchInput.value = ''; handleSearch(''); }
  });
  searchClose.addEventListener('click', () => {
    searchBar.classList.remove('open');
    searchInput.value = '';
    handleSearch('');
    searchToggleBtn.setAttribute('aria-expanded', 'false');
  });
  searchInput.addEventListener('input', e => handleSearch(e.target.value));
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      searchBar.classList.remove('open');
      searchInput.value = '';
      handleSearch('');
    }
  });

  // Theme
  themeToggle.addEventListener('click', toggleTheme);

  // Sidebar
  sidebarToggle.addEventListener('click', toggleSidebar);

  // Sleep Timer
  sleepTimerBtn.addEventListener('click', startSleepTimer);

  // Back to top
  initBackToTop();

  // Play All
  playAllBtn.addEventListener('click', () => {
    playFromIndex(0);
    showToast('Playing all songs 🎵', 'success');
  });

  // Shuffle All
  shuffleAllBtn.addEventListener('click', () => {
    state.isShuffle = true;
    shuffleBtn.classList.add('active');
    const rand = Math.floor(Math.random() * SONGS.length);
    playFromIndex(rand);
    showToast('Shuffle mode on! 🔀', 'success');
  });

  // Navbar links
  $$('#navbar .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Update active state
      $$('#navbar .nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      
      const section = link.getAttribute('data-section');
      
      // Reset sidebar filters UI
      $$('#sidebar .sidebar-item[data-filter]').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      $$('#genre-tags .genre-tag').forEach(t => { 
        t.classList.remove('active'); 
        t.setAttribute('aria-pressed', 'false'); 
      });
      state.activeGenre = null;

      // Map nav section to filters or behaviors
      switch (section) {
        case 'home':
        case 'trending': 
          state.activeFilter = 'all';
          const allBtn = $$('#sidebar .sidebar-item[data-filter="all"]')[0];
          if (allBtn) {
            allBtn.classList.add('active');
            allBtn.setAttribute('aria-pressed', 'true');
          }
          break;
        case 'discover': 
          state.activeFilter = 'all';
          state.isShuffle = true;
          shuffleBtn.classList.add('active');
          showToast('Discover mode: Shuffle On! 🔀', 'success');
          const dBtn = $$('#sidebar .sidebar-item[data-filter="all"]')[0];
          if (dBtn) {
             dBtn.classList.add('active');
             dBtn.setAttribute('aria-pressed', 'true');
          }
          break;
        case 'library':
          state.activeFilter = 'recent';
          const rBtn = $$('#sidebar .sidebar-item[data-filter="recent"]')[0];
          if (rBtn) {
             rBtn.classList.add('active');
             rBtn.setAttribute('aria-pressed', 'true');
          }
          break;
        case 'favorites':
          state.activeFilter = 'liked';
          const fBtn = $$('#sidebar .sidebar-item[data-filter="liked"]')[0];
          if (fBtn) {
            fBtn.classList.add('active');
            fBtn.setAttribute('aria-pressed', 'true');
          }
          break;
      }
      
      applyFilters();
      
      if (section === 'trending') {
        playlistHeading.textContent = "Trending Now";
      } else if (section === 'discover') {
        playlistHeading.textContent = "Discover New Music";
      } else if (section === 'library') {
        playlistHeading.textContent = "Your Library";
      }
    });
  });

  // Sidebar filter buttons
  $$('.sidebar-item[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.sidebar-item[data-filter]').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      state.activeFilter = btn.getAttribute('data-filter');
      state.activeGenre = null;
      $$('.genre-tag').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-pressed', 'false'); });
      applyFilters();
    });
  });

  // Notification bell
  if (notifBtn) {
    notifBtn.addEventListener('click', () => {
      showToast('No new notifications 🔔', 'info');
    });
  }

  // Mini player controls
  miniPlay.addEventListener('click', togglePlay);
  miniPrev.addEventListener('click', playPrev);
  miniNext.addEventListener('click', playNext);
  miniClose.addEventListener('click', hideMiniPlayer);

  // Show mini player on scroll past hero
  const heroSection = document.getElementById('hero');
  const miniObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      showMiniPlayer();
    } else {
      hideMiniPlayer();
    }
  }, { threshold: 0 });
  heroSection && miniObserver.observe(heroSection);

  // Audio events
  audio.addEventListener('ended', handleSongEnd);
  audio.addEventListener('timeupdate', () => {
    if (!audio.paused) {
      const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
      progressFill.style.width = pct + '%';
      progressThumb.style.left = pct + '%';
      miniProgressFill.style.width = pct + '%';
      updateProgressUI(audio.currentTime, audio.duration);
    }
  });

  // Seek
  initSeek();

  // Keyboard shortcuts
  setupKeyboardShortcuts();
}

/* ===================== LOADING COMPLETE ===================== */
window.addEventListener('load', () => {
  // Remove loading screen after animation
  setTimeout(() => {
    if (loadingScreen) {
      loadingScreen.style.display = 'none';
    }
  }, 3000);
});
