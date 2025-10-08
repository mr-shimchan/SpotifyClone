console.log("Welcome to My Spotify");

// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio('./Songs/On My Way.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myprogressbar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let coverArt = document.getElementById('coverArt');
const searchContainer = document.getElementById('searchContainer');
const searchInput = document.getElementById('searchInput');

let songs = [
    {songName: "On My Way", filePath: "./Songs/On My Way.mp3", coverPath: "./imgages/on-my-way.jpeg"},
    {songName: "Bas Tujhse Pyaar Ho", filePath: "./Songs/Bas Tujhse Pyaar Ho.mp3", coverPath: "./imgages/Bas Tujhse Pyaar Ho.jpeg"},
    {songName: "Believer", filePath: "./Songs/Believer.mp3", coverPath: "./imgages/Believer.jpeg"},
    {songName: "Baila Conmigo", filePath: "./Songs/Baila Conmigo.mp3", coverPath: "./imgages/Baila-Conmigo.jpeg"},
    {songName: "Hate Me", filePath: "./Songs/Hate Me.mp3", coverPath: "./imgages/Hate Me.jpeg"},
    {songName: "Tera Ghata", filePath: "./Songs/Tera Ghata.mp3", coverPath: "./imgages/Tera Ghata.jpeg"},
    {songName: "Let Me Down Slowly", filePath: "./Songs/Let Me Down Slowly.mp3", coverPath: "./imgages/Let Me Down Slowly.jpeg"},
    {songName: "Heat Waves", filePath: "./Songs/Heat Waves.mp3", coverPath: "./imgages/Heat Waves.jpeg"},
    {songName: "Bones", filePath: "./Songs/Bones.mp3", coverPath: "./imgages/Bones.jpeg"},
    {songName: "Fly Up", filePath: "./Songs/Fly Up.mp3", coverPath: "./imgages/Fly Up.jpeg"},
    {songName: "7 years", filePath: "./Songs/7 years.mp3", coverPath: "./imgages/7 years.jpeg"},
    {songName: "Die With A Smile", filePath: "./Songs/Die With A Smile.mp3", coverPath: "./imgages/Songs/Die With A Smile.jpeg"},
    {songName: "FAASLE", filePath: "./Songs/FAASLE.mp3", coverPath: "./imgages/FAASLE.jpeg"},
    {songName: "Give Me Some Sunshine", filePath: "./Songs/Give Me Some Sunshine.mp3", coverPath: "./imgages/Give Me Some Sunshine.jpeg"},
    {songName: "HUSN", filePath: "./Songs/HUSN.mp3", coverPath: "./imgages/HUSN.jpeg"},
    {songName: "Makudonarudo", filePath: "./Songs/Makudonarudo.mp3", coverPath: "./imgages/Makudonarudo.jpeg"},
    {songName: "Tu Hai Kahan", filePath: "./Songs/Tu Hai Kahan.mp3", coverPath: "./imgages/Tu Hai Kahan.jpeg"},
    {songName: "Shape of You", filePath: "./Songs/Shape of You.mp3", coverPath: "./imgages/Shape of You.jpeg"},
    {songName: "ily", filePath: "./Songs/ily.mp3", coverPath: "./imgages/ily.jpeg"},
    {songName: "MONEY", filePath: "./Songs/MONEY.mp3", coverPath: "./imgages/MONEY.jpeg"},
    {songName: "Unstoppable", filePath: "./Songs/Unstoppable.mp3", coverPath: "./imgages/Unstoppable.jpeg"},
    {songName: "Galliyan", filePath: "./Songs/Galliyan.mp3", coverPath: "./imgages/Galliyan.jpeg"},
    {songName: "Behti Hawa Sa Tha Woh", filePath: "./Songs/Behti Hawa Sa Tha Woh.mp3", coverPath: "./imgages/Behti Hawa Sa Tha Woh.jpeg"},
    {songName: "Ban Ja Rani", filePath: "./Songs/Ban Ja Rani.mp3", coverPath: "./imgages/Ban Ja Rani.jpeg"},
    {songName: "Khairiyat", filePath: "./Songs/Khairiyat.mp3", coverPath: "./imgages/Khairiyat.jpeg"},
    {songName: "Sunn Raha Hai", filePath: "./Songs/Sunn Raha Hai.mp3", coverPath: "./imgages/Sunn Raha Hai.jpeg"},
    {songName: "Jhak Maar Ke", filePath: "./Songs/Jhak Maar Ke.mp3", coverPath: "./imgages/Jhak Maar Ke.jpeg"},
    {songName: "Dheere Dheere", filePath: "./Songs/Dheere Dheere.mp3", coverPath: "./imgages/Dheere Dheere.jpeg"},
    {songName: "Ik Vaari Aa", filePath: "./Songs/Ik Vaari Aa.mp3", coverPath: "./imgages/Ik Vaari Aa.jpeg"},
    {songName: "Abhi Toh Party Shuru Hui Hai", filePath: "./Songs/Abhi Toh Party Shuru Hui Hai.mp3", coverPath: "./imgages/Abhi Toh Party Shuru Hui Hai .jpeg"},
    {songName: "Baby Nu Bass Pasand Hai", filePath: "./Songs/Baby Nu Bass Pasand Hai.mp3", coverPath: "./imgages/Baby Nu Bass Pasand Hai.jpeg"},
    {songName: "Backbone", filePath: "./Songs/Backbone.mp3", coverPath: "./imgages/Backbone.jpeg"},
    {songName: "Channa Mereya", filePath: "./Songs/Channa Mereya.mp3", coverPath: "./imgages/Channa Mereya.jpeg"},
    {songName: "Jo Bheji Thi Dua Wo Jak", filePath: "./Songs/Jo Bheji Thi Dua Wo Jak.mp3", coverPath: "./imgages/Jo Bheji Thi Dua Wo Jak.jpeg"},
    {songName: "Kabira", filePath: "./Songs/Kabira.mp3", coverPath: "./imgages/Kabira.jpeg"},
    {songName: "Khaab", filePath: "./Songs/Khaab.mp3", coverPath: "./imgages/Khaab.jpeg"},
    {songName: "Lonely", filePath: "./Songs/Lonely.mp3", coverPath: "./imgages/Lonely.jpeg"},
    {songName: "Main Hu", filePath: "./Songs/Main Hu.mp3", coverPath: "./imgages/Main Hu.jpeg"},
    {songName: "Pal", filePath: "./Songs/Pal.mp3", coverPath: "./imgages/Pal.jpeg"},
    {songName: "Shes On Fire", filePath: "./Songs/Shes On Fire.mp3", coverPath: "./imgages/Shes On Fire.jpeg"},
    {songName: "Tum Hi Ho", filePath: "./Songs/Tum Hi Ho.mp3", coverPath: "./imgages/Tum Hi Ho.jpeg"},
    {songName: "Ude Dil Befikre", filePath: "./Songs/Ude Dil Befikre.mp3", coverPath: "./imgages/Ude Dil Befikre.jpeg"},
    {songName: "Hurts So Good", filePath: "./Songs/Hurts So Good.mp3", coverPath: "./imgages/Hurts So Good.jpeg"},
    {songName: "i'm yours", filePath: "./Songs/i'm yours.mp3", coverPath: "./imgages/i'm yours.jpeg"},
    {songName: "Let Me Love You", filePath: "./Songs/Let Me Love You.mp3", coverPath: "./imgages/Let Me Love You.jpeg"},
    {songName: "Unholy", filePath: "./Songs/Unholy.mp3", coverPath: "./imgages/Unholy.jpeg"},    
    
]

