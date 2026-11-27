/*!
* Start Bootstrap - Agency v7.0.12 (https://startbootstrap.com/theme/agency)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-agency/blob/master/LICENSE)
*/

window.addEventListener('DOMContentLoaded', () => {

    // Navbar shrink function (na podstránkách bez masthead je navbar zmenšený trvale)
    const hasMasthead = Boolean(document.querySelector('header.masthead'));
    const navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (hasMasthead && window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink');
        } else {
            navbarCollapsible.classList.add('navbar-shrink');
        }
    };

    navbarShrink();
    document.addEventListener('scroll', navbarShrink, { passive: true });

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.forEach(responsiveNavItem => {
        responsiveNavItem.addEventListener('click', () => {
            if (navbarToggler && window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // -----------------------------------------------------------------------
    // 1. Zvětšení fotky (Lightbox) s přepínáním Další / Předchozí
    // -----------------------------------------------------------------------
    const lightboxEl = document.getElementById('lightboxModal');
    const lightboxLinks = Array.from(document.querySelectorAll('.js-lightbox'));
    let currentGallery = [];
    let currentIndex = 0;
    let lightboxInstance = null;

    const imageEl = document.getElementById('lightboxImage');
    const titleEl = document.getElementById('lightboxTitle');
    const counterEl = document.getElementById('lightboxCounter');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    const lightboxInquireBtn = document.getElementById('lightboxInquireBtn');

    function updateLightboxSlide(index) {
        if (!currentGallery.length) return;
        currentIndex = (index + currentGallery.length) % currentGallery.length;
        const link = currentGallery[currentIndex];
        const titleText = link.dataset.title || '';

        imageEl.style.opacity = '0.35';
        setTimeout(() => {
            imageEl.src = link.getAttribute('href');
            imageEl.alt = titleText;
            titleEl.textContent = titleText;
            if (counterEl) {
                counterEl.textContent = `${currentIndex + 1} / ${currentGallery.length}`;
            }
            if (lightboxInquireBtn) {
                lightboxInquireBtn.dataset.item = titleText;
            }
            imageEl.style.opacity = '1';
        }, 110);
    }

    if (lightboxEl && window.bootstrap) {
        lightboxInstance = new bootstrap.Modal(lightboxEl);

        lightboxLinks.forEach(link => {
            link.addEventListener('click', event => {
                event.preventDefault();
                const group = link.dataset.gallery || 'all';
                currentGallery = lightboxLinks.filter(item => {
                    if ((item.dataset.gallery || 'all') !== group) return false;
                    const filterParent = item.closest('.js-filter-item, .js-vanoce-item, .js-portfolio-item');
                    return !filterParent || !filterParent.classList.contains('is-hidden');
                });
                const idx = currentGallery.indexOf(link);
                updateLightboxSlide(idx >= 0 ? idx : 0);
                lightboxInstance.show();
            });
        });

        if (prevBtn) {
            prevBtn.addEventListener('click', () => updateLightboxSlide(currentIndex - 1));
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => updateLightboxSlide(currentIndex + 1));
        }

        document.addEventListener('keydown', event => {
            if (!lightboxEl.classList.contains('show')) return;
            if (event.key === 'ArrowLeft') {
                updateLightboxSlide(currentIndex - 1);
            } else if (event.key === 'ArrowRight') {
                updateLightboxSlide(currentIndex + 1);
            }
        });
    }

    // -----------------------------------------------------------------------
    // 1b. Přepínání mezi „Pohádkovou scénou“ a „Reálnou fotkou z dílny“ v Portfoliu
    // -----------------------------------------------------------------------
    document.querySelectorAll('.view-switch-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.targetImg;
            const newSrc = btn.dataset.src;
            const img = targetId ? document.getElementById(targetId) : null;
            if (!img || !newSrc) return;

            const group = btn.closest('.modal-view-switch');
            if (group) {
                group.querySelectorAll('.view-switch-btn').forEach(b => b.classList.remove('is-active'));
            }
            btn.classList.add('is-active');

            img.style.opacity = '0.3';
            setTimeout(() => {
                img.src = newSrc;
                img.style.opacity = '1';
            }, 120);
        });
    });

    // -----------------------------------------------------------------------
    // 1c. Filtrování v sekcích Propisky a Klíčenky + Vánoce
    // -----------------------------------------------------------------------
    const filterBtns = Array.from(document.querySelectorAll('.craft-filter-btn[data-filter]'));
    const filterItems = Array.from(document.querySelectorAll('.js-filter-item'));

    if (filterBtns.length && filterItems.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const cat = btn.dataset.filter || 'all';
                filterBtns.forEach(b => b.classList.toggle('is-active', b === btn));

                filterItems.forEach(item => {
                    const match = cat === 'all' || item.dataset.cat === cat;
                    item.classList.toggle('is-hidden', !match);
                });
            });
        });
    }

    const vanoceFilterBtns = Array.from(document.querySelectorAll('.craft-filter-btn[data-vanoce-filter]'));
    const vanoceFilterItems = Array.from(document.querySelectorAll('.js-vanoce-item'));

    if (vanoceFilterBtns.length && vanoceFilterItems.length) {
        vanoceFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const vcat = btn.dataset.vanoceFilter || 'all';
                vanoceFilterBtns.forEach(b => b.classList.toggle('is-active', b === btn));

                vanoceFilterItems.forEach(item => {
                    const match = vcat === 'all' || item.dataset.vcat === vcat;
                    item.classList.toggle('is-hidden', !match);
                });
            });
        });
    }

    const portfolioFilterBtns = Array.from(document.querySelectorAll('.craft-filter-btn[data-portfolio-filter]'));
    const portfolioFilterItems = Array.from(document.querySelectorAll('.js-portfolio-item'));

    if (portfolioFilterBtns.length && portfolioFilterItems.length) {
        portfolioFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const pcat = btn.dataset.portfolioFilter || 'all';
                portfolioFilterBtns.forEach(b => b.classList.toggle('is-active', b === btn));

                portfolioFilterItems.forEach(item => {
                    const match = pcat === 'all' || item.dataset.pcat === pcat;
                    item.classList.toggle('is-hidden', !match);
                });
            });
        });
    }

    // -----------------------------------------------------------------------
    // 2. Rychlá poptávka z detailu výtvoru -> rovnou předvyplní kontakt
    //    (pokud jsme na podstránce bez formuláře, přesměruje na kontakt.html?poptavka=...)
    // -----------------------------------------------------------------------
    function prefillAndScrollToContact(itemName) {
        const contactSection = document.getElementById('contact');
        const messageInput = document.getElementById('message');

        document.querySelectorAll('.modal.show').forEach(modalEl => {
            const instance = window.bootstrap ? bootstrap.Modal.getInstance(modalEl) : null;
            if (instance) instance.hide();
        });

        if (!contactSection || !messageInput) {
            const query = itemName ? `?poptavka=${encodeURIComponent(itemName)}` : '';
            window.location.href = `kontakt.html${query}#contact`;
            return;
        }

        setTimeout(() => {
            contactSection.scrollIntoView({ behavior: 'smooth' });
            if (itemName) {
                const currentVal = messageInput.value.trim();
                if (!currentVal || currentVal.startsWith('Dobrý den, zaujal mě')) {
                    messageInput.value = `Dobrý den, zaujal mě Váš výtvor „${itemName}“ a chtěl(a) bych se zeptat na možnost výroby nebo dostupnost.`;
                }
                setTimeout(() => messageInput.focus({ preventScroll: true }), 550);
            }
        }, 220);
    }

    // Automatické předvyplnění formuláře na kontakt.html při příchodu z podstránky (?poptavka=...)
    const urlParams = new URLSearchParams(window.location.search);
    const inquiredItem = urlParams.get('poptavka');
    if (inquiredItem) {
        const messageInput = document.getElementById('message');
        if (messageInput && !messageInput.value.trim()) {
            messageInput.value = `Dobrý den, zaujal mě Váš výtvor „${inquiredItem}“ a chtěl(a) bych se zeptat na možnost výroby nebo dostupnost.`;
            setTimeout(() => messageInput.focus({ preventScroll: true }), 400);
        }
    }

    document.querySelectorAll('.js-inquire-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            prefillAndScrollToContact(btn.dataset.item || '');
        });
    });

    if (lightboxInquireBtn) {
        lightboxInquireBtn.addEventListener('click', () => {
            prefillAndScrollToContact(lightboxInquireBtn.dataset.item || '');
        });
    }

    document.querySelectorAll('[data-inquiry]').forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();
            prefillAndScrollToContact(link.dataset.inquiry || '');
        });
    });

    // -----------------------------------------------------------------------
    // 3. Jemné objevování prvků při scrollování (.reveal)
    // -----------------------------------------------------------------------
    const revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px' });

        revealItems.forEach(item => {
            const siblings = item.parentElement && item.parentElement.classList.contains('row')
                ? [...item.parentElement.children]
                : [];
            const index = siblings.indexOf(item);
            if (index > 0) {
                item.style.setProperty('--reveal-delay', (index % 3) * 0.11 + 's');
            }
            revealObserver.observe(item);
        });
    } else {
        revealItems.forEach(item => item.classList.add('is-visible'));
    }

    // -----------------------------------------------------------------------
    // 4. Tlačítko Zpět nahoru + Parallax bočních dekorací
    // -----------------------------------------------------------------------
    const backToTopBtn = document.getElementById('backToTop');
    const sceneryItems = Array.from(document.querySelectorAll('.scenery-item[data-parallax]'));

    function handleScrollEffects() {
        const sy = window.scrollY;
        if (backToTopBtn) {
            if (sy > 420) {
                backToTopBtn.classList.add('is-visible');
            } else {
                backToTopBtn.classList.remove('is-visible');
            }
        }
        sceneryItems.forEach(el => {
            const factor = parseFloat(el.dataset.parallax || '0.1');
            const offset = (sy * factor) % 180;
            el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });
    }

    handleScrollEffects();
    window.addEventListener('scroll', handleScrollEffects, { passive: true });

    // -----------------------------------------------------------------------
    // 5. Automatické sezónní téma podle ročního období (řízené z js/season.js)
    // -----------------------------------------------------------------------
    const VALID_SEASONS = ['spring', 'summer', 'autumn', 'winter'];

    function resolveActiveSeason() {
        const preset = window.JESKYNACCI_SEASON || document.documentElement.getAttribute('data-season');
        if (preset && VALID_SEASONS.includes(preset)) {
            return preset;
        }
        const month = new Date().getMonth() + 1;
        if (month >= 3 && month <= 5) return 'spring';
        if (month >= 6 && month <= 8) return 'summer';
        if (month >= 9 && month <= 11) return 'autumn';
        return 'winter';
    }

    const activeSeason = resolveActiveSeason();
    document.documentElement.setAttribute('data-season', activeSeason);
    const activeParticleMode = activeSeason;

    // -----------------------------------------------------------------------
    // 6. Jemné 3D naklonění karet za kurzorem myši (.js-tilt)
    // -----------------------------------------------------------------------
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (!prefersReducedMotion && isFinePointer) {
        document.querySelectorAll('.js-tilt').forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                const rotateX = (-y * 4.2).toFixed(2);
                const rotateY = (x * 4.2).toFixed(2);
                card.style.transform = `translateY(-6px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // -----------------------------------------------------------------------
    // 7. Živé plátno s ilustrovanými lesními a řemeslnými mini-assety
    //    (lístky, pětilisté kvítky, okvětní plátky, klubíčka vlny, světlušky)
    // -----------------------------------------------------------------------
    const canvas = document.getElementById('ambientCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = {
        x: width * 0.5,
        y: height * 0.4,
        vx: 0,
        vy: 0,
        lastX: width * 0.5,
        lastY: height * 0.4,
        active: false
    };

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }, { passive: true });

    window.addEventListener('mousemove', e => {
        mouse.vx = e.clientX - mouse.lastX;
        mouse.vy = e.clientY - mouse.lastY;
        mouse.lastX = mouse.x = e.clientX;
        mouse.lastY = mouse.y = e.clientY;
        mouse.active = true;

        document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    }, { passive: true });

    const PARTICLE_PALETTES = {
        firefly: ['rgba(225, 250, 160, 0.72)', 'rgba(248, 232, 145, 0.68)', 'rgba(180, 240, 175, 0.62)'],
        leaf: ['rgba(195, 238, 165, 0.55)', 'rgba(160, 215, 135, 0.52)', 'rgba(230, 245, 180, 0.5)'],
        autumnLeaf: ['rgba(244, 174, 82, 0.76)', 'rgba(226, 118, 62, 0.74)', 'rgba(248, 208, 108, 0.72)', 'rgba(196, 86, 52, 0.7)'],
        wool: ['rgba(251, 245, 232, 0.58)', 'rgba(240, 228, 185, 0.54)', 'rgba(215, 238, 200, 0.52)'],
        flower: ['rgba(251, 246, 232, 0.68)', 'rgba(250, 235, 155, 0.66)', 'rgba(248, 208, 195, 0.62)'],
        petal: ['rgba(250, 238, 150, 0.68)', 'rgba(250, 205, 215, 0.64)', 'rgba(251, 248, 235, 0.68)', 'rgba(205, 242, 175, 0.64)'],
        snowflake: ['rgba(255, 253, 245, 0.8)', 'rgba(230, 246, 255, 0.75)', 'rgba(251, 245, 232, 0.76)'],
        star: ['rgba(255, 236, 145, 0.82)', 'rgba(255, 215, 120, 0.76)', 'rgba(255, 248, 200, 0.8)']
    };

    const PARTICLE_COUNT = prefersReducedMotion
        ? 0
        : Math.min(36, Math.max(18, Math.floor(window.innerWidth / 42)));
    const particles = [];

    function pickShapeForMode(mode) {
        const r = Math.random();
        if (mode === 'spring') return r < 0.42 ? 'flower' : (r < 0.77 ? 'petal' : 'leaf');
        if (mode === 'summer') return r < 0.48 ? 'firefly' : (r < 0.82 ? 'leaf' : 'flower');
        if (mode === 'autumn') return r < 0.68 ? 'autumnLeaf' : (r < 0.88 ? 'firefly' : 'wool');
        if (mode === 'winter') return r < 0.66 ? 'snowflake' : (r < 0.9 ? 'star' : 'firefly');
        return r < 0.65 ? 'firefly' : 'leaf';
    }

    function getVerticalVelocity(shape) {
        // Sníh a podzimní listí se jemně snáší dolů, jarní a letní prvky lehce stoupají
        if (shape === 'snowflake' || shape === 'autumnLeaf') {
            return 0.55 + Math.random() * 0.75;
        }
        return -0.18 - Math.random() * 0.35;
    }

    function pickParticleColor(mode) {
        const list = PARTICLE_PALETTES[mode] || PARTICLE_PALETTES.firefly;
        return list[Math.floor(Math.random() * list.length)];
    }

    function createParticle(isBurst = false, bx = 0, by = 0) {
        const angle = Math.random() * Math.PI * 2;
        const baseSpeed = isBurst ? (0.9 + Math.random() * 1.6) : (0.14 + Math.random() * 0.38);
        const shape = pickShapeForMode(activeParticleMode);

        return {
            x: isBurst ? bx : Math.random() * width,
            y: isBurst ? by : Math.random() * height,
            vx: Math.cos(angle) * baseSpeed,
            vy: isBurst ? Math.sin(angle) * baseSpeed - 0.35 : getVerticalVelocity(shape),
            size: isBurst ? (3.5 + Math.random() * 4.5) : (4 + Math.random() * 6.5),
            phase: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.018,
            angle: Math.random() * Math.PI * 2,
            shape,
            color: pickParticleColor(shape),
            life: isBurst ? 1 : null
        };
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(createParticle(false));
    }

    window.addEventListener('click', e => {
        if (prefersReducedMotion || particles.length > PARTICLE_COUNT + 16) return;
        if (e.target.closest('.btn, .nav-link, .modal')) return;
        for (let i = 0; i < 5; i++) {
            particles.push(createParticle(true, e.clientX, e.clientY));
        }
    }, { passive: true });

    function drawParticle(p, pulse) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        const alpha = p.life !== null ? p.life : (0.35 + 0.45 * pulse);
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;

        if (p.shape === 'leaf' || p.shape === 'autumnLeaf') {
            // Ilustrovaný lesní / podzimní lístek se středovou žilkou
            const s = p.size * 1.3;
            ctx.beginPath();
            ctx.moveTo(-s, 0);
            ctx.quadraticCurveTo(0, -s * 0.75, s, 0);
            ctx.quadraticCurveTo(0, s * 0.75, -s, 0);
            ctx.fill();
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(-s * 1.15, 0);
            ctx.lineTo(s * 0.7, 0);
            ctx.stroke();
        } else if (p.shape === 'flower') {
            // Pětilistý luční kvítek se středem
            const r = p.size * 0.52;
            const d = p.size * 0.65;
            for (let k = 0; k < 5; k++) {
                const a = (k * Math.PI * 2) / 5;
                ctx.beginPath();
                ctx.arc(Math.cos(a) * d, Math.sin(a) * d, r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = 'rgba(245, 205, 95, 0.85)';
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.75, 0, Math.PI * 2);
            ctx.fill();
        } else if (p.shape === 'petal') {
            // Jarní okvětní plátek (kapkovitý tvar)
            const s = p.size * 1.15;
            ctx.beginPath();
            ctx.moveTo(0, -s);
            ctx.bezierCurveTo(s * 0.9, -s * 0.3, s * 0.8, s * 0.8, 0, s);
            ctx.bezierCurveTo(-s * 0.8, s * 0.8, -s * 0.9, -s * 0.3, 0, -s);
            ctx.fill();
        } else if (p.shape === 'wool') {
            // Měkké klubíčko / chomáček vlny
            const r = p.size * 0.85;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 5;
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = 'rgba(52, 97, 44, 0.25)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.55, 0.3, Math.PI * 1.4);
            ctx.stroke();
        } else if (p.shape === 'snowflake') {
            // Jemná šestiramenná sněhová vločka (Vánoce)
            const r = p.size * 1.15;
            ctx.lineWidth = 1.2;
            ctx.lineCap = 'round';
            for (let k = 0; k < 3; k++) {
                const a = (k * Math.PI) / 3;
                const dx = Math.cos(a) * r;
                const dy = Math.sin(a) * r;
                ctx.beginPath();
                ctx.moveTo(-dx, -dy);
                ctx.lineTo(dx, dy);
                ctx.stroke();
            }
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
            ctx.fill();
        } else if (p.shape === 'star') {
            // Vánoční zlatá hvězdička
            const r = p.size * 1.15;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 8;
            ctx.beginPath();
            for (let k = 0; k < 8; k++) {
                const rad = k % 2 === 0 ? r : r * 0.38;
                const a = (k * Math.PI) / 4;
                if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
                else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
            }
            ctx.closePath();
            ctx.fill();
        } else {
            // Kouzelná lesní světluška
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.48 * (0.65 + 0.35 * pulse), 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }

    function animate() {
        // Vykreslení sezónních ilustrovaných mini-assetů na pozadí
        ctx.clearRect(0, 0, width, height);

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.phase += 0.02;
            p.angle += p.spin;
            const pulse = (Math.sin(p.phase) + 1) * 0.5;

            p.x += p.vx + Math.sin(p.phase * 0.75) * 0.22;
            p.y += p.vy * 0.45;

            if (mouse.active) {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 125 && dist > 1) {
                    const force = (125 - dist) / 125;
                    p.x += (dx / dist) * force * 1.1 + mouse.vx * 0.02 * force;
                    p.y += (dy / dist) * force * 1.1 + mouse.vy * 0.02 * force;
                }
            }

            if (p.life !== null) {
                p.life -= 0.018;
                if (p.life <= 0) {
                    particles.splice(i, 1);
                    continue;
                }
            } else {
                if (p.y < -24) {
                    p.y = height + 20;
                    p.x = Math.random() * width;
                    p.shape = pickShapeForMode(activeParticleMode);
                    p.color = pickParticleColor(p.shape);
                    p.vy = getVerticalVelocity(p.shape);
                } else if (p.y > height + 24) {
                    p.y = -20;
                    p.x = Math.random() * width;
                    p.shape = pickShapeForMode(activeParticleMode);
                    p.color = pickParticleColor(p.shape);
                    p.vy = getVerticalVelocity(p.shape);
                }
                if (p.x < -24) p.x = width + 20;
                if (p.x > width + 24) p.x = -20;
            }

            drawParticle(p, pulse);
        }

        mouse.vx *= 0.9;
        mouse.vy *= 0.9;
        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
});
