/**
 * IGUALDADE+ | Script Principal
 * Funcionalidades:
 * 1. Menu responsivo (abrir/fechar no celular)
 * 2. Destaque dinâmico do link ativo no menu conforme a rolagem
 * 3. Sombra suave na barra de navegação ao rolar a página
 * 4. Animação discreta de entrada dos elementos (Intersection Observer)
 */

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksContainer = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    /* ----------------------------------------------------------------------
       1. MENU MOBILE (ABRIR / FECHAR)
       ---------------------------------------------------------------------- */
    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinksContainer.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        // Fecha o menu automaticamente ao clicar em qualquer link
        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ----------------------------------------------------------------------
       2. SOMBRA NA NAVBAR E DESTAQUE DA SEÇÃO ATIVA AO ROLAR
       ---------------------------------------------------------------------- */
    function handleScroll() {
        const scrollPosition = window.scrollY;

        // Adiciona sombra na barra superior após rolar 20px
        if (navbar) {
            if (scrollPosition > 20) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Identifica qual seção está visível na tela para marcar o link ativo
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 130;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach((link) => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Executa uma vez ao carregar a página

    /* ----------------------------------------------------------------------
       3. ANIMAÇÕES DISCRETAS AO APARECEREM OS ELEMENTOS (REVEAL)
       ---------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target); // Anima apenas uma vez
                    }
                });
            },
            {
                threshold: 0.12, // Dispara quando 12% do elemento entra na tela
                rootMargin: '0px 0px -30px 0px'
            }
        );

        revealElements.forEach((el) => revealObserver.observe(el));
    } else {
        // Fallback para navegadores muito antigos
        revealElements.forEach((el) => el.classList.add('visible'));
    }
});