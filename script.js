/* ==========================================
   AFRO BUSINESS CLUB - SHARED SCRIPT
   Interactions, Modal, Video Players
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar Scroll Reactive Effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 40) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Mobile Hamburger Menu Drawer Toggle
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = menuToggle ? menuToggle.querySelector('i') : null;

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const isOpen = mobileMenu.classList.contains('active');
            if (menuIcon) {
                if (isOpen) {
                    menuIcon.className = 'fa-solid fa-xmark';
                } else {
                    menuIcon.className = 'fa-solid fa-bars';
                }
            }
        });
    }

    // Close mobile menu on clicking any link with class 'mobile-nav-link'
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu) {
                mobileMenu.classList.remove('active');
            }
            if (menuIcon) {
                menuIcon.className = 'fa-solid fa-bars';
            }
        });
    });

    // Smooth Scroll Offset Adjustment
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 90;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Load YouTube API script dynamically if horizontal video holders exist on the page
    if (document.getElementById('player-H1')) {
        const tag = document.createElement('script');
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }

    // Interactive Modal for Application (shared default fallback RSVP behavior)
    const modalOverlay = document.getElementById('rsvpModal');
    const modalContainer = modalOverlay ? modalOverlay.querySelector('.modal-container') : null;
    const openModalBtns = document.querySelectorAll('.trigger-modal');

    // Content Configurations for Popups
    const popupConfigs = {
        'default': {
            badge: 'Accès Membres',
            title: 'Rejoindre l\'écosystème',
            subtitle: 'Entrez vos informations ci-dessous pour initier votre candidature auprès de notre équipe.',
            formHTML: `
                <div class="form-group">
                    <label class="form-label">Nom complet</label>
                    <input type="text" class="form-input" placeholder="Ex. Sarah Jenkins" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Email professionnel</label>
                    <input type="email" class="form-input" placeholder="sarah@entreprise.com" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Téléphone</label>
                    <input type="tel" class="form-input" placeholder="+1 (514) 000-0000" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Entreprise & Poste</label>
                    <input type="text" class="form-input" placeholder="Ex. CEO, EcomSaaS" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px;">Soumettre ma demande</button>
            `
        }
    };

    if (openModalBtns.length > 0 && modalOverlay) {
        openModalBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const eventKey = btn.getAttribute('data-event') || 'default';
                const config = popupConfigs[eventKey] || popupConfigs['default'];

                if (modalContainer) {
                    modalContainer.innerHTML = `
                        <button class="modal-close" id="closeModal" aria-label="Close modal">&times;</button>
                        <div class="badge"><span class="badge-dot"></span> ${config.badge}</div>
                        <h3 style="font-size: 1.8rem; font-weight: 700; margin-bottom: 8px; font-family: var(--font-display); color: var(--text-primary);">${config.title}</h3>
                        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 24px; line-height: 1.5;">${config.subtitle}</p>
                        <form id="dynamicRsvpForm">
                            ${config.formHTML}
                        </form>
                    `;

                    // Re-bind Close Button
                    const newCloseBtn = document.getElementById('closeModal');
                    if (newCloseBtn) {
                        newCloseBtn.addEventListener('click', closeModal);
                    }

                    // Re-bind Form Submit
                    const newForm = document.getElementById('dynamicRsvpForm');
                    if (newForm) {
                        newForm.addEventListener('submit', handleFormSubmit);
                    }
                }

                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });
    }

    function closeModal() {
        if (modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    function handleFormSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        
        if (submitBtn) {
            submitBtn.textContent = 'Envoi en cours...';
            submitBtn.disabled = true;
        }

        setTimeout(() => {
            form.innerHTML = `
                <div style="text-align: center; padding: 30px 10px;">
                    <div style="width: 54px; height: 54px; border-radius: 50%; background: var(--accent-gold-light); border: 1px solid var(--accent-gold); color: var(--accent-gold); display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; font-size: 1.5rem;">✓</div>
                    <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 12px; font-family: var(--font-display); color: var(--text-primary);">Demande Reçue</h3>
                    <p style="color: var(--text-muted); font-size: 0.925rem; line-height: 1.6; margin-bottom: 24px;">Merci ! Notre équipe vous contactera par téléphone ou par email sous 24 heures.</p>
                    <button class="btn btn-secondary" id="closeConfirmationBtn">Fermer la fenêtre</button>
                </div>
            `;
            const closeConfBtn = document.getElementById('closeConfirmationBtn');
            if (closeConfBtn) {
                closeConfBtn.addEventListener('click', closeModal);
            }
        }, 1000);
    }

    // Testimonials Mobile Slider
    (function initTestimonialsSlider() {
        const viewport = document.querySelector('.testimonials-slider-viewport');
        const grid = document.getElementById('testimonialsGrid');
        const dots = Array.from(document.querySelectorAll('.testimonials-dot'));
        if (!viewport || !grid || dots.length === 0) return;

        let currentIndex = 0;
        let startX = 0;
        let currentX = 0;
        let isSwiping = false;

        function updateSlider() {
            const isMobile = window.innerWidth < 768;
            if (!isMobile) {
                grid.style.transform = '';
                return;
            }
            grid.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        function goTo(index) {
            currentIndex = index;
            updateSlider();
        }

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-slide') || '0', 10);
                goTo(index);
            });
        });

        // Add swipe support for mobile
        viewport.addEventListener('touchstart', (e) => {
            if (window.innerWidth >= 768) return;
            startX = e.touches[0].clientX;
            isSwiping = true;
        }, { passive: true });

        viewport.addEventListener('touchmove', (e) => {
            if (!isSwiping) return;
            currentX = e.touches[0].clientX;
        }, { passive: true });

        viewport.addEventListener('touchend', () => {
            if (!isSwiping) return;
            const diffX = startX - currentX;
            if (Math.abs(diffX) > 50) {
                if (diffX > 0 && currentIndex < dots.length - 1) {
                    currentIndex++;
                } else if (diffX < 0 && currentIndex > 0) {
                    currentIndex--;
                }
                updateSlider();
            }
            isSwiping = false;
        });

        // Update state on load and resize
        updateSlider();
        window.addEventListener('resize', updateSlider);
    })();
});

// YouTube Player Controller for atmosphere videos
const players = {};

window.onYouTubeIframeAPIReady = function() {
    const isMobile = window.innerWidth < 768;

    // Horizontal Video H1 (Autoplay)
    const h1Container = document.getElementById('player-H1')?.closest('.video-player-card');
    if (h1Container) {
        initializePlayer('player-H1', 'UdeICLpiMc8', h1Container, true);
    }
    
    // Horizontal Video H2 (Autoplay, hidden on mobile)
    const h2Container = document.getElementById('player-H2')?.closest('.video-player-card');
    if (h2Container) {
        initializePlayer('player-H2', 'mdO_z-W4t-w', h2Container, true);
    }
};

function initializePlayer(elementId, videoId, container, shouldAutoplay) {
    const overlay = container.querySelector(".video-play-overlay");
    const playIcon = container.querySelector(".play-icon i");

    if (!window.YT || !window.YT.Player) return;

    players[elementId] = new YT.Player(elementId, {
        videoId: videoId,
        playerVars: {
            autoplay: shouldAutoplay ? 1 : 0,
            mute: 1, // Enforce permanently muted state
            loop: 1,
            playlist: videoId,
            controls: 0,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            origin: window.location.origin
        },
        events: {
            onReady: (event) => {
                if (shouldAutoplay) {
                    event.target.playVideo();
                    setVideoPlayingState(container, overlay, playIcon);
                } else {
                    setVideoPausedState(container, overlay, playIcon);
                }
            },
            onStateChange: (event) => {
                if (event.data === YT.PlayerState.PLAYING) {
                    setVideoPlayingState(container, overlay, playIcon);
                } else if (event.data === YT.PlayerState.PAUSED) {
                    setVideoPausedState(container, overlay, playIcon);
                }
            }
        }
    });
}

window.togglePlayer = function(elementId, videoId, container) {
    let player = players[elementId];
    if (!player) return;

    const overlay = container.querySelector(".video-play-overlay");
    const playIcon = container.querySelector(".play-icon i");

    if (typeof player.getPlayerState !== 'function') return;

    const state = player.getPlayerState();
    if (state === YT.PlayerState.PLAYING) {
        player.pauseVideo();
        setVideoPausedState(container, overlay, playIcon);
    } else {
        player.playVideo();
        setVideoPlayingState(container, overlay, playIcon);
    }
};

function setVideoPlayingState(container, overlay, playIcon) {
    if (playIcon) playIcon.className = "fa-solid fa-pause";
    if (overlay) {
        overlay.style.opacity = "0";
        overlay.style.pointerEvents = "none";
    }
}

function setVideoPausedState(container, overlay, playIcon) {
    if (playIcon) playIcon.className = "fa-solid fa-play ml-1";
    if (overlay) {
        overlay.style.opacity = "1";
        overlay.style.pointerEvents = "auto";
        overlay.style.backdropFilter = "blur(4px)";
        overlay.style.webkitBackdropFilter = "blur(4px)";
        overlay.style.backgroundColor = "rgba(5, 5, 5, 0.4)";
    }
}
