
// This script manages the dashboard audio player, playlist selection, search, and playlist creation modal.
// It controls client-side behavior for song playback and UI interactions.


let audio = new Audio();
let curSongs = (songs) || [];
playlists = (playlists) || [];
let curPlaylist = [];
let currentIndex = 0;

audio.addEventListener('play', () => {
    document.querySelector('.player').classList.add('active');
});

// This helper function converts seconds into a MM:SS time string for display.
function formatTime(seconds) {
    if (isNaN(seconds)) return '00:00';
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

document.getElementById("homeIcon").addEventListener("click", () => {
    populateList(songs)
    curPlaylistName.innerText = "All Songs";
    searchBox.value = '';
})

// This function fills the song list UI with song items and attaches click handlers.
function populateList(filteredSongs) {
    const listData = filteredSongs || songs;
    curSongs = listData;
    const ol = document.querySelector('.songs ol');
    ol.innerHTML = '';
    if (listData.length === 0) {
        ol.innerHTML = '<div style="opacity:0.7;">No songs added to this playlist yet</div>';
        return;
    }
    listData.sort((a, b) => a.title.localeCompare(b.title));
    listData.forEach((song, idx) => {
        const li = document.createElement('li');
        li.textContent = song.title;
        li.dataset.index = idx;
        li.addEventListener('click', () => {
            curPlaylist = listData;
            currentIndex = curPlaylist.indexOf(song);
            loadCurrent();
            playAudio();
        });
        ol.appendChild(li);
    });
}

// This function loads the currently selected song and updates the player state.
async function loadCurrent() {
    const s = curPlaylist[currentIndex];
    if (!s) return;
    audio.src = s.url;
    const currentSongName = `${s.title.split(" ").length > 7 ? s.title.split(" ").slice(0, 7).join(" ") + "…" : s.title}`;
    const artistName = s.artist && s.artist !== "Unknown" ? ` – ${s.artist.slice(0, 12) + (s.artist.length > 12 ? "…" : "")}` : '';

    let songName = document.querySelector('.songName')
    songName.textContent = `${currentSongName}${artistName}`;


    try {
        const res = await fetch(`/api/songs/play/${s._id}`, {
            method: 'POST'
        });
        const response = await res.json();

    } catch (err) {
        console.error(err.message);
        showNotification('Unable to play song', 'error');
    }
}

// This function starts audio playback and updates the play/pause button state.
function playAudio() {
    audio.play().catch((e) => console.error('play error', e));
    document.getElementById('play').style.display = 'none';
    document.getElementById('pause').style.display = 'inline';
}

// This function pauses audio playback and updates the play/pause button state.
function pauseAudio() {
    audio.pause();
    document.getElementById('pause').style.display = 'none';
    document.getElementById('play').style.display = 'inline';
}

// This function moves to the previous song in the current playlist if available.
function prevTrack() {
    if (currentIndex > 0) {
        currentIndex -= 1;
        loadCurrent();
        playAudio();
    }
}


// This function advances to the next song in the current playlist.
function nextTrack() {
    if (currentIndex < curPlaylist.length - 1) {
        currentIndex += 1;
        loadCurrent();
        playAudio();
    }
}

audio.addEventListener('ended', nextTrack);

audio.addEventListener('timeupdate', () => {
    const circle = document.querySelector('.circle');
    const per = (audio.currentTime / audio.duration) * 100;
    circle.style.left = per + '%';
    document.querySelector('.time').textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
});

const seekbar = document.querySelector('.seekbar');
if (seekbar) {
    seekbar.addEventListener('click', (e) => {
        const r = e.target.getBoundingClientRect();
        const per = (e.clientX - r.left) / r.width;
        audio.currentTime = per * audio.duration;
    });
}

document.getElementById('play').addEventListener('click', playAudio);
document.getElementById('pause').addEventListener('click', pauseAudio);
document.getElementById('prev').addEventListener('click', prevTrack);
document.getElementById('next').addEventListener('click', nextTrack);


const volBar = document.getElementById('songvol');

if (volBar) {
    volBar.addEventListener('input', (e) => {
        audio.volume = e.target.value;
        if (e.target.value === '0') {
            volMuteIcon.style.display = "block";
            volIcon.style.display = "none"
        }
        else {
            audio.muted = false;
            volIcon.style.display = "block"
            volMuteIcon.style.display = "none";
        }
    });
}

let volIcon = document.getElementById("volIcon")
let volMuteIcon = document.getElementById("volMuteIcon")
let preVol;

volIcon.addEventListener('click', (e) => {
    if (audio.src.length) {
        audio.muted = true;
        preVol = volBar.value;
        volBar.value = 0;
        volMuteIcon.style.display = "block";
        volIcon.style.display = "none"
    }
});

volMuteIcon.addEventListener('click', (e) => {
    audio.muted = false;
    audio.volume = volBar.value = preVol;
    volIcon.style.display = "block"
    volMuteIcon.style.display = "none";
});


document.body.addEventListener('keydown', (e) => {
    const tag = e.target.tagName;
    if (e.code === 'Space' && audio.src && tag === "BODY") {
        e.preventDefault();
        if (audio.paused) playAudio(); else pauseAudio();
    }
});


let left = document.querySelector('.left');
document.getElementById('ham').addEventListener('click', () => left.classList.add('show'));

document.getElementById('cross').addEventListener('click', () => left.classList.remove('show'));


const searchBox = document.getElementById('searchBox');
const searchIcon = document.getElementById('searchIcon');
const searchContainer = document.getElementById('searchContainer');


if (searchIcon && searchContainer) {
    searchIcon.addEventListener('click', () => {
        searchContainer.classList.toggle('active');
        if (searchContainer.classList.contains('active')) {
            searchBox && searchBox.focus();
        }
    });
}

if (searchBox) {
    searchBox.addEventListener('input', (e) => {
        populateList(curSongs);
        const term = e.target.value.toLowerCase();
        const items = document.querySelectorAll('.songs ol li');
        items.forEach((item, idx) => {
            const text = item.textContent.toLowerCase();
            if (text.includes(term)) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        });
    });

    searchBox.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchContainer && searchContainer.classList.remove('active');
            searchBox.blur();
        }
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 's' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        left.classList.toggle('show');
    }
});


