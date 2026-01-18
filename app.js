import { categories, getStoredArticles } from './data.js';
import { createCategoryCard, createContentCard } from './components.js';

document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger);

    const categoryGrid = document.getElementById('category-grid');
    const contentFeed = document.getElementById('content-feed');
    const navDrawer = document.getElementById('nav-drawer');
    const openDrawer = document.getElementById('open-drawer');
    const closeDrawer = document.getElementById('close-drawer');


    const currentArticles = getStoredArticles();
    
    if (categoryGrid) {
        const categoriesWithCount = categories.map(cat => {
            const count = currentArticles.filter(item => item.category === cat.title).length;
            return { ...cat, count: `${count} عنصر` };
        });
        categoryGrid.innerHTML = categoriesWithCount.map(cat => createCategoryCard(cat)).join('');
    }

    const renderContent = () => {
        if (!contentFeed) return;

        if (currentArticles.length === 0) {
            contentFeed.innerHTML = `
                <div class="col-span-full py-20 text-center">
                    <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/5 border border-white/10 mb-6">
                        <i data-lucide="package-open" class="w-10 h-10 text-gray-600"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-400 mb-2">لا يوجد محتوى حالياً</h3>
                    <p class="text-gray-500">قم بإضافة مقالك الأول من لوحة التحكم</p>
                    <a href="admin.html" class="mt-8 inline-block text-[#FF5E00] font-bold hover:underline">الذهاب للوحة التحكم &larr;</a>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        contentFeed.innerHTML = currentArticles.map(item => createContentCard(item)).join('');
        lucide.createIcons();

        gsap.from('.content-card', {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.05,
            ease: "power2.out",
            force3D: true,
            clearProps: "all"
        });
    };

    renderContent();

    const toggleDrawer = (isOpen) => {
        if (isOpen) {
            navDrawer.classList.remove('translate-x-full');
            gsap.to('.nav-link-item', {
                opacity: 1,
                y: 0,
                stagger: 0.08,
                duration: 0.4,
                ease: "power2.out",
                delay: 0.2
            });
        } else {
            navDrawer.classList.add('translate-x-full');
            gsap.set('.nav-link-item', { opacity: 0, y: 15 });
        }
    };

    openDrawer.addEventListener('click', () => toggleDrawer(true));
    closeDrawer.addEventListener('click', () => toggleDrawer(false));

    const tl = gsap.timeline();
    tl.to('.reveal-up', { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: \"power2.out\" })
      .to('#hero-title', { opacity: 1, y: 0, duration: 0.8, ease: \"power3.out\" }, \"-=0.4\")
      .to('#hero-sub', { opacity: 1, y: 0, duration: 0.6, ease: \"power2.out\" }, \"-=0.6\")
      .to('#hero-btns', { opacity: 1, y: 0, duration: 0.6, ease: \"back.out(1.2)\" }, \"-=0.4\");

    window.addEventListener('scroll', () => {
        const header = document.getElementById('main-header');
        if (window.scrollY > 50) {
            header.classList.add('bg-[#0A0A0A]/90', 'backdrop-blur-xl', 'h-16', 'shadow-2xl');
        } else {
            header.classList.remove('bg-[#0A0A0A]/90', 'backdrop-blur-xl', 'h-16', 'shadow-2xl');
        }
    }, { passive: true });

    lucide.createIcons();
});
