/* ============================================
   MEGA REAL INC — megaReal.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ---- ECOSYSTEM MODAL ---- */
    const openBtn    = document.getElementById('open-ecosystem-btn');
    const modal      = document.getElementById('ecosystem-modal');
    const closeBtn   = modal?.querySelector('.modal-close');

    if (openBtn && modal) {
        openBtn.addEventListener('click', () => {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    /* ---- CONNECT WALLET ---- */
    const walletBtn = document.getElementById('connect-wallet-btn');

    if (walletBtn) {
        walletBtn.addEventListener('click', async (e) => {
            e.preventDefault();

            if (typeof window.ethereum !== 'undefined') {
                try {
                    walletBtn.textContent = 'Connecting...';
                    walletBtn.disabled = true;

                    const provider = new ethers.providers.Web3Provider(window.ethereum);
                    await provider.send('eth_requestAccounts', []);
                    const signer  = provider.getSigner();
                    const address = await signer.getAddress();
                    const short   = address.slice(0, 6) + '...' + address.slice(-4);

                    walletBtn.textContent = short;
                    walletBtn.style.background = 'transparent';
                    walletBtn.style.color       = 'var(--color-accent)';
                    walletBtn.style.borderColor = 'var(--color-accent)';
                    walletBtn.disabled = false;

                } catch (err) {
                    console.error('Wallet connection failed:', err);
                    walletBtn.textContent = 'Connect Wallet';
                    walletBtn.disabled = false;
                }
            } else {
                alert('No Web3 wallet detected.\nPlease install MetaMask or Phantom to connect.');
            }
        });
    }

    /* ---- LIVE PRICE TICKER SIMULATION ---- */
    const priceEl  = document.getElementById('price-val');
    const changeEl = document.getElementById('price-change');

    if (priceEl && changeEl) {
        let basePrice  = 0.8420;
        let totalChange = 3.47;

        function updateTicker() {
            const delta = (Math.random() - 0.485) * 0.003;
            basePrice   = Math.max(0.01, basePrice + delta);
            totalChange = totalChange + (delta / 0.8420) * 100;

            priceEl.textContent = basePrice.toFixed(4);

            const isPositive = totalChange >= 0;
            changeEl.textContent = (isPositive ? '▲ +' : '▼ ') + totalChange.toFixed(2) + '%';
            changeEl.className   = 'ticker-change ' + (isPositive ? 'positive' : 'negative');
        }

        setInterval(updateTicker, 2800);
    }

    /* ---- MOBILE MENU TOGGLE ---- */
    const menuToggle = document.querySelector('.menu-toggle');
    const nav        = document.querySelector('.nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            const isOpen = nav.style.display === 'flex';
            nav.style.display    = isOpen ? 'none' : 'flex';
            nav.style.flexDirection = 'column';
            nav.style.position   = 'absolute';
            nav.style.top        = '70px';
            nav.style.right      = '30px';
            nav.style.background = 'var(--color-surface)';
            nav.style.border     = '2px solid var(--color-border-light)';
            nav.style.borderRadius = 'var(--border-radius)';
            nav.style.padding    = '16px 24px';
            nav.style.gap        = '14px';
            nav.style.zIndex     = '999';
            nav.style.boxShadow  = '6px 6px 0px var(--color-accent)';
            if (isOpen) nav.removeAttribute('style');
        });
    }

    /* ---- SCROLL REVEAL (lightweight, no lib) ---- */
    const revealTargets = document.querySelectorAll('.card, .project-card, .founder-card, .step, .modal-card');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity   = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealTargets.forEach(el => {
            el.style.opacity   = '0';
            el.style.transform = 'translateY(22px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(el);
        });
    }

    /* ---- HEADER BORDER ON SCROLL ---- */
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.style.borderBottomColor = 'var(--color-accent)';
        } else {
            header.style.borderBottomColor = 'var(--color-border)';
        }
    });

    /* ---- CURRENT YEAR IN FOOTER ---- */
    const yearEl = document.querySelector('.footer-bottom p');
    if (yearEl) {
        yearEl.innerHTML = yearEl.innerHTML.replace('2026', new Date().getFullYear());
    }

});