const playlistModal = document.getElementById('playlistModal');
const createPlaylistBtn = document.getElementById('createPlaylistBtn');
const closePlaylistModal = document.getElementById('closePlaylistModal');
const playlistForm = document.getElementById('playlistForm');
const songCheckboxes = document.getElementById('songCheckboxes');

// This function opens the playlist creation modal and populates song checkboxes.
function openPlaylistModal() {
    songCheckboxes.innerHTML = '';
    songs.forEach((s, idx) => {
        const id = `song-check-${idx}`;
        const wrapper = document.createElement('div');
        wrapper.className = 'checkbox-item';
        wrapper.innerHTML = `
            <input type="checkbox" id="${id}" value="${s._id}">
            <label for="${id}">${s.title}${s.artist != "Unknown" ? ' – ' + s.artist : ''}</label>
        `;
        songCheckboxes.appendChild(wrapper);
    });
    playlistModal.classList.add("active")

}

// This function closes the playlist modal and resets the form fields.
function closePlaylistModalFunc() {
    playlistModal.classList.remove("active")
    playlistForm.reset();
}

createPlaylistBtn.addEventListener('click', openPlaylistModal);
closePlaylistModal.addEventListener('click', closePlaylistModalFunc);
window.addEventListener('click', (e) => {
    if (e.target === playlistModal) closePlaylistModalFunc();
});

// This event listener submits a new playlist to the server using form data.
// It validates playlist name and selected songs before sending the create request.
playlistForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(playlistForm);
    const source = formData.get('source');
    const selected = [];
    songCheckboxes.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
        selected.push(cb.value);
    });

    formData.set('songs', JSON.stringify(selected));

    if (source === 'url') {
        const urlValue = formData.get('imageUrl');
        if (!urlValue || !urlValue.trim()) {
            formData.delete('imageUrl');
        }
    }

    if (source === 'file') {
        const fileInput = document.getElementById('fileField');
        if (!fileInput.files || fileInput.files.length === 0) {
            formData.delete('imageFile');
        }
        formData.delete('imageUrl');
    }

    const name = formData.get('name');
    if (!name || !name.trim()) {
        return alert('Playlist name is required');
    }

    try {
        const res = await fetch('/api/playlists', {
            method: 'POST',
            body: formData
        });
        if (!res.ok) {
            const errorText = await res.text();
            throw new Error(errorText || 'Failed to create playlist');
        }
        const playlist = await res.json();
        showNotification(playlist.message, "success");
        setTimeout(() => {
            location.reload()
        }, 2000);
        closePlaylistModalFunc();
    } catch (err) {
        console.error(err);
        err = JSON.stringify(err)
        showNotification(err.message || 'Unable to create playlist', 'error');
    }
});

const curPlaylistName = document.getElementById("curPlaylistName");


// This function displays user playlists as cards in the dashboard.
// It creates clickable cards for each playlist in the UI.
function populatePlaylists() {
    if (playlists.length) {
        const container = document.querySelector('.cardContainer');
        container.innerHTML = '';
        (playlists || []).forEach(pl => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
            <img class="cover" src="${pl.photo}" alt="${pl.name} cover">
            <img class="svg"  src="/svg/cardplay.svg" alt="playIcon">
            <div class="cardtext">
                <div class="main">${pl.name}</div>
            </div>
        `;
            card.addEventListener('click', () => {
                populateList(pl.songs)
                curPlaylistName.innerText = pl.name;
                searchBox.value = '';
                left.classList.add('show')
            })
            container.appendChild(card);
        });
    }
}

populateList();
populatePlaylists();

const profileBtn = document.getElementById("profileBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

profileBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    dropdownMenu.classList.toggle("active")
});

document.addEventListener("click", function () {
    dropdownMenu.classList.remove("active")

});

const radios = document.querySelectorAll('input[name="source"]');
const fileField = document.getElementById("fileField");
const urlField = document.getElementById("urlField");

radios.forEach(radio => {
    radio.addEventListener("change", () => {
        if (radio.value === "file" && radio.checked) {
            fileField.style.display = "block";
            urlField.style.display = "none";
        }

        if (radio.value === "url" && radio.checked) {
            fileField.style.display = "none";
            urlField.style.display = "block";
        }
    });
});


