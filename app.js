/**
 * Zeal Purohit Portfolio Interactive Engine
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Theme Switching Functionality ---
    const themeToggleBtns = document.querySelectorAll('#theme-toggle, #theme-toggle-mobile');

    // Evaluate and match historic configuration settings or browser values
    const holdsDarkSetting = localStorage.getItem('theme') === 'dark';
    const holdsSystemDark = !('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (holdsDarkSetting || holdsSystemDark) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }

    // Toggle theme button listeners
    themeToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    });

    // --- Mobile Sidebar Navigation Handling ---
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Auto-close overlay paths once selected
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }
});