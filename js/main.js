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

// ===== GALERÍA CON LIGHTBOX =====
(function() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const showMoreBtn = document.getElementById('gallery-show-more');
    const hiddenItems = document.querySelectorAll('.gallery-item.hidden-item');

    let currentIndex = 0;
    let visibleImages = [];

    function updateVisibleImages() {
        visibleImages = Array.from(document.querySelectorAll('.gallery-item:not(.hidden-item), .gallery-item.shown'));
    }

    function openLightbox(index) {
        updateVisibleImages();
        currentIndex = index;
        if (visibleImages[currentIndex]) {
            const img = visibleImages[currentIndex].querySelector('img');
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showPrev() {
        updateVisibleImages();
        currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
        const img = visibleImages[currentIndex].querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
    }

    function showNext() {
        updateVisibleImages();
        currentIndex = (currentIndex + 1) % visibleImages.length;
        const img = visibleImages[currentIndex].querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
    }

    // Event listeners
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            updateVisibleImages();
            const visibleIndex = visibleImages.indexOf(item);
            if (visibleIndex !== -1) {
                openLightbox(visibleIndex);
            }
        });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);
    if (lightboxNext) lightboxNext.addEventListener('click', showNext);

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showPrev();
            if (e.key === 'ArrowRight') showNext();
        });
    }

    // Mostrar más fotos
    if (showMoreBtn && hiddenItems.length > 0) {
        showMoreBtn.addEventListener('click', () => {
            hiddenItems.forEach(item => {
                item.classList.remove('hidden-item');
                item.classList.add('shown');
                item.style.display = '';
            });
            showMoreBtn.style.display = 'none';
        });
    }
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
