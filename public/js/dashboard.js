// client-side logic for dashboard audio player

let audio = new Audio();
curSongs = (songs) || [];
playlists = (playlists) || [];
let currentIndex = 0;

// event that class active in .player if audio.src has some song loaded, and remove if not
audio.addEventListener('play', () => {
    document.querySelector('.player').classList.add('active');
});

function formatTime(seconds) {
    if (isNaN(seconds)) return '00:00';
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

document.getElementById("homeIcon").addEventListener("click", () => {
    // console.log("home clicked")
    populateList(songs)
    curPlaylistName.innerText = "All Songs";
    searchBox.value = '';
})

function populateList(filteredSongs) {
    const listData = filteredSongs || songs;
    curSongs = listData;
    const ol = document.querySelector('.songs ol');
    ol.innerHTML = '';
    if (listData.length === 0) {
        ol.innerHTML = '<div style="opacity:0.7;">No songs added to this playlist yet</div>';
        return;
    }
    listData.forEach((song, idx) => {
        const li = document.createElement('li');
        // li.textContent = song.title.split(" ").slice(0, 6).join(' ');
        li.textContent = song.title;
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

async function loadCurrent() {
    const s = curSongs[currentIndex];
    // console.log("song id ", s._id)
    if (!s) return;
    audio.src = s.url;
    document.querySelector('.songName').textContent = `${s.title.split(" ").length > 7 ? s.title.split(" ").slice(0, 8).join(" ") + "..." : s.title}${s.artist != "Unknown" ? ' – ' + s.artist : ''}`;
    try {
        const res = await fetch(`/api/songs/play/${s._id}`, {
            method: 'POST'
        });
        // if (!res.ok) throw new Error('Failed to create');
        const response = await res.json();
        // console.log(response);

    } catch (err) {
        console.error(err);
        alert('Unable to update play count');
    }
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

audio.addEventListener('ended', nextTrack);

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
        // console.log(preVol);
        volBar.value = 0;
        volMuteIcon.style.display = "block";
        volIcon.style.display = "none"
    }
});

volMuteIcon.addEventListener('click', (e) => {
    // console.log("vol mute icon clicked");
    audio.muted = false;
    audio.volume = volBar.value = preVol;
    volIcon.style.display = "block"
    volMuteIcon.style.display = "none";
});

// keyboard space toggle
document.body.addEventListener('keydown', (e) => {
    const tag = e.target.tagName;
    if (e.code === 'Space' && audio.src && tag === "BODY") {
        e.preventDefault();
        if (audio.paused) playAudio(); else pauseAudio();
    }
});

// sidebar toggle
let left = document.querySelector('.left');
document.getElementById('ham').addEventListener('click', () => left.classList.add('show'));

document.getElementById('cross').addEventListener('click', () => left.classList.remove('show'));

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
        populateList(curSongs);
        const term = e.target.value.toLowerCase();
        // const filtered = curSongs.filter(s => s.title.toLowerCase().includes(term));
        // populateList(filtered);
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
    // optionally close when pressing escape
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


// playlist creation modal
const playlistModal = document.getElementById('playlistModal');
const createPlaylistBtn = document.getElementById('createPlaylistBtn');
const closePlaylistModal = document.getElementById('closePlaylistModal');
const playlistForm = document.getElementById('playlistForm');
const songCheckboxes = document.getElementById('songCheckboxes');

function openPlaylistModal() {
    // populate checkboxes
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
    // playlistModal.style.display = 'block';
    playlistModal.classList.add("active")

}

function closePlaylistModalFunc() {
    // playlistModal.style.display = 'none';
    playlistModal.classList.remove("active")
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
    const source = formData.get('source');
    const selected = [];
    songCheckboxes.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
        selected.push(cb.value);
    });

    // normalize songs as array
    formData.set('songs', JSON.stringify(selected));

    // If user selected URL mode and no URL was provided, clear to let backend default.
    if (source === 'url') {
        const urlValue = formData.get('imageUrl');
        if (!urlValue || !urlValue.trim()) {
            formData.delete('imageUrl');
        }
    }

    // If user selected file mode but no file selected, remove empty file entry.
    if (source === 'file') {
        const fileInput = document.getElementById('fileField');
        if (!fileInput.files || fileInput.files.length === 0) {
            formData.delete('imageFile');
        }
        // make sure imageUrl isn't sent in file mode
        formData.delete('imageUrl');
    }

    // ensure name exists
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
        showNotification(playlist.message,"success");
        setTimeout(() => {
            location.reload()
        }, 2000);
        closePlaylistModalFunc();
    } catch (err) {
        console.error(err);
        err = JSON.stringify(err)
        showNotification(err.message || 'Unable to create playlist', 'error');
    }
    // populatePlaylists()
});

const curPlaylistName = document.getElementById("curPlaylistName");

// render playlists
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


