import { getStoredArticles, saveArticles, getStoredMedia, saveMedia } from './data.js';

document.addEventListener('DOMContentLoaded', () => {

    lucide.createIcons();

    const state = {
        currentView: 'dashboard',
        sidebarActive: false,
        articles: getStoredArticles(),
        media: getStoredMedia(),
        editingId: null
    };


    const views = {
        dashboard: document.getElementById('section-dashboard'),
        list: document.getElementById('section-list'),
        editor: document.getElementById('section-editor'),
        media: document.getElementById('section-media')
    };

    const sidebar = document.getElementById('admin-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const body = document.body;

    const showToast = (message, type = 'success') => {
        const toast = document.createElement('div');
        toast.className = `p-4 rounded-xl text-black font-bold shadow-2xl flex items-center gap-3 transition-all duration-500 translate-y-4 opacity-0 pointer-events-auto ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}`;
        toast.innerHTML = `<i data-lucide="${type === 'success' ? 'check-circle' : 'alert-circle'}" class="w-5 h-5"></i><span>${message}</span>`;
        document.getElementById('toast-container').appendChild(toast);
        lucide.createIcons();
        gsap.to(toast, { y: 0, opacity: 1, duration: 0.4 });
        setTimeout(() => {
            gsap.to(toast, { y: -20, opacity: 0, duration: 0.4, onComplete: () => toast.remove() });
        }, 3000);
    };

    const toggleSidebar = (force) => {
        state.sidebarActive = (typeof force === 'boolean') ? force : !state.sidebarActive;
        if (state.sidebarActive) {
            body.classList.add('sidebar-active');
            overlay.classList.remove('pointer-events-none');
            overlay.classList.add('opacity-100');
        } else {
            body.classList.remove('sidebar-active');
            overlay.classList.add('pointer-events-none');
            overlay.classList.remove('opacity-100');
        }
    };

    function switchView(viewName) {
        if (state.currentView === viewName && !state.editingId) return;
        
        const currentEl = views[state.currentView];
        const nextEl = views[viewName];

        gsap.to(currentEl, {
            opacity: 0,
            y: 10,
            duration: 0.2,
            ease: 'power2.in',
            onComplete: () => {
                currentEl.classList.add('hidden');
                nextEl.classList.remove('hidden');
                gsap.fromTo(nextEl, 
                    { opacity: 0, y: 10 },
                    { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out', force3D: true }
                );
                state.currentView = viewName;
                if (viewName === 'media') renderMedia();
                if (viewName === 'list') renderTable();
                if (viewName === 'dashboard') updateDashboard();
            }
        });

        document.querySelectorAll('.admin-nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.view === viewName);
        });
        if (state.sidebarActive) toggleSidebar(false);
    }


    document.getElementById('open-sidebar')?.addEventListener('click', () => toggleSidebar(true));
    document.getElementById('close-sidebar')?.addEventListener('click', () => toggleSidebar(false));
    overlay?.addEventListener('click', () => toggleSidebar(false));

    document.querySelectorAll('.admin-nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            if (item.dataset.view) {
                e.preventDefault();
                state.editingId = null; // Clear edit state when nav used
                clearEditor();
                switchView(item.dataset.view);
            }
        });
    });

    document.getElementById('editor-type').addEventListener('change', (e) => {
        const isApk = e.target.value === 'apk';
        document.querySelectorAll('.apk-fields').forEach(el => el.classList.toggle('hidden', !isApk));
    });


    document.getElementById('save-content-btn').addEventListener('click', () => {
        const title = document.getElementById('editor-title').value;
        if (!title) return showToast('يرجى إدخال عنوان', 'error');

        const article = {
            id: state.editingId || Date.now(),
            title,
            category: document.getElementById('editor-category').value,
            type: document.getElementById('editor-type').value,
            image: document.getElementById('editor-image').value || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
            excerpt: document.getElementById('editor-excerpt').value,
            content: document.getElementById('main-editor').value,
            version: document.getElementById('editor-version').value,
            size: document.getElementById('editor-size').value,
            date: new Date().toLocaleDateString('ar-EG'),
            author: 'سفيان'
        };

        if (state.editingId) {
            state.articles = state.articles.map(a => a.id === state.editingId ? article : a);
            showToast('تم تحديث المقال بنجاح');
        } else {
            state.articles.push(article);
            showToast('تم حفظ المقال الجديد');
        }

        saveArticles(state.articles);
        state.editingId = null;
        clearEditor();
        switchView('list');
    });

    document.getElementById('cancel-editor-btn').addEventListener('click', () => {
        state.editingId = null;
        clearEditor();
        switchView('list');
    });


    window.deleteArticle = (id) => {
        if (!confirm('هل أنت متأكد من حذف هذا المقال؟')) return;
        state.articles = state.articles.filter(a => a.id !== id);
        saveArticles(state.articles);
        renderTable();
        showToast('تم الحذف بنجاح', 'error');
    };


    window.editArticle = (id) => {
        const article = state.articles.find(a => a.id === id);
        if (!article) return;
        state.editingId = id;
        
        document.getElementById('editor-title').value = article.title;
        document.getElementById('editor-category').value = article.category;
        document.getElementById('editor-type').value = article.type;
        document.getElementById('editor-image').value = article.image;
        document.getElementById('editor-excerpt').value = article.excerpt;
        document.getElementById('main-editor').value = article.content || '';
        document.getElementById('editor-version').value = article.version || '';
        document.getElementById('editor-size').value = article.size || '';
        
        document.getElementById('editor-type').dispatchEvent(new Event('change'));
        switchView('editor');
    };

    function clearEditor() {
        document.getElementById('editor-title').value = '';
        document.getElementById('editor-excerpt').value = '';
        document.getElementById('main-editor').value = '';
        document.getElementById('editor-image').value = '';
        document.getElementById('editor-version').value = '';
        document.getElementById('editor-size').value = '';
        document.getElementById('editor-type').value = 'article';
        document.getElementById('editor-type').dispatchEvent(new Event('change'));
    }

    function updateDashboard() {
        document.getElementById('stat-articles-count').innerText = state.articles.length;
        document.getElementById('stat-files-count').innerText = state.media.length;
    }

    function renderTable() {
        const tbody = document.getElementById('cms-table-body');
        if(!tbody) return;
        if (state.articles.length === 0) {
            tbody.innerHTML = `<tr><td colspan="3" class="text-center py-20 text-gray-600">لا توجد مقالات مضافة</td></tr>`;
            return;
        }
        tbody.innerHTML = state.articles.map(item => `
            <tr class="bg-white/5 hover:bg-white/10 transition-all border-b border-white/5">
                <td class="px-6 py-4">
                   <div class="font-bold">${item.title}</div>
                   <div class="text-[10px] text-[#FF5E00] uppercase font-black">${item.category}</div>
                </td>
                <td class="px-6 py-4 text-gray-500 text-sm">${item.date}</td>
                <td class="px-6 py-4 text-left flex items-center justify-end gap-3">
                    <button onclick="editArticle(${item.id})" class="p-2 hover:text-[#FF5E00] transition-colors"><i data-lucide="edit-3" class="w-4 h-4"></i></button>
                    <button onclick="deleteArticle(${item.id})" class="p-2 hover:text-red-500 transition-colors"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                </td>
            </tr>
        `).join('');
        lucide.createIcons();
    }


    document.getElementById('media-upload-area').addEventListener('click', () => {
        const name = prompt('أدخل اسم الملف:');
        if (!name) return;
        const newFile = {
            id: Date.now(),
            name,
            type: name.includes('.') ? name.split('.').pop().toUpperCase() : 'FILE',
            secure: true,
            date: new Date().toLocaleDateString('ar-EG')
        };
        state.media.push(newFile);
        saveMedia(state.media);
        renderMedia();
        showToast('تم رفع الملف بنجاح');
    });

    window.deleteMedia = (id) => {
        state.media = state.media.filter(m => m.id !== id);
        saveMedia(state.media);
        renderMedia();
    };

    function renderMedia() {
        const tbody = document.getElementById('media-table-body');
        if(!tbody) return;
        tbody.innerHTML = state.media.map(file => `
            <tr class="bg-white/5 hover:bg-white/10 transition-all group border-b border-white/5">
                <td class="px-6 py-4 font-bold flex items-center gap-3">
                    <i data-lucide="file" class="w-4 h-4 text-gray-500"></i>
                    ${file.name}
                </td>
                <td class="px-6 py-4">
                    <div class="flex items-center gap-2 text-green-500 bg-green-500/10 px-3 py-1 rounded-full w-fit">
                        <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
                        <span class="text-[10px] font-black uppercase">Secure</span>
                    </div>
                </td>
                <td class="px-6 py-4 text-left">
                    <button onclick="deleteMedia(${file.id})" class="p-2 hover:text-red-500 transition-colors"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                </td>
            </tr>
        `).join('');
        lucide.createIcons();
    }

    updateDashboard();
});
