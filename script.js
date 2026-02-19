// DOM elements
const searchInput = document.querySelector('.search-input');
const menuItems = document.querySelectorAll('.nav img');

// Search functionality
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        const title = card.querySelector('h2').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(query) || description.includes(query)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});
// Smooth scrolling to sections
menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
        const direction = e.target.alt;
        const currentScroll = window.scrollY;
        
        if (direction === 'left') {
            window.scrollTo({ top: currentScroll - 200, behavior: 'smooth' });
        } else if (direction === 'right') {
            window.scrollTo({ top: currentScroll + 200, behavior: 'smooth' });
        }
    });
});

// Fade-in effect for the playlist cards
window.addEventListener('load', () => {
    const cardContainers = document.querySelector('.cardcontainar');
    cardContainers.style.opacity = 0;
    cardContainers.style.transition = 'opacity 2s ease-in';
    cardContainers.style.opacity = 1;
});


// const song = document.getElementById("song");
// const playBtn = document.getElementById("playBtn");

// playBtn.addEventListener("click", () => {
//   if (song.paused) {
//     song.play();
//   } else {
//     song.pause();
//   }
// });

const playButtons = document.querySelectorAll(".playBtn");
const cardsList = Array.from(document.querySelectorAll(".card"));
const npCover = document.getElementById("npCover");
const npTitle = document.getElementById("npTitle");
const npArtist = document.getElementById("npArtist");
const npCurrent = document.getElementById("npCurrent");
const npDuration = document.getElementById("npDuration");
const npSeek = document.getElementById("npSeek");
const npVolume = document.getElementById("npVolume");
const npToggle = document.getElementById("npToggle");
const npPrev = document.getElementById("npPrev");
const npNext = document.getElementById("npNext");

let currentAudio = null;
let currentBtn = null;
let currentIndex = -1;
let timeUpdateHandler = null;
let metadataHandler = null;
let endedHandler = null;

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
};

const detachAudioEvents = (audio) => {
  if (!audio) return;
  if (timeUpdateHandler) audio.removeEventListener("timeupdate", timeUpdateHandler);
  if (metadataHandler) audio.removeEventListener("loadedmetadata", metadataHandler);
  if (endedHandler) audio.removeEventListener("ended", endedHandler);
  timeUpdateHandler = null;
  metadataHandler = null;
  endedHandler = null;
};

const attachAudioEvents = (audio) => {
  if (!audio) return;
  timeUpdateHandler = () => {
    npCurrent.textContent = formatTime(audio.currentTime);
    const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    npSeek.value = pct.toFixed(1);
  };
  metadataHandler = () => {
    npDuration.textContent = formatTime(audio.duration);
  };
  endedHandler = () => {
    npToggle.textContent = ">";
    if (currentBtn) currentBtn.querySelector("img").src = "photo/play.png";
  };
  audio.addEventListener("timeupdate", timeUpdateHandler);
  audio.addEventListener("loadedmetadata", metadataHandler);
  audio.addEventListener("ended", endedHandler);
};

const updateNowPlaying = (card) => {
  const img = card.querySelector("img");
  const title = card.querySelector("h2");
  const artist = card.querySelector("p");
  npCover.src = img ? img.src : "photo/happy.png";
  npTitle.textContent = title ? title.textContent : "Unknown";
  npArtist.textContent = artist ? artist.textContent : "Unknown artist";
};

const playCardByIndex = (index) => {
  if (index < 0 || index >= cardsList.length) return;
  const card = cardsList[index];
  const btn = card.querySelector(".playBtn");
  if (btn) btn.click();
};

playButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const card = this.parentElement;
    const audio = card.querySelector(".song");
    const newIndex = cardsList.indexOf(card);

    // Pause currently playing song if it's different
    if (currentAudio && currentAudio !== audio) {
      detachAudioEvents(currentAudio);
      currentAudio.pause();
      currentAudio.currentTime = 0;
      if (currentBtn) currentBtn.querySelector("img").src = "photo/play.png";
    }

    // Toggle play/pause for clicked song
    if (audio.paused) {
      audio.play();
      this.querySelector("img").src = "photo/play.png";
      currentAudio = audio;
      currentBtn = this;
      currentIndex = newIndex;
      updateNowPlaying(card);
      attachAudioEvents(audio);
      npToggle.textContent = "||";
      npVolume.value = audio.volume ?? 0.7;
    } else {
      audio.pause();
      this.querySelector("img").src = "photo/play.png";
      npToggle.textContent = ">";
    }
  });
});

npToggle.addEventListener("click", () => {
  if (!currentAudio) return;
  if (currentAudio.paused) {
    currentAudio.play();
    npToggle.textContent = "||";
  } else {
    currentAudio.pause();
    npToggle.textContent = ">";
  }
});

npPrev.addEventListener("click", () => {
  if (cardsList.length === 0) return;
  const target = currentIndex <= 0 ? cardsList.length - 1 : currentIndex - 1;
  playCardByIndex(target);
});

npNext.addEventListener("click", () => {
  if (cardsList.length === 0) return;
  const target = currentIndex >= cardsList.length - 1 ? 0 : currentIndex + 1;
  playCardByIndex(target);
});

npSeek.addEventListener("input", () => {
  if (!currentAudio || !currentAudio.duration) return;
  const target = (parseFloat(npSeek.value) / 100) * currentAudio.duration;
  currentAudio.currentTime = target;
});

npVolume.addEventListener("input", () => {
  if (!currentAudio) return;
  currentAudio.volume = parseFloat(npVolume.value);
});

