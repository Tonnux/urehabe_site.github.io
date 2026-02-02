/* ========================================
   UREHABE - JavaScript Principal
   Unidad de Rehabilitación Especializada
   ======================================== */

// ===== MENÚ MÓVIL =====
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// ===== HEADER SCROLL =====
const header = document.getElementById('header');
if (header) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-md');
        } else {
            header.classList.remove('shadow-md');
        }
    });
}

// ===== ANIMACIÓN DE CARDS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card').forEach(el => {
    el.classList.add('opacity-0', 'translate-y-8', 'transition-all', 'duration-500');
    observer.observe(el);
});

// ===== GALERÍA CARRUSEL =====
(function() {
    'use strict';
    
    // Elementos del DOM
    const carousel = document.querySelector('.gallery-carousel');
    if (!carousel) return;
    
    const track = carousel.querySelector('.gallery-track');
    const slides = carousel.querySelectorAll('.gallery-slide');
    const prevBtn = carousel.querySelector('.gallery-prev');
    const nextBtn = carousel.querySelector('.gallery-next');
    const dotsContainer = document.querySelector('.gallery-dots');
    
    if (!track || slides.length === 0) return;
    
    // Configuración
    const CONFIG = {
        autoplayInterval: 5000,  // 5 segundos
        autoplayEnabled: true,
        gap: 16  // 1rem en px
    };
    
    // Estado
    let currentIndex = 0;
    let slidesPerView = 1;
    let autoplayTimer = null;
    let isDragging = false;
    let startX = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    
    // Calcular slides por vista según ancho de pantalla
    function getSlidesPerView() {
        const width = window.innerWidth;
        if (width >= 1024) return 3;  // Desktop
        if (width >= 768) return 2;   // Tablet
        return 1;                      // Móvil
    }
    
    // Calcular ancho de slide
    function getSlideWidth() {
        const viewport = carousel.querySelector('.gallery-viewport');
        const viewportWidth = viewport.offsetWidth;
        const totalGaps = (slidesPerView - 1) * CONFIG.gap;
        return (viewportWidth - totalGaps) / slidesPerView;
    }
    
    // Mover carrusel a índice específico
    function goToSlide(index) {
        const maxIndex = Math.max(0, slides.length - slidesPerView);
        currentIndex = Math.max(0, Math.min(index, maxIndex));
        
        const slideWidth = getSlideWidth();
        const offset = currentIndex * (slideWidth + CONFIG.gap);
        track.style.transform = `translateX(-${offset}px)`;
        
        updateDots();
        updateNavButtons();
    }
    
    // Navegación
    function goToPrev() {
        goToSlide(currentIndex - 1);
        resetAutoplay();
    }
    
    function goToNext() {
        const maxIndex = slides.length - slidesPerView;
        if (currentIndex >= maxIndex) {
            goToSlide(0);  // Volver al inicio
        } else {
            goToSlide(currentIndex + 1);
        }
        resetAutoplay();
    }
    
    // Actualizar botones de navegación
    function updateNavButtons() {
        const maxIndex = slides.length - slidesPerView;
        if (prevBtn) prevBtn.disabled = currentIndex === 0;
        // nextBtn siempre habilitado (loop al inicio)
    }
    
    // Crear y actualizar dots
    function createDots() {
        if (!dotsContainer) return;
        
        dotsContainer.innerHTML = '';
        const numDots = Math.ceil(slides.length / slidesPerView);
        
        for (let i = 0; i < numDots; i++) {
            const dot = document.createElement('button');
            dot.className = 'gallery-dot';
            dot.setAttribute('aria-label', `Ir a grupo ${i + 1}`);
            dot.setAttribute('role', 'tab');
            dot.addEventListener('click', () => {
                goToSlide(i * slidesPerView);
                resetAutoplay();
            });
            dotsContainer.appendChild(dot);
        }
        
        updateDots();
    }
    
    function updateDots() {
        if (!dotsContainer) return;
        
        const dots = dotsContainer.querySelectorAll('.gallery-dot');
        const activeDotIndex = Math.floor(currentIndex / slidesPerView);
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === activeDotIndex);
            dot.setAttribute('aria-selected', index === activeDotIndex);
        });
    }
    
    // Autoplay
    function startAutoplay() {
        if (!CONFIG.autoplayEnabled) return;
        
        stopAutoplay();
        autoplayTimer = setInterval(() => {
            goToNext();
        }, CONFIG.autoplayInterval);
    }
    
    function stopAutoplay() {
        if (autoplayTimer) {
            clearInterval(autoplayTimer);
            autoplayTimer = null;
        }
    }
    
    function resetAutoplay() {
        stopAutoplay();
        startAutoplay();
    }
    
    // Touch/Swipe support
    function handleTouchStart(e) {
        isDragging = true;
        startX = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
        prevTranslate = currentIndex * (getSlideWidth() + CONFIG.gap);
        stopAutoplay();
    }
    
    function handleTouchMove(e) {
        if (!isDragging) return;
        
        const currentX = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
        const diff = startX - currentX;
        currentTranslate = prevTranslate + diff;
        
        // Limitar el arrastre
        const maxTranslate = (slides.length - slidesPerView) * (getSlideWidth() + CONFIG.gap);
        currentTranslate = Math.max(0, Math.min(currentTranslate, maxTranslate));
        
        track.style.transform = `translateX(-${currentTranslate}px)`;
    }
    
    function handleTouchEnd(e) {
        if (!isDragging) return;
        isDragging = false;
        
        const currentX = e.type.includes('mouse') ? e.pageX : (e.changedTouches ? e.changedTouches[0].clientX : startX);
        const diff = startX - currentX;
        const threshold = getSlideWidth() / 4;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                goToNext();
            } else {
                goToPrev();
            }
        } else {
            goToSlide(currentIndex);  // Volver a posición original
        }
        
        startAutoplay();
    }
    
    // Event listeners
    if (prevBtn) prevBtn.addEventListener('click', goToPrev);
    if (nextBtn) nextBtn.addEventListener('click', goToNext);
    
    // Touch events
    track.addEventListener('touchstart', handleTouchStart, { passive: true });
    track.addEventListener('touchmove', handleTouchMove, { passive: true });
    track.addEventListener('touchend', handleTouchEnd);
    
    // Mouse drag (opcional para desktop)
    track.addEventListener('mousedown', handleTouchStart);
    track.addEventListener('mousemove', handleTouchMove);
    track.addEventListener('mouseup', handleTouchEnd);
    track.addEventListener('mouseleave', () => {
        if (isDragging) handleTouchEnd({ pageX: startX });
    });
    
    // Prevenir arrastre de imágenes
    track.addEventListener('dragstart', e => e.preventDefault());
    
    // Pausar autoplay en hover
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        // Solo si el carrusel está visible en viewport
        const rect = carousel.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (!isVisible) return;
        
        if (e.key === 'ArrowLeft') {
            goToPrev();
        } else if (e.key === 'ArrowRight') {
            goToNext();
        }
    });
    
    // Recalcular en resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const newSlidesPerView = getSlidesPerView();
            if (newSlidesPerView !== slidesPerView) {
                slidesPerView = newSlidesPerView;
                createDots();
            }
            goToSlide(currentIndex);
        }, 100);
    });
    
    // Inicialización
    function init() {
        slidesPerView = getSlidesPerView();
        createDots();
        goToSlide(0);
        startAutoplay();
    }
    
    init();
})();

// ===== FAQ ACORDEÓN =====
(function() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Cerrar todos
                faqItems.forEach(i => i.classList.remove('active'));
                
                // Abrir el clickeado si estaba cerrado
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });
})();
