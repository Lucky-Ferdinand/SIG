import { initMap } from './modules/map.js';
import { initDashboard } from './modules/dashboard.js';

document.addEventListener('DOMContentLoaded', () => {
    
    // 0. Preloader Handler
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
            }, 800);
        });
    }

    // 1. Inisialisasi Animasi AOS
    AOS.init({
        duration: 1000,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80
    });

    // 2. Load Modules
    initMap();
    initDashboard();

    // 3. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 4. Hero Parallax Effect (Mouse Movement)
    const hero = document.getElementById('hero');
    if(hero) {
        hero.addEventListener('mousemove', (e) => {
            const layers = document.querySelectorAll('.parallax-layer');
            const x = (window.innerWidth - e.pageX * 2) / 100;
            const y = (window.innerHeight - e.pageY * 2) / 100;

            layers.forEach(layer => {
                const speed = layer.getAttribute('data-speed');
                const shape = layer.querySelector('.shape');
                if(shape) {
                    shape.style.transform = `translateX(${x * speed}px) translateY(${y * speed}px)`;
                }
            });
        });
    }
});