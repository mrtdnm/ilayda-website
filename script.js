// Slide Management
let currentSlide = 0;
const totalSlides = 6;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeDraggablePhotos();
    initializeNavigation();
    initializeKeyboardNavigation();
    initializeTouchNavigation();
    createFloatingElements();
    initializeQASlide();
});

// Show specific slide
function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    // Ensure index is within bounds
    if (index >= totalSlides) {
        index = 0;
    } else if (index < 0) {
        index = totalSlides - 1;
    }
    
    currentSlide = index;
    
    // Update slides
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    
    // Update dots
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// Navigation functions
function nextSlide() {
    showSlide(currentSlide + 1);
}

function previousSlide() {
    showSlide(currentSlide - 1);
}

// Initialize navigation dots
function initializeNavigation() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
}

// Keyboard navigation
function initializeKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            previousSlide();
        }
    });
}

// Touch/Swipe navigation
function initializeTouchNavigation() {
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            nextSlide();
        }
        if (touchEndX > touchStartX + 50) {
            previousSlide();
        }
    }
}

// Draggable Photos Feature
function initializeDraggablePhotos() {
    const draggables = document.querySelectorAll('.draggable-photo');
    
    draggables.forEach(photo => {
        let isDragging = false;
        let currentX;
        let currentY;
        let initialX;
        let initialY;
        let xOffset = 0;
        let yOffset = 0;
        
        // Mouse events
        photo.addEventListener('mousedown', dragStart);
        document.addEventListener('mousemove', drag);
        document.addEventListener('mouseup', dragEnd);
        
        // Touch events
        photo.addEventListener('touchstart', dragStart);
        document.addEventListener('touchmove', drag);
        document.addEventListener('touchend', dragEnd);
        
        function dragStart(e) {
            if (e.type === 'touchstart') {
                initialX = e.touches[0].clientX - xOffset;
                initialY = e.touches[0].clientY - yOffset;
            } else {
                initialX = e.clientX - xOffset;
                initialY = e.clientY - yOffset;
            }
            
            if (e.target === photo || photo.contains(e.target)) {
                isDragging = true;
                photo.style.zIndex = '1000';
                photo.style.transition = 'none';
            }
        }
        
        function drag(e) {
            if (isDragging) {
                e.preventDefault();
                
                if (e.type === 'touchmove') {
                    currentX = e.touches[0].clientX - initialX;
                    currentY = e.touches[0].clientY - initialY;
                } else {
                    currentX = e.clientX - initialX;
                    currentY = e.clientY - initialY;
                }
                
                xOffset = currentX;
                yOffset = currentY;
                
                photo.style.transform = `translate(${currentX}px, ${currentY}px)`;
            }
        }
        
        function dragEnd(e) {
            initialX = currentX;
            initialY = currentY;
            isDragging = false;
            photo.style.zIndex = '';
            photo.style.transition = '';
        }
    });
}

// Create floating background elements
function createFloatingElements() {
    const container = document.querySelector('.floating-elements');
    const elements = ['🌸', '💕', '🌷', '✨', '💖', '🌺'];
    
    setInterval(() => {
        const element = document.createElement('div');
        element.className = 'floating-element';
        element.textContent = elements[Math.floor(Math.random() * elements.length)];
        element.style.left = Math.random() * 100 + '%';
        element.style.fontSize = (Math.random() * 20 + 15) + 'px';
        element.style.animationDuration = (Math.random() * 10 + 10) + 's';
        element.style.opacity = '0.4';
        element.style.position = 'absolute';
        element.style.animation = `float ${element.style.animationDuration} linear`;
        
        container.appendChild(element);
        
        // Remove after animation
        setTimeout(() => {
            element.remove();
        }, parseFloat(element.style.animationDuration) * 1000);
    }, 2000);
}