// Set initial song name
masterSongName.innerText = songs[songIndex].songName;

// Progress bar fill helper
function updateProgressBarFill(percent){
    const p = Math.max(0, Math.min(100, Number(percent) || 0));
    if (myProgressBar && myProgressBar.style) {
        myProgressBar.style.background = `linear-gradient(to right, #1db954 ${p}%, #404040 ${p}%)`;
    }
}

// Cache card play buttons/icons to sync with master controls
const cardPlayButtons = Array.from(document.querySelectorAll('.card .play-button'));
const cardPlayIcons = cardPlayButtons.map(btn => btn.querySelector('i'));
const cards = Array.from(document.querySelectorAll('.card'));

// Map timer/seek/audio elements per card (aligned with DOM order)
const cardTimers = cards.map(card => {
    const currentEl = card.querySelector('.audio-timer .current-time') || card.querySelector('.audio-timer .timestamp');
    const durationEl = card.querySelector('.audio-timer .duration');
    const seekEl = card.querySelector('.audio-controls .seek-bar');
    const audioEl = card.querySelector('.play-button audio');
    return { currentEl, durationEl, seekEl, audioEl };
});

// Robust mapping between card index and songs[] index based on audio src filename
function extractFilenameFromSrc(src){
    try {
        const url = new URL(src, window.location.href);
        return decodeURIComponent(url.pathname.split('/').pop() || '');
    } catch (_) {
        const parts = (src || '').split('/');
        return decodeURIComponent(parts[parts.length - 1] || '');
    }
}

