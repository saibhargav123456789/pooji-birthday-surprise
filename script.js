const photos = ["pooji-memory-001.jpg", "pooji-memory-002.jpg", "pooji-memory-003.jpg", "pooji-memory-004.jpg", "pooji-memory-005.jpg", "pooji-memory-006.jpg", "pooji-memory-007.jpg", "pooji-memory-008.jpg", "pooji-memory-009.jpg", "pooji-memory-010.jpg", "pooji-memory-011.jpg", "pooji-memory-012.jpg", "pooji-memory-013.jpg", "pooji-memory-014.jpg", "pooji-memory-015.jpg", "pooji-memory-016.jpg", "pooji-memory-017.jpg", "pooji-memory-018.jpg", "pooji-memory-019.jpg", "pooji-memory-020.jpg", "pooji-memory-021.jpg", "pooji-memory-022.jpg", "pooji-memory-023.jpg", "pooji-memory-024.jpg", "pooji-memory-025.jpg", "pooji-memory-026.jpg", "pooji-memory-027.jpg", "pooji-memory-028.jpg", "pooji-memory-029.jpg", "pooji-memory-030.jpg", "pooji-memory-031.jpg", "pooji-memory-032.jpg", "pooji-memory-033.jpg", "pooji-memory-034.jpg", "pooji-memory-035.jpg", "pooji-memory-036.jpg", "pooji-memory-037.jpg", "pooji-memory-038.jpg", "pooji-memory-039.jpg", "pooji-memory-040.jpg", "pooji-memory-041.jpg", "pooji-memory-042.jpg", "pooji-memory-043.jpg", "pooji-memory-044.jpg", "pooji-memory-045.jpg", "pooji-memory-046.jpg", "pooji-memory-047.jpg", "pooji-memory-048.jpg", "pooji-memory-049.jpg", "pooji-memory-050.jpg", "pooji-memory-051.jpg", "pooji-memory-052.jpg", "pooji-memory-053.jpg", "pooji-memory-054.jpg", "pooji-memory-055.jpg", "pooji-memory-056.jpg", "pooji-memory-057.jpg", "pooji-memory-058.jpg", "pooji-memory-059.jpg", "pooji-memory-060.jpg", "pooji-memory-061.jpg", "pooji-memory-062.jpg", "pooji-memory-063.jpg", "pooji-memory-064.jpg", "pooji-memory-065.jpg", "pooji-memory-066.jpg", "pooji-memory-067.jpg", "pooji-memory-068.jpg", "pooji-memory-069.jpg", "pooji-memory-070.jpg", "pooji-memory-071.jpg", "pooji-memory-072.jpg", "pooji-memory-073.jpg", "pooji-memory-074.jpg", "pooji-memory-075.jpg", "pooji-memory-076.jpg", "pooji-memory-077.jpg", "pooji-memory-078.jpg", "pooji-memory-079.jpg", "pooji-memory-080.jpg", "pooji-memory-081.jpg", "pooji-memory-082.jpg", "pooji-memory-083.jpg", "pooji-memory-084.jpg", "pooji-memory-085.jpg", "pooji-memory-086.jpg", "pooji-memory-087.jpg", "pooji-memory-088.jpg", "pooji-memory-089.jpg", "pooji-memory-090.jpg", "pooji-memory-091.jpg", "pooji-memory-092.jpg", "pooji-memory-093.jpg", "pooji-memory-094.jpg", "pooji-memory-095.jpg", "pooji-memory-096.jpg", "pooji-memory-097.jpg", "pooji-memory-098.jpg", "pooji-memory-099.jpg", "pooji-memory-100.jpg", "pooji-memory-101.jpg", "pooji-memory-102.jpg", "pooji-memory-103.jpg", "pooji-memory-104.jpg", "pooji-memory-105.jpg", "pooji-memory-106.jpg", "pooji-memory-107.jpg", "pooji-memory-108.jpg", "pooji-memory-109.jpg", "pooji-memory-110.jpg", "pooji-memory-111.jpg", "pooji-memory-112.jpg", "pooji-memory-113.jpg", "pooji-memory-114.jpg", "pooji-memory-115.jpg", "pooji-memory-116.jpg", "pooji-memory-117.jpg", "pooji-memory-118.jpg", "pooji-memory-119.jpg", "pooji-memory-120.jpg", "pooji-memory-121.jpg", "pooji-memory-122.jpg", "pooji-memory-123.jpg", "pooji-memory-124.jpg", "pooji-memory-125.jpg", "pooji-memory-126.jpg", "pooji-memory-127.jpg", "pooji-memory-128.jpg", "pooji-memory-129.jpg", "pooji-memory-130.jpg", "pooji-memory-131.jpg", "pooji-memory-132.jpg", "pooji-memory-133.jpg", "pooji-memory-134.jpg", "pooji-memory-135.jpg", "pooji-memory-136.jpg", "pooji-memory-137.jpg", "pooji-memory-138.jpg", "pooji-memory-139.jpg", "pooji-memory-140.jpg", "pooji-memory-141.jpg", "pooji-memory-142.jpg", "pooji-memory-143.jpg", "pooji-memory-144.jpg", "pooji-memory-145.jpg", "pooji-memory-146.jpg", "pooji-memory-147.jpg", "pooji-memory-148.jpg", "pooji-memory-149.jpg", "pooji-memory-150.jpg", "pooji-memory-151.jpg", "pooji-memory-152.jpg", "pooji-memory-153.jpg", "pooji-memory-154.jpg", "pooji-memory-155.jpg", "pooji-memory-156.jpg", "pooji-memory-157.jpg", "pooji-memory-158.jpg", "pooji-memory-159.jpg", "pooji-memory-160.jpg", "pooji-memory-161.jpg", "pooji-memory-162.jpg", "pooji-memory-163.jpg", "pooji-memory-164.jpg", "pooji-memory-165.jpg", "pooji-memory-166.jpg", "pooji-memory-167.jpg", "pooji-memory-168.jpg", "pooji-memory-169.jpg", "pooji-memory-170.jpg", "pooji-memory-171.jpg", "pooji-memory-172.jpg", "pooji-memory-173.jpg", "pooji-memory-174.jpg", "pooji-memory-175.jpg", "pooji-memory-176.jpg", "pooji-memory-177.jpg", "pooji-memory-178.jpg", "pooji-memory-179.jpg"];
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const photoCount = document.getElementById('photoCount');
let current = 0;
photos.forEach((name, i) => {
  const card = document.createElement('button');
  card.className = 'photo-card';
  card.type = 'button';
  card.style.setProperty('--tilt', `${((i % 5) - 2) * 1.2}deg`);
  card.innerHTML = `<img loading="lazy" src="photos/${name}" alt="Pooji memory ${i+1}"><span>Memory No. ${i+1} ♡</span>`;
  card.addEventListener('click', () => openPhoto(i));
  gallery.appendChild(card);
});
function openPhoto(i) {
  current = (i + photos.length) % photos.length;
  lightboxImage.src = 'photos/' + photos[current];
  photoCount.textContent = `MEMORY ${current+1} OF ${photos.length}`;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden','false');
}
function closePhoto() { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); }
document.getElementById('closeLightbox').addEventListener('click', closePhoto);
document.getElementById('prevPhoto').addEventListener('click', () => openPhoto(current-1));
document.getElementById('nextPhoto').addEventListener('click', () => openPhoto(current+1));
lightbox.addEventListener('click', e => { if(e.target === lightbox) closePhoto(); });
document.addEventListener('keydown', e => {
  if(e.key === 'Escape') closePhoto();
  if(e.key === 'ArrowLeft' && lightbox.classList.contains('open')) openPhoto(current-1);
  if(e.key === 'ArrowRight' && lightbox.classList.contains('open')) openPhoto(current+1);
});
document.getElementById('surpriseBtn').addEventListener('click', () => {
  document.getElementById('letter').scrollIntoView({behavior:'smooth'});
  const holder = document.getElementById('confetti');
  for(let i=0;i<90;i++) {
    const p=document.createElement('i'); p.className='confetti-piece';
    p.style.left=Math.random()*100+'vw';
    p.style.background=['#ef9fc2','#d5a6df','#f6d58b','#ffffff'][i%4];
    p.style.animationDelay=Math.random()*.8+'s';
    p.style.transform=`rotate(${Math.random()*360}deg)`;
    holder.appendChild(p); setTimeout(()=>p.remove(),4500);
  }
});

