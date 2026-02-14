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
// Hover effects for cards
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.05)';
        card.style.transition = 'transform 0.3s ease';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});

// Hover effects for buttons
const buttons = document.querySelectorAll('.but button');
buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.backgroundColor = '#767373'; // Green color (Spotify's brand color)
        button.style.color = 'white';
    });
    button.addEventListener('mouseleave', () => {
        button.style.backgroundColor = '';
        button.style.color = '';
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
let currentAudio = null;
let currentBtn = null;

playButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const audio = this.parentElement.querySelector(".song");

    // Pause currently playing song if it's different
    if (currentAudio && currentAudio !== audio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      if (currentBtn) {
        currentBtn.querySelector("img").src = "photo/play.png";
      }
    }

    // Toggle play/pause for clicked song
    if (audio.paused) {
      audio.play();
      this.querySelector("img").src = "photo/play.png"; // Optional: use pause icon
      currentAudio = audio;
      currentBtn = this;
    } else {
      audio.pause();
      this.querySelector("img").src = "photo/play.png";
      currentAudio = null;
      currentBtn = null;
    }
  });
});