// Support duplicates by assigning indices in order (shift from list)
const filenameToSongIndices = new Map();
songs.forEach((s, idx) => {
    const name = extractFilenameFromSrc(s.filePath);
    const list = filenameToSongIndices.get(name) || [];
    list.push(idx);
    filenameToSongIndices.set(name, list);
});

const cardSongIndexMap = cards.map((card, idx) => {
    const { audioEl } = cardTimers[idx] || {};
    if (!audioEl) return -1;
    const fileName = extractFilenameFromSrc(audioEl.getAttribute('src') || audioEl.src || '');
    const list = filenameToSongIndices.get(fileName) || [];
    const assigned = list.length ? list.shift() : -1;
    filenameToSongIndices.set(fileName, list);
    return assigned;
});

function getCardIndexBySongIndex(targetSongIndex){
    return cardSongIndexMap.findIndex(si => si === targetSongIndex);
}

// Format seconds -> M:SS
function formatTime(totalSeconds){
    if (!isFinite(totalSeconds)) return '0:00';
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Initialize per-card durations from their own <audio> metadata
function initCardDurations(){
    cardTimers.forEach(({ durationEl, audioEl }) => {
        if (!audioEl || !durationEl) return;
        try {
            audioEl.preload = 'metadata';
            const setIfReady = () => {
                if (audioEl.duration && isFinite(audioEl.duration)) {
                    durationEl.textContent = formatTime(audioEl.duration);
                }
            };
            audioEl.addEventListener('loadedmetadata', setIfReady, { once: true });
            // Trigger load of metadata
            audioEl.load();
        } catch (_) {}
    });
}
initCardDurations();

// Sidebar nav activation + search toggle
const navLinks = Array.from(document.querySelectorAll('.sidebar nav a'));
function setActiveNav(label){
    navLinks.forEach(a => a.classList.remove('active'));
    const link = navLinks.find(a => a.textContent.trim().toLowerCase().includes(label));
    if (link) link.classList.add('active');
}

navLinks.forEach(a => {
    a.addEventListener('click', (e) => {
        const text = a.textContent.toLowerCase();
        if (text.includes('search')){
            e.preventDefault();
            setActiveNav('search');
            if (searchContainer) {
                searchContainer.style.display = '';
                searchInput && searchInput.focus();
            }
        } else {
            if (searchContainer) {
                searchContainer.style.display = 'none';
                if (searchInput) {
                    searchInput.value = '';
                    filterCards('');
                }
            }
            if (text.includes('home')) setActiveNav('home');
            if (text.includes('library')) setActiveNav('library');
        }
    })
});

// Live search filter
function getCardTitle(card){
    const title = card.querySelector('.card-title');
    const subtitle = card.querySelector('.card-text');
    return ((title?.textContent || '') + ' ' + (subtitle?.textContent || '')).toLowerCase();
}

function filterCards(query){
    const q = (query || '').toLowerCase().trim();
    cards.forEach(card => {
        const text = getCardTitle(card);
        const match = q === '' || text.includes(q);
        card.parentElement.style.display = match ? '' : 'none';
    });
}

searchInput && searchInput.addEventListener('input', () => filterCards(searchInput.value));

// Press Enter to play the first matching song; Esc to clear search
if (searchInput){
    searchInput.addEventListener('keydown', (e) => {
        const query = searchInput.value.trim();
        if (e.key === 'Enter'){
            if (query === '') return;
            // Find first match by text; fallback to first visible card
            let targetIndex = -1;
            for (let i = 0; i < cards.length; i++){
                const card = cards[i];
                const text = getCardTitle(card);
                const isVisible = card.parentElement.style.display !== 'none';
                if ((query && text.includes(query.toLowerCase())) || isVisible){
                    targetIndex = i;
                    break;
                }
            }
            if (targetIndex >= 0){
                loadAndPlaySong(targetIndex);
                cards[targetIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
        if (e.key === 'Escape'){
            searchInput.value = '';
            filterCards('');
        }
    });
}

function setMasterIcon(isPlaying) {
    if (isPlaying) {
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
    } else {
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
    }
}

function setGif(isPlaying) {
    gif.style.opacity = isPlaying ? 1 : 0;
}

function setCardIcons(activeSongIndex, isPlaying) {
    const activeCardIndex = getCardIndexBySongIndex(activeSongIndex);
    cardPlayIcons.forEach((iconEl, idx) => {
        iconEl.classList.remove('fa-play-circle','fa-pause-circle','fa-circle-play','fa-circle-pause','fas','fa-solid');
        if (idx === activeCardIndex && isPlaying) {
            iconEl.classList.add('fa-solid','fa-circle-pause');
        } else {
            iconEl.classList.add('fa-solid','fa-circle-play');
        }
    });
}

function loadAndPlaySong(indexToPlay) {
    songIndex = indexToPlay;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    if (coverArt) coverArt.src = songs[songIndex].coverPath;
    audioElement.currentTime = 0;
    updateProgressBarFill(0);
    audioElement.play();
    setMasterIcon(true);
    setGif(true);
    setCardIcons(songIndex, true);
    // Ensure active card duration displays actual duration once known
    audioElement.addEventListener('loadedmetadata', () => {
        const activeCardIndex = getCardIndexBySongIndex(songIndex);
        const timer = cardTimers[activeCardIndex];
        if (timer && timer.durationEl && isFinite(audioElement.duration)) {
            timer.durationEl.textContent = formatTime(audioElement.duration);
        }
    }, { once: true });
}

 
// Handle play/pause click
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        setMasterIcon(true);
        setGif(true);
        setCardIcons(songIndex, true);
    }
    else{
        audioElement.pause();
        setMasterIcon(false);
        setGif(false);
        setCardIcons(songIndex, false);
    }
})
// Listen to Events
audioElement.addEventListener('timeupdate', ()=>{ 
    // Update Seekbar
    if (audioElement.duration) {
        let progress = parseInt((audioElement.currentTime/audioElement.duration)* 100);
        myProgressBar.value = progress;
        updateProgressBarFill(progress);
        // Update active card timer and seek bar
        const activeCardIndex = getCardIndexBySongIndex(songIndex);
        const timer = cardTimers[activeCardIndex];
        if (timer) {
            if (timer.currentEl) timer.currentEl.textContent = formatTime(audioElement.currentTime);
            if (timer.durationEl && isFinite(audioElement.duration)) {
                timer.durationEl.textContent = formatTime(audioElement.duration);
            }
            if (timer.seekEl) timer.seekEl.value = progress;
        }
    }
})

myProgressBar.addEventListener('change', ()=>{
    if (audioElement.duration) {
        audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
    }
    updateProgressBarFill(myProgressBar.value);
})

// Allow seeking from card-level seek bars; if different song, switch to it first
cardTimers.forEach(({ seekEl }, idx) => {
    if (!seekEl) return;
    seekEl.addEventListener('input', () => {
        const targetPercent = Number(seekEl.value) || 0;
        const mappedSongIndex = cardSongIndexMap[idx] >= 0 ? cardSongIndexMap[idx] : idx;
        if (mappedSongIndex !== songIndex) {
            // Jump to that song and then seek
            loadAndPlaySong(mappedSongIndex);
            audioElement.addEventListener('loadedmetadata', () => {
                if (audioElement.duration) {
                    audioElement.currentTime = (targetPercent/100) * audioElement.duration;
                }
            }, { once: true });
        } else {
            if (audioElement.duration) {
                audioElement.currentTime = (targetPercent/100) * audioElement.duration;
            }
        }
    });
});

// Auto-play next song when current ends
audioElement.addEventListener('ended', () => {
    const nextIndex = (songIndex >= songs.length - 1) ? 0 : songIndex + 1;
    loadAndPlaySong(nextIndex);
});

// Removed per-item play handlers; using global controls only
// Add per-card play handlers to mirror bottom controls
cardPlayButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
        const mappedSongIndex = cardSongIndexMap[idx] >= 0 ? cardSongIndexMap[idx] : idx;
        const isSameSong = mappedSongIndex === songIndex;
        const isPlaying = !audioElement.paused && audioElement.currentTime > 0;

        if (isSameSong) {
            if (isPlaying) {
                audioElement.pause();
                setMasterIcon(false);
                setGif(false);
                setCardIcons(songIndex, false);
            } else {
                audioElement.play();
                setMasterIcon(true);
                setGif(true);
                setCardIcons(songIndex, true);
            }
        } else {
            loadAndPlaySong(mappedSongIndex);
        }
    });
});

document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex >= songs.length - 1){
        songIndex = 0;
    }
    else{
        songIndex += 1;
    }
    loadAndPlaySong(songIndex);

})

document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex<=0){
        songIndex = 0;
    }
    else{
        songIndex -= 1;
    }
    loadAndPlaySong(songIndex);
})