export const courses = [
    {
        id: "c-001",
        title: "JavaScript с нуля",
        description:
            "Переменные, функции, массивы, объекты и работа с DOM. Идеальный старт в программировании.",
        image: "https://www.w3schools.com/js/img_javascript_480.jpg",
        category: "Frontend",
        level: "beginner", // beginner | intermediate | advanced
        price: 4990,
        oldPrice: 6990, // может отсутствовать — тогда скидки нет
        currency: "UAH",
        rating: 4.8,
        reviewsCount: 312,
        durationHours: 24,
        lessonsCount: 48,
        isNew: false,
        isFavorite: true,
        tags: ["JS", "Основы", "DOM"],
        author: {
            name: "Даниил Титов",
            avatar: "https://i.pravatar.cc/100?img=12",
        },
    },
    {
        id: "c-002",
        title: "React Native + Expo",
        description:
            "Создаём мобильные приложения под iOS и Android на одном коде. Навигация, состояние, API.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3Hu7kbaB2gxiuROf-BO_EVP4LfnQMRVjttqg7uGS3jQ&s",
        category: "Mobile",
        level: "intermediate",
        price: 7990,
        currency: "UAH",
        rating: 4.9,
        reviewsCount: 148,
        durationHours: 36,
        lessonsCount: 60,
        isNew: true,
        isFavorite: false,
        tags: ["React Native", "Expo", "Mobile"],
        author: {
            name: "Анна Ковальчук",
            avatar: "https://i.pravatar.cc/100?img=47",
        },
    },
    {
        id: "c-003",
        title: "Python и Telegram-боты",
        description:
            "Пишем ботов на aiogram: команды, клавиатуры, FSM, работа с базой данных.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUuUkv233KiyvT3ltrbIgaJsrY313_EQvxM6HWqtNJ_Q&s=10",
        category: "Backend",
        level: "beginner",
        price: 0, // бесплатный курс
        currency: "UAH",
        rating: 4.6,
        reviewsCount: 89,
        durationHours: 12,
        lessonsCount: 20,
        isNew: false,
        isFavorite: false,
        tags: ["Python", "aiogram"],
        author: {
            name: "Олег Мельник",
            avatar: null, // нет аватара — показать заглушку
        },
    },
    {
        id: "c-004",
        title: "Docker и деплой на VPS",
        description:
            "Контейнеризация, docker-compose, Nginx, SSL и CI/CD для своих проектов.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlG63SCHJAYou6WqNwFaPvNeIPrXl4KQVIeCljcEu1rw&s=10",
        category: "DevOps",
        level: "advanced",
        price: 9990,
        oldPrice: 12990,
        currency: "UAH",
        rating: 4.7,
        reviewsCount: 56,
        durationHours: 30,
        lessonsCount: 42,
        isNew: true,
        isFavorite: true,
        tags: ["Docker", "Nginx", "Linux", "CI/CD"],
        author: {
            name: "Даниил Титов",
            avatar: "https://i.pravatar.cc/100?img=12",
        },
    },
    {
        id: "c-005",
        title: "SQL и PostgreSQL",
        description:
            "Запросы, JOIN, индексы, транзакции и проектирование схемы базы данных.",
        image: null, // нет картинки — показать плейсхолдер
        category: "Backend",
        level: "intermediate",
        price: 5490,
        currency: "UAH",
        rating: 4.5,
        reviewsCount: 0, // нет отзывов — вывести «Нет отзывов»
        durationHours: 18,
        lessonsCount: 32,
        isNew: false,
        isFavorite: false,
        tags: [], // пустой массив — блок тегов не рендерить
        author: {
            name: "Ирина Шевченко",
            avatar: "https://i.pravatar.cc/100?img=32",
        },
    },
];
