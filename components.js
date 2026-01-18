export const createCategoryCard = (cat) => {
    return `
        <div class="category-card group cursor-pointer reveal-up opacity-0 translate-y-4">
            <div class="category-icon-wrapper mb-6 border border-white/5 group-hover:border-[#FF5E00]/50 transition-all duration-500 shadow-xl overflow-hidden relative aspect-video rounded-[2rem]">
                <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80" 
                     class="category-icon-img w-full h-full object-cover group-hover:scale-110 transition-all duration-700 opacity-40">
                <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-6">
                    <div class="w-full">
                        <div class="text-[10px] font-black text-[#FF5E00] mb-1 tracking-widest uppercase opacity-80">${cat.count}</div>
                        <h3 class="font-bold text-xl group-hover:text-[#FF5E00] transition-colors">${cat.title}</h3>
                    </div>
                </div>
            </div>
        </div>
    `;
};

export const createContentCard = (item) => {
    const isApk = item.type === 'apk';
    const badgeColor = isApk ? '#FF5E00' : '#4ade80';
    
    const badge = `
        <span class="bg-black/60 backdrop-blur-md text-[${badgeColor}] text-[10px] px-3 py-1.5 rounded-lg border border-[${badgeColor}]/30 font-black uppercase tracking-widest">
            ${isApk ? 'تطبيق APK' : 'مقال تقني'}
        </span>
    `;

    const footerIcon = isApk ? 'download' : 'eye';
    const footerStat = isApk ? (item.size || 'N/A') : 'جديد';

    return `
        <a href="article_detail.html?id=${item.id}" class="premium-card rounded-3xl overflow-hidden group h-full flex flex-col content-card block bg-[#111111] border border-white/5 hover:border-[#FF5E00]/30 transition-all" data-type="${item.type}">
            <div class="relative h-56 overflow-hidden">
                <img src="${item.image || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80'}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000">
                <div class="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60"></div>
                <div class="absolute top-4 right-4">
                    ${badge}
                </div>
                ${isApk && item.version ? `
                <div class="absolute bottom-4 left-4 flex items-center gap-2 bg-black/40 backdrop-blur-lg px-2.5 py-1 rounded-lg border border-white/10 text-[11px] font-bold">
                    <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    ${item.version}
                </div>` : ''}
            </div>
            
            <div class="p-6 flex-grow flex flex-col">
                <div class="flex items-center gap-2 mb-3">
                    <span class="w-1.5 h-1.5 rounded-full bg-[#FF5E00]"></span>
                    <span class="text-[11px] text-gray-400 font-bold tracking-widest uppercase">${item.category}</span>
                </div>
                <h3 class="text-xl font-bold mb-4 leading-tight group-hover:text-[#FF5E00] transition-colors line-clamp-2">
                    ${item.title}
                </h3>
                <p class="text-gray-400 text-sm mb-6 line-clamp-2 leading-relaxed">${item.excerpt || ''}</p>
                
                <div class="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                    <div class="flex items-center gap-2 text-xs text-gray-500 font-medium">
                        <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
                        ${item.date}
                    </div>
                    <div class="flex items-center gap-2 text-xs font-bold text-[#FF5E00] group-hover:translate-x-[-4px] transition-transform">
                        <i data-lucide="${footerIcon}" class="w-4 h-4"></i>
                        ${footerStat}
                    </div>
                </div>
            </div>
        </a>
    `;
};
