
export const categories = [
    {
        id: 1,
        title: "تطبيقات APK",
        count: "0 تطبيق",
        position: "0% 0%"
    },
    {
        id: 2,
        title: "أدوات مفيدة",
        count: "0 أداة",
        position: "25% 0%"
    },
    {
        id: 3,
        title: "كتب تقنية",
        count: "0 كتاب",
        position: "50% 0%"
    },
    {
        id: 4,
        title: "كورسات مجانية",
        count: "0 دورة",
        position: "75% 0%"
    },
    {
        id: 5,
        title: "مركز الصيانة",
        count: "دليل شامل",
        position: "100% 0%"
    }
];


const STORAGE_KEYS = {
    ARTICLES: 'tech_platform_articles',
    MEDIA: 'tech_platform_media'
};

export const getStoredArticles = () => {
    const data = localStorage.getItem(STORAGE_KEYS.ARTICLES);
    return data ? JSON.parse(data) : [];
};

export const saveArticles = (articles) => {
    localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(articles));
};

export const getStoredMedia = () => {
    const data = localStorage.getItem(STORAGE_KEYS.MEDIA);
    return data ? JSON.parse(data) : [];
};

export const saveMedia = (media) => {
    localStorage.setItem(STORAGE_KEYS.MEDIA, JSON.stringify(media));
};
