document.addEventListener('DOMContentLoaded', () => {
    /* =========================================================
       FAQ ACCORDION
    ========================================================= */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item) => {
        const header = item.querySelector('.faq-header') || item;
        const icon = item.querySelector('.faq-icon');

        header.addEventListener('click', () => {
            item.classList.toggle('is-open');
            if (icon) icon.textContent = item.classList.contains('is-open') ? '–' : '+';
        });
    });

    /* =========================================================
       SMOOTH SCROLL
    ========================================================= */
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const href = link.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    /* =========================================================
       HERO → PRICING SCROLL
    ========================================================= */
    const heroButton = document.querySelector('.hero-button');
    const pricingSection = document.querySelector('#pricing');
    if (heroButton && pricingSection) {
        heroButton.addEventListener('click', () => {
            pricingSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    /* =========================================================
       ACTIVE STATE FOR HEADER NAV
    ========================================================= */
    const headerLinks = document.querySelectorAll('.site-header .header-nav a[href^="#"]');
    function updateActiveLink() {
        const scrollPos = window.scrollY + 90;

        headerLinks.forEach((link) => {
            const href = link.getAttribute('href');
            if (!href || href === '#') return;

            const section = document.querySelector(href);
            if (!section) return;

            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;

            if (scrollPos >= top && scrollPos < bottom) link.classList.add('is-active');
            else link.classList.remove('is-active');
        });
    }
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    /* =========================================================
       MODAL: UPLOAD PHOTO
    ========================================================= */
    const uploadButtons = document.querySelectorAll('.upload-btn');
    const modal = document.querySelector('#uploadModal');
    const overlay = document.querySelector('.modal-overlay');
    const closeBtn = document.querySelector('.close-modal');

    const uploadFormEl = document.getElementById('uploadForm');
    const fileInputEl = document.getElementById('fileInput');
    const previewImage = document.getElementById('previewImage');
    const previewBlock = document.querySelector('.preview');

    function openModal() {
        if (!modal || !overlay) return;
        modal.classList.remove('hidden');
        overlay.classList.remove('hidden');
    }

    function closeModal() {
        if (!modal || !overlay) return;
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
    }

    uploadButtons.forEach((btn) => btn.addEventListener('click', openModal));
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    if (overlay) {
        overlay.addEventListener('click', (event) => {
            if (event.target === overlay) closeModal();
        });
    }

    if (fileInputEl && previewImage && previewBlock) {
        fileInputEl.addEventListener('change', (event) => {
            const file = event.target.files && event.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (e) => {
                previewImage.src = e.target.result;
                previewBlock.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        });
    }

    /* =========================================================
       VIDEO: REPLACE THUMB WITH YOUTUBE IFRAME
    ========================================================= */
    const videoBtn = document.querySelector('.video-play-btn');
    const videoContainer = document.querySelector('.video-container');
    if (videoBtn && videoContainer) {
        videoBtn.addEventListener('click', () => {
            const embedUrl = 'https://www.youtube.com/embed/VIDEO_ID?autoplay=1&rel=0';
            videoContainer.innerHTML = `
        <iframe
          width="100%"
          height="500"
          style="border-radius:24px;"
          src="${embedUrl}"
          title="How ReRoom AI works"
          frameborder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowfullscreen
        ></iframe>
      `;
        });
    }

    /* =========================================================
       SCROLL TO TOP BUTTON
    ========================================================= */
    const scrollTopBtn = document.querySelector('.scroll-top');
    if (scrollTopBtn) {
        const SCROLL_SHOW_Y = 400;

        window.addEventListener('scroll', () => {
            if (window.scrollY > SCROLL_SHOW_Y) scrollTopBtn.classList.add('is-visible');
            else scrollTopBtn.classList.remove('is-visible');
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* =========================================================
       TOAST NOTIFICATIONS
    ========================================================= */
    const toastContainer = document.getElementById('toastContainer');
    function showToast(message) {
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toastContainer.appendChild(toast);

        setTimeout(() => toast.classList.add('hide'), 2000);
        setTimeout(() => toast.remove(), 2600);
    }

    /* =========================================================
       SCROLL REVEAL
    ========================================================= */
    const revealSections = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealSections.length) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        revealSections.forEach((section) => observer.observe(section));
    } else {
        revealSections.forEach((section) => section.classList.add('is-visible'));
    }

    /* =========================================================
       STICKY MINI CTA
    ========================================================= */
    const stickyCta = document.getElementById('stickyCta');
    if (stickyCta) {
        const heroSection = document.querySelector('.hero');
        const footer = document.querySelector('.footer');
        const ctaSection = document.querySelector('.cta');
        const stickyBtn = stickyCta.querySelector('.sticky-cta-btn');

        if (stickyBtn) stickyBtn.addEventListener('click', openModal);

        function updateStickyCta() {
            const scrollY = window.scrollY || window.pageYOffset;
            const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

            const heroBottom = heroSection ? heroSection.offsetTop + heroSection.offsetHeight : 400;
            const footerTop = footer ? footer.offsetTop : Infinity;
            const ctaTop = ctaSection ? ctaSection.offsetTop : Infinity;

            const nearFooter =
                scrollY + viewportHeight > footerTop - 160 ||
                scrollY + viewportHeight > ctaTop - 80;

            if (scrollY > heroBottom && !nearFooter) stickyCta.classList.add('is-visible');
            else stickyCta.classList.remove('is-visible');
        }

        window.addEventListener('scroll', updateStickyCta);
        window.addEventListener('resize', updateStickyCta);
        updateStickyCta();
    }

    /* =========================================================
       RESULTS: Fake generation + Style switcher
    ========================================================= */
    const resultsSection = document.querySelector('.results');
    const resultsEmpty = document.getElementById('resultsEmpty');
    const resultsGrid = document.getElementById('resultsGrid');
    const resultsStatus = document.getElementById('resultsStatus');
    const progressBar = document.getElementById('resultsProgressBar');

    const demoGenerateBtn = document.getElementById('demoGenerateBtn');
    const openUploadInResults = document.querySelector('[data-open-upload]');

    const styleSwitcher = document.getElementById('styleSwitcher');
    const styleButtons = styleSwitcher ? Array.from(styleSwitcher.querySelectorAll('.style-pill')) : [];

    let isGenerating = false;
    let currentStyle = 'modern';

    function setStatus(text, progress) {
        if (resultsStatus) resultsStatus.textContent = text || '';
        if (progressBar && typeof progress === 'number') {
            progressBar.style.width = `${Math.max(0, Math.min(100, progress))}%`;
        }
    }

    function buildPicsumUrl(style, type, n) {
        return `https://picsum.photos/seed/reroom-${style}-${type}-${n}/800/520`;
    }

    function preloadImages(urls, onDone) {
        if (!urls.length) return onDone?.();

        let done = 0;
        const finish = () => {
            done += 1;
            if (done >= urls.length) onDone?.();
        };

        const safety = setTimeout(() => onDone?.(), 1200);

        urls.forEach((url) => {
            const img = new Image();
            img.onload = () => { clearTimeout(safety); finish(); };
            img.onerror = () => { clearTimeout(safety); finish(); };
            img.src = url;
        });
    }

    function setActiveStyleButton(activeBtn) {
        styleButtons.forEach((btn) => {
            const isActiveBtn = btn === activeBtn;
            btn.classList.toggle('is-active', isActiveBtn);
            btn.setAttribute('aria-selected', isActiveBtn ? 'true' : 'false');
        });
    }

    function showResultsUI() {
        if (resultsEmpty) resultsEmpty.classList.add('hidden');
        if (resultsGrid) resultsGrid.classList.remove('hidden');
        if (styleSwitcher) styleSwitcher.classList.remove('hidden');
    }

    function applyStyle(style, { microLoading = true } = {}) {
        if (!resultsSection || !resultsGrid) return;

        const cards = Array.from(resultsGrid.querySelectorAll('.result-card'));
        if (!cards.length) return;

        currentStyle = style;

        const urls = [];
        cards.forEach((_, idx) => {
            const n = idx + 1;
            urls.push(buildPicsumUrl(style, 'before', n));
            urls.push(buildPicsumUrl(style, 'after', n));
        });

        if (microLoading) resultsSection.classList.add('is-loading');

        preloadImages(urls, () => {
            cards.forEach((card, idx) => {
                const n = idx + 1;
                const before = card.querySelector('.result-before');
                const after = card.querySelector('.result-after');
                if (before) before.src = buildPicsumUrl(style, 'before', n);
                if (after) after.src = buildPicsumUrl(style, 'after', n);
            });

            setTimeout(() => {
                resultsSection.classList.remove('is-loading');
            }, microLoading ? 420 : 0);
        });
    }

    function startFakeGeneration() {
        if (!resultsSection || !resultsEmpty || !resultsGrid) return;
        if (isGenerating) return;

        isGenerating = true;
        showResultsUI();
        resultsSection.classList.add('is-loading');

        setStatus('Analyzing room photo…', 18);
        setTimeout(() => setStatus('Detecting layout & lighting…', 45), 650);
        setTimeout(() => setStatus('Applying selected style…', 72), 1300);
        setTimeout(() => setStatus('Rendering redesigns…', 92), 2000);

        const activeBtn = styleSwitcher ? styleSwitcher.querySelector('.style-pill.is-active') : null;
        const initialStyle = activeBtn?.dataset?.style || 'modern';

        setTimeout(() => applyStyle(initialStyle, { microLoading: true }), 850);

        setTimeout(() => {
            resultsSection.classList.remove('is-loading');
            setStatus('Done. Here are your results.', 100);
            setTimeout(() => setStatus('', 0), 1200);
            isGenerating = false;
        }, 2700);
    }

    if (openUploadInResults) openUploadInResults.addEventListener('click', openModal);
    if (demoGenerateBtn) demoGenerateBtn.addEventListener('click', startFakeGeneration);

    if (styleButtons.length) {
        styleButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                if (isGenerating) return;
                if (!resultsGrid || resultsGrid.classList.contains('hidden')) return;

                setActiveStyleButton(btn);
                const style = btn.dataset.style || 'modern';

                resultsSection.classList.add('is-loading');
                setStatus(`Applying ${btn.textContent.trim()} style…`, 60);

                applyStyle(style, { microLoading: true });
                setTimeout(() => setStatus('', 0), 650);
            });
        });
    }

    /* =========================================================
       UPLOAD FORM SUBMIT (single handler)
    ========================================================= */
    if (uploadFormEl) {
        uploadFormEl.addEventListener('submit', (e) => {
            e.preventDefault();

            const hasFile = fileInputEl && fileInputEl.files && fileInputEl.files.length > 0;

            if (hasFile) {
                showToast('Photo uploaded — generating redesigns…');
                closeModal();
                startFakeGeneration();
            } else {
                showToast('Please choose a photo before uploading');
            }

            uploadFormEl.reset();
            if (previewBlock) previewBlock.classList.add('hidden');
        });
    }

    /* =========================================================
       LIGHTBOX: Before/After (DRAG ON IMAGE)
    ========================================================= */
    const baLightbox = document.getElementById('baLightbox');
    const baOverlay = document.getElementById('baOverlay');
    const baClose = document.getElementById('baClose');

    const baStage = document.getElementById('baStage');
    const baAfterWrap = document.getElementById('baAfterWrap');
    const baHandle = document.getElementById('baHandle');

    const baImgBefore = document.getElementById('baImgBefore');
    const baImgAfter = document.getElementById('baImgAfter');
    const baStyleLabel = document.getElementById('baStyleLabel');

    function setBaPosition(percent) {
        const p = Math.max(0, Math.min(100, Number(percent) || 50));
        if (baAfterWrap) baAfterWrap.style.width = `${p}%`;
        if (baHandle) baHandle.style.left = `${p}%`;
    }

    function openBaLightbox(beforeSrc, afterSrc, styleText) {
        if (!baLightbox) return;

        baImgBefore.src = beforeSrc || '';
        baImgAfter.src = afterSrc || '';
        baStyleLabel.textContent = styleText ? `Style: ${styleText}` : 'Style: —';

        setBaPosition(50);

        baLightbox.classList.remove('hidden');
        baLightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('is-locked');
    }

    function closeBaLightbox() {
        if (!baLightbox) return;
        baLightbox.classList.add('hidden');
        baLightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('is-locked');
    }

    if (baOverlay) baOverlay.addEventListener('click', closeBaLightbox);
    if (baClose) baClose.addEventListener('click', closeBaLightbox);

    document.addEventListener('keydown', (e) => {
        if (!baLightbox || baLightbox.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeBaLightbox();
    });

    // Open lightbox on card click + keyboard enter/space
    function openFromCard(card) {
        const before = card.querySelector('.result-before');
        const after = card.querySelector('.result-after');

        const beforeSrc = before?.getAttribute('src') || '';
        const afterSrc = after?.getAttribute('src') || '';
        if (!beforeSrc || !afterSrc) return;

        const activeStyleBtn = document.querySelector('#styleSwitcher .style-pill.is-active');
        const styleText = activeStyleBtn ? activeStyleBtn.textContent.trim() : (currentStyle || '');

        openBaLightbox(beforeSrc, afterSrc, styleText);
    }

    if (resultsGrid) {
        resultsGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.result-card');
            if (!card) return;
            openFromCard(card);
        });

        resultsGrid.addEventListener('keydown', (e) => {
            const card = e.target.closest('.result-card');
            if (!card) return;
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openFromCard(card);
            }
        });
    }

    // Drag logic: pointer events (mouse + touch)
    if (baStage) {
        let dragging = false;

        const updateFromClientX = (clientX) => {
            const rect = baStage.getBoundingClientRect();
            const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
            const percent = (x / rect.width) * 100;
            setBaPosition(percent);
        };

        const onPointerDown = (e) => {
            dragging = true;
            baStage.setPointerCapture?.(e.pointerId);
            updateFromClientX(e.clientX);
        };

        const onPointerMove = (e) => {
            if (!dragging) return;
            updateFromClientX(e.clientX);
        };

        const onPointerUp = () => {
            dragging = false;
        };

        baStage.addEventListener('pointerdown', onPointerDown);
        baStage.addEventListener('pointermove', onPointerMove);
        baStage.addEventListener('pointerup', onPointerUp);
        baStage.addEventListener('pointercancel', onPointerUp);
        baStage.addEventListener('pointerleave', onPointerUp);
    }
});
