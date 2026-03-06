// client-side logic for dashboard audio player

let audio = new Audio();
curSongs = (songs) || [];
playlists = (playlists) || [];
let currentIndex = 0;

function formatTime(seconds) {
    if (isNaN(seconds)) return '00:00';
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

document.getElementById("homeIcon").addEventListener("click", () => {
    // console.log("home clicked")
    populateList(songs)
})

function populateList(filteredSongs) {
    const listData = filteredSongs || songs;
    curSongs = listData;
    const ol = document.querySelector('.songs ol');
    ol.innerHTML = '';
    listData.forEach((song, idx) => {
        const li = document.createElement('li');
        li.textContent = song.title.split(" ").slice(0, 6).join(' ');
        li.dataset.index = idx;
        li.addEventListener('click', () => {
            currentIndex = curSongs.indexOf(song);
            // console.log(currentIndex)
            loadCurrent();
            playAudio();
        });
        ol.appendChild(li);
    });
}

function loadCurrent() {
    const s = curSongs[currentIndex];
    if (!s) return;
    audio.src = s.url;
    document.querySelector('.songName').textContent = `${s.title}${s.artist ? ' – ' + s.artist : ''}`;
}

function playAudio() {
    audio.play().catch((e) => console.error('play error', e));
    document.getElementById('play').style.display = 'none';
    document.getElementById('pause').style.display = 'inline';
}

function pauseAudio() {
    audio.pause();
    document.getElementById('pause').style.display = 'none';
    document.getElementById('play').style.display = 'inline';
}

function prevTrack() {
    if (currentIndex > 0) {
        currentIndex -= 1;
        loadCurrent();
        playAudio();
    }
}

function nextTrack() {
    if (currentIndex < curSongs.length - 1) {
        currentIndex += 1;
        loadCurrent();
        playAudio();
    }
}

// update progress bar/time
audio.addEventListener('timeupdate', () => {
    const circle = document.querySelector('.circle');
    const per = (audio.currentTime / audio.duration) * 100;
    circle.style.left = per + '%';
    document.querySelector('.time').textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
});

// seek
const seekbar = document.querySelector('.seekbar');
if (seekbar) {
    seekbar.addEventListener('click', (e) => {
        const r = e.target.getBoundingClientRect();
        const per = (e.clientX - r.left) / r.width;
        audio.currentTime = per * audio.duration;
    });
}

// control buttons
document.getElementById('play').addEventListener('click', playAudio);
document.getElementById('pause').addEventListener('click', pauseAudio);
document.getElementById('prev').addEventListener('click', prevTrack);
document.getElementById('next').addEventListener('click', nextTrack);

// volume
const volBar = document.getElementById('songvol');
if (volBar) {
    volBar.addEventListener('input', (e) => {
        audio.volume = e.target.value;
    });
}

// keyboard space toggle
document.body.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && audio.src) {
        e.preventDefault();
        if (audio.paused) playAudio(); else pauseAudio();
    }
});

// sidebar toggle
let a = document.querySelector('.left');
document.getElementById('ham').addEventListener('click', () => a.classList.add('show'));
document.getElementById('cross').addEventListener('click', () => a.classList.remove('show'));

// search box element in the floating container
const searchBox = document.getElementById('searchBox');
const searchIcon = document.getElementById('searchIcon');
const searchContainer = document.getElementById('searchContainer');

// toggle visibility when the icon is clicked
if (searchIcon && searchContainer) {
    searchIcon.addEventListener('click', () => {
        searchContainer.classList.toggle('active');
        if (searchContainer.classList.contains('active')) {
            searchBox && searchBox.focus();
        }
    });
    // close if user clicks outside the container
    // document.addEventListener('click', (e) => {
    //     if (searchContainer.classList.contains('active') && !searchContainer.contains(e.target) && e.target !== searchIcon) {
    //         searchContainer.classList.remove('active');
    //     }
    // });
}

if (searchBox) {
    searchBox.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = curSongs.filter(s => s.title.toLowerCase().includes(term) || (s.artist || '').toLowerCase().includes(term));
        populateList(filtered);
    });
    // optionally close when pressing escape
    searchBox.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchContainer && searchContainer.classList.remove('active');
            searchBox.blur();
        }
    });
}

// playlist creation modal
const playlistModal = document.getElementById('playlistModal');
const createPlaylistBtn = document.getElementById('createPlaylistBtn');
const closePlaylistModal = document.getElementById('closePlaylistModal');
const playlistForm = document.getElementById('playlistForm');
const songCheckboxes = document.getElementById('songCheckboxes');

function openPlaylistModal() {
    // populate checkboxes
    songCheckboxes.innerHTML = '';
    curSongs.forEach((s, idx) => {
        const id = `song-check-${idx}`;
        const wrapper = document.createElement('div');
        wrapper.className = 'checkbox-item';
        wrapper.innerHTML = `
            <input type="checkbox" id="${id}" value="${s._id}">
            <label for="${id}">${s.title}${s.artist ? ' – ' + s.artist : ''}</label>
        `;
        songCheckboxes.appendChild(wrapper);
    });
    playlistModal.style.display = 'block';
}

function closePlaylistModalFunc() {
    playlistModal.style.display = 'none';
    playlistForm.reset();
}

createPlaylistBtn.addEventListener('click', openPlaylistModal);
closePlaylistModal.addEventListener('click', closePlaylistModalFunc);
window.addEventListener('click', (e) => {
    if (e.target === playlistModal) closePlaylistModalFunc();
});

playlistForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(playlistForm);
    const name = formData.get('name');
    const photo = formData.get('photo') || '/playlistImg/default.jpg';
    const selected = [];
    songCheckboxes.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
        selected.push(cb.value);
    });
    try {
        const res = await fetch('/api/playlists', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, photo, songs: selected }),
        });
        if (!res.ok) throw new Error('Failed to create');
        const playlist = await res.json();
        console.log(playlist);
        // window.PLAYLISTS.push(playlist);
        // populatePlaylists();
        location.reload()
        closePlaylistModalFunc();
    } catch (err) {
        console.error(err);
        alert('Unable to create playlist');
    }
});

// render playlists
function populatePlaylists() {
    if (playlists.length) {
        const container = document.querySelector('.cardContainer');
        container.innerHTML = '';
        (playlists || []).forEach(pl => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
            <img class="cover" src="${pl.photo || '/images/default-playlist.png'}" alt="${pl.name} cover">
            <div class="cardtext">
                <div class="main">${pl.name}</div>
            </div>
        `;
            card.addEventListener('click', () => { populateList(pl.songs) })
            container.appendChild(card);
        });
    }
}

// initial population
populateList();
populatePlaylists();

const profileBtn = document.getElementById("profileBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

profileBtn.addEventListener("click", function (event) {
    event.stopPropagation(); // Prevent click from bubbling to document
    dropdownMenu.classList.toggle("active")
});
document.addEventListener("click", function () {
    dropdownMenu.classList.remove("active")

});
