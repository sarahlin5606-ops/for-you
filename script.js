// script.js

document.addEventListener('DOMContentLoaded', () => {

  // --- Smooth Scrolling for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // Open Heart Btn logic
  const startBtn = document.getElementById('startBtn');
  if(startBtn) {
    startBtn.addEventListener('click', () => {
      document.getElementById('our-story').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // --- Background Falling Elements (Stars, Hearts, Paws) ---
  const bgContainer = document.getElementById('background-elements');
  const icons = ['fa-heart', 'fa-star', 'fa-paw'];
  
  function createFloatingElement() {
    const el = document.createElement('i');
    const randomIcon = icons[Math.floor(Math.random() * icons.length)];
    el.classList.add('fa-solid', randomIcon, 'floating-item');
    
    // Random position and size
    el.style.left = Math.random() * 100 + 'vw';
    const size = Math.random() * 15 + 10;
    el.style.fontSize = size + 'px';
    
    // Random animation duration
    el.style.animationDuration = Math.random() * 10 + 10 + 's';
    
    bgContainer.appendChild(el);
    
    // Remove element after animation finishes
    setTimeout(() => {
      el.remove();
    }, 20000);
  }

  // Create new elements every few milliseconds
  setInterval(createFloatingElement, 800);

  // --- Interactive Paw Prints on Click ---
  document.addEventListener('click', (e) => {
    // Avoid creating paw prints when clicking on buttons or cards
    if(e.target.tagName.toLowerCase() === 'button' || e.target.closest('.note-card') || e.target.closest('.gallery-item')) {
      return;
    }

    const paw = document.createElement('i');
    paw.classList.add('fa-solid', 'fa-paw');
    paw.style.position = 'fixed';
    paw.style.left = e.clientX + 'px';
    paw.style.top = e.clientY + 'px';
    paw.style.color = '#ffb3c1';
    paw.style.fontSize = '24px';
    paw.style.zIndex = '9999';
    paw.style.pointerEvents = 'none';
    paw.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 40 - 20}deg)`;
    paw.style.transition = 'all 1s ease';
    
    document.body.appendChild(paw);

    // Fade out and float up
    requestAnimationFrame(() => {
      paw.style.opacity = '0';
      paw.style.transform = `translate(-50%, -100px) scale(1.5)`;
    });

    setTimeout(() => paw.remove(), 1000);
  });

  // --- Photo Gallery Lightbox ---
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeLightbox = document.querySelector('.close-lightbox');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgTarget = item.querySelector('img');
      lightboxImg.src = imgTarget.src;
      lightbox.style.display = 'flex';
      
      // Meow occasionally on photo click for extra cuteness!
      if(Math.random() > 0.7) {
        let meow = new Audio('https://www.myinstants.com/media/sounds/cat-meow.mp3');
        meow.volume = 0.2;
        meow.play().catch(e => {}); // catch autoplay restrictions
      }
    });
  });

  if(closeLightbox) {
    closeLightbox.addEventListener('click', () => {
      lightbox.style.display = 'none';
    });
  }

  // Close lightbox on clicking outside image
  if(lightbox) {
    lightbox.addEventListener('click', (e) => {
      if(e.target === lightbox) {
        lightbox.style.display = 'none';
      }
    });
  }

  // --- Love Notes Flip Logic ---
  const noteCards = document.querySelectorAll('.note-card');
  noteCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
  });

  // --- Special Message Popup ---
  const popup = document.getElementById('messagePopup');
  const closePopupBtn = document.getElementById('closePopupBtn');
  
  // Show popup after 10 seconds of landing on page
  setTimeout(() => {
    if(popup) popup.classList.add('show');
  }, 10000);

  if(closePopupBtn) {
    closePopupBtn.addEventListener('click', () => {
      popup.classList.remove('show');
    });
  }

  // --- Music Player Logic ---
  const musicBtn = document.getElementById('playMusicBtn');
  const bgMusic = document.getElementById('bg-music');
  const vinylRecord = document.getElementById('vinylRecord');
  let isPlaying = false;

  if(musicBtn && bgMusic) {
    musicBtn.addEventListener('click', () => {
      if(isPlaying) {
        bgMusic.pause();
        musicBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        vinylRecord.classList.remove('spinning');
        isPlaying = false;
      } else {
        bgMusic.play().catch(() => {
          alert('Could not auto-play right now. Try again!');
        });
        musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        vinylRecord.classList.add('spinning');
        isPlaying = true;
      }
    });
  }

  // Add the Global Peeking Cat to the dom dynamically
  const peeker = document.createElement('div');
  peeker.className = 'peeking-cat';
  peeker.innerHTML = '<i class="fa-solid fa-cat"></i><i class="fa-solid fa-heart"></i>';
  document.body.appendChild(peeker);
});