// Love explosion effect
function showLoveExplosion() {
    const explosion = document.getElementById('loveExplosion');
    explosion.innerHTML = '';
    explosion.classList.add('active');
    
    const emojis = ['💕', '💖', '💗', '💝', '💓', '💞', '❤️', '😘', '🥰', '😍'];
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'love-particle';
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        
        // Random direction
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 100 + Math.random() * 200;
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity;
        
        particle.style.setProperty('--x', `${x}px`);
        particle.style.setProperty('--y', `${y}px`);
        
        explosion.appendChild(particle);
    }
    
    // Hide after animation
    setTimeout(() => {
        explosion.classList.remove('active');
    }, 1000);
}

/* ======== Q&A FINAL SLIDE (EVET / HAYIR) ======== */

function moveRandomEl(elm) {
    elm.style.position = "absolute";
    elm.style.top = Math.floor(Math.random() * 90 + 5) + "%";
    elm.style.left = Math.floor(Math.random() * 90 + 5) + "%";
}

function initializeQASlide() {
    const qaSlide = document.querySelector('.qa-slide');
    if (!qaSlide) return;

    let qaIndex = 0;              // 0..3 arasında gezecek
    const maxQaIndex = 3;

    const states = {
        0: qaSlide.querySelector('.qa-state-0'),
        1: qaSlide.querySelector('.qa-state-1'),
        2: qaSlide.querySelector('.qa-state-2'),
        3: qaSlide.querySelector('.qa-state-3')
    };
    const yesState      = qaSlide.querySelector('.qa-state-yes');
    const yesBtn        = qaSlide.querySelector('.qa-yes');
    const noBtn         = qaSlide.querySelector('#qa-no-move');
    const buttonsWrap   = qaSlide.querySelector('#qa-buttons');

    function showState(el) {
        qaSlide.querySelectorAll('.qa-state').forEach(s => s.classList.remove('active'));
        if (el) el.classList.add('active');
    }

    // Başlangıç state'i garanti et
    showState(states[0]);

    if (yesBtn) {
        yesBtn.addEventListener('click', () => {
            showState(yesState);
            if (buttonsWrap) {
                buttonsWrap.style.opacity = '0';
                buttonsWrap.style.pointerEvents = 'none';
            }
            startFireworks();
        });
    }

    if (noBtn) {
        // tıklayınca sıradaki no state'e geç
        noBtn.addEventListener('click', () => {
            if (qaIndex < maxQaIndex) {
                qaIndex += 1;
                showState(states[qaIndex]);
            }
        });

        // son state'te hayır butonu kaçıyo
        noBtn.addEventListener('mouseenter', (e) => {
            if (qaIndex === maxQaIndex) {
                moveRandomEl(e.target);
            }
        });
    }
}

/* 🎆 Fireworks Animation for YES State 🎆 */
function startFireworks() {
    const canvas = document.getElementById("fireworksCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
  
    function resizeFireworksCanvas() {
        const rect = canvas.getBoundingClientRect();
        W = canvas.width  = rect.width;
        H = canvas.height = rect.height;
      }
      
      let W, H;
      resizeFireworksCanvas();
      window.addEventListener("resize", resizeFireworksCanvas);
  
    const particles = [];
  
    class Particle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.radius = Math.random() * 3 + 2;
        this.speed = Math.random() * 6 + 2;
        this.angle = Math.random() * 2 * Math.PI;
        this.life = 100;
      }
      update() {
        this.life--;
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed + 0.5;
        this.speed *= 0.98;
        this.radius *= 0.96;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }
  
    function createFirework() {
      const x = Math.random() * W;
      const y = Math.random() * H * 0.5;
      const colors = ["#ffb6c1", "#ff69b4", "#ffd700", "#87ceeb", "#98fb98"];
      for (let i = 0; i < 60; i++) {
        particles.push(new Particle(x, y, colors[Math.floor(Math.random() * colors.length)]));
      }
    }
  
    function loop() {
        // arka planı siyaha boyama, sadece temizle
        ctx.clearRect(0, 0, W, H);
    
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.update();
          p.draw();
          if (p.life <= 0) particles.splice(i, 1);
        }
        requestAnimationFrame(loop);
      }
  
    setInterval(createFirework, 800);
    loop();
  }