/* Pooji gift entry and birthday finale */
(() => {
  function initPoojiSurprise() {
    const intro = document.getElementById("giftIntro");
    const giftButton = document.getElementById("giftOpenButton");
    const giftRain = document.getElementById("giftRain");
    const celebrateButton = document.getElementById("celebrateButton");
    const celebration = document.getElementById("birthdayCelebration");
    const closeButton = document.getElementById("celebrationClose");
    const celebrationRain = document.getElementById("celebrationRain");

    function shower(container, className, symbols, count, durationMin, durationRange) {
      if (!container) return;
      container.innerHTML = "";
      for (let i = 0; i < count; i++) {
        const piece = document.createElement("span");
        piece.className = className;
        piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        piece.style.setProperty("--left", `${Math.random() * 100}%`);
        piece.style.setProperty("--size", `${18 + Math.random() * 25}px`);
        piece.style.setProperty("--duration", `${durationMin + Math.random() * durationRange}s`);
        piece.style.setProperty("--delay", `${Math.random() * 1.8}s`);
        piece.style.setProperty("--drift", `${-100 + Math.random() * 200}px`);
        piece.style.setProperty("--spin", `${-420 + Math.random() * 840}deg`);
        container.appendChild(piece);
      }
    }

    if (intro && giftButton) {
      giftButton.addEventListener("click", () => {
        // Start the flowers on the actual page as the gift screen fades away.
        shower(
          giftRain,
          "gift-falling-flower",
          ["🌸", "🌷", "🌺", "🌼", "💮", "🌻", "✨", "💗"],
          85,
          4.2,
          3.5
        );
        intro.classList.add("is-opening");
        window.setTimeout(() => {
          intro.style.display = "none";
        }, 700);
        window.setTimeout(() => {
          if (giftRain) giftRain.innerHTML = "";
        }, 9000);
      });
    }

    if (celebrateButton && celebration && closeButton && celebrationRain) {
      celebrateButton.addEventListener("click", () => {
        shower(
          celebrationRain,
          "pooji-falling-decoration",
          ["💗", "💖", "💕", "🌸", "🌷", "✨", "🎉", "🎊", "💐", "⭐"],
          90,
          5,
          6
        );
        celebration.classList.add("is-active");
        celebration.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });

      const closeCelebration = () => {
        celebration.classList.remove("is-active");
        celebration.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        celebrationRain.innerHTML = "";
      };

      closeButton.addEventListener("click", closeCelebration);
      celebration.addEventListener("click", event => {
        if (event.target === celebration) closeCelebration();
      });
      document.addEventListener("keydown", event => {
        if (event.key === "Escape" && celebration.classList.contains("is-active")) {
          closeCelebration();
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPoojiSurprise, { once: true });
  } else {
    initPoojiSurprise();
  }
})();
