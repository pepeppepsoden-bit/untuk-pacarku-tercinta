function showSurprise() {
  document.getElementById("surprise").classList.remove("hidden");
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.position = "fixed";
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.top = "-30px";
  heart.style.width = Math.random() * 30 + 10 + "px";
  heart.style.height = heart.style.width;
  heart.style.backgroundImage = "url('https://upload.wikimedia.org/wikipedia/commons/f/f8/Love_Heart_SVG.svg')";
  heart.style.backgroundSize = "contain";
  heart.style.backgroundRepeat = "no-repeat";
  heart.style.animation = "fall 5s linear";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}

setInterval(createHeart, 300);
function toggleMusic() {
  const music = document.getElementById("bgMusic");
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}
function openLightbox(src) {
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  img.src = src;
  lightbox.classList.remove("hidden");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.add("hidden");
}
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("touchstart", function(e) {
  touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener("touchend", function(e) {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const threshold = 50; // minimal jarak swipe
  const currentPage = window.location.pathname;

  if (touchEndX < touchStartX - threshold) {
    // Swipe kiri → ke halaman berikutnya
    if (currentPage.includes("index")) {
      window.location.href = "gallery.html";
    } else if (currentPage.includes("gallery")) {
      window.location.href = "words.html";
    }
  } else if (touchEndX > touchStartX + threshold) {
    // Swipe kanan → ke halaman sebelumnya
    if (currentPage.includes("words")) {
      window.location.href = "gallery.html";
    } else if (currentPage.includes("gallery")) {
      window.location.href = "index.html";
    }
  }
}
function navigateWithFade(url) {
  document.body.classList.add("fade-out");
  setTimeout(() => {
    window.location.href = url;
  }, 300);
}