class NeoFundApp {
    constructor() {
        this.currentSection = 0;
        this.totalSections = document.querySelectorAll('.section').length;
        this.isScrolling = false;
        this.scrollDelay = 800;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateNavigation();
        this.initSlider();
        this.initForm();
        this.initMenu();
    }
    
    // ===== НАСТРОЙКА СЛУШАТЕЛЕЙ СОБЫТИЙ =====
    setupEventListeners() {
        // Колесо мыши
        document.addEventListener('wheel', (e) => this.handleWheel(e), { passive: false });
        
        // Клавиатура
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        
        // Touch события для мобильных
        let touchStartY = 0;
        let touchEndY = 0;
        
        document.addEventListener('touchstart', (e) => {
            touchStartY = e.changedTouches[0].screenY;
        }, { passive: true });
        
        document.addEventListener('touchend', (e) => {
            touchEndY = e.changedTouches[0].screenY;
            this.handleSwipe(touchStartY, touchEndY);
        }, { passive: true });
        
        // Боковая навигация
        document.querySelectorAll('.side-nav__item').forEach((item, index) => {
            item.addEventListener('click', () => this.goToSection(index));
        });
        
        // CTA кнопки
        document.querySelectorAll('[data-action="start-project"]').forEach(btn => {
            btn.addEventListener('click', () => this.goToSection(4));
        });
        
        document.querySelectorAll('.cta').forEach(btn => {
            btn.addEventListener('click', () => this.goToSection(4));
        });
    }
    
    // ===== ОБРАБОТКА КОЛЕСА МЫШИ =====
    handleWheel(e) {
        if (document.querySelector('.fullscreen-menu').classList.contains('active')) {
            return;
        }
        
        e.preventDefault();
        
        if (this.isScrolling) return;
        
        const delta = e.deltaY;
        
        if (delta > 50) {
            this.nextSection();
        } else if (delta < -50) {
            this.prevSection();
        }
    }
    
    // ===== ОБРАБОТКА КЛАВИАТУРЫ =====
    handleKeyboard(e) {
        if (document.querySelector('.fullscreen-menu').classList.contains('active')) {
            return;
        }
        
        if (e.key === 'ArrowDown' || e.key === 'PageDown') {
            e.preventDefault();
            this.nextSection();
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            e.preventDefault();
            this.prevSection();
        }
    }
    
    // ===== ОБРАБОТКА СВАЙПОВ =====
    handleSwipe(startY, endY) {
        if (document.querySelector('.fullscreen-menu').classList.contains('active')) {
            return;
        }
        
        const difference = startY - endY;
        
        if (Math.abs(difference) > 50) {
            if (difference > 0) {
                this.nextSection();
            } else {
                this.prevSection();
            }
        }
    }
    
    // ===== НАВИГАЦИЯ ПО СЕКЦИЯМ =====
    nextSection() {
        if (this.currentSection < this.totalSections - 1) {
            this.goToSection(this.currentSection + 1);
        } else {
            this.goToSection(0);
        }
    }
    
    prevSection() {
        if (this.currentSection > 0) {
            this.goToSection(this.currentSection - 1);
        } else {
            this.goToSection(this.totalSections - 1);
        }
    }
    
    goToSection(index) {
        if (this.isScrolling || index === this.currentSection) return;
        
        this.isScrolling = true;
        
        const sections = document.querySelectorAll('.section');
        const oldSection = this.currentSection;
        
        // Убираем активный класс у текущей секции
        sections[oldSection].classList.remove('section--active');
        
        // Добавляем класс направления
        if (index > oldSection) {
            sections[oldSection].classList.add('section--next');
        } else {
            sections[oldSection].classList.add('section--prev');
        }
        
        // Активируем новую секцию
        this.currentSection = index;
        sections[index].classList.add('section--active');
        
        // Обновляем навигацию
        this.updateNavigation();
        
        // Убираем классы направления после анимации
        setTimeout(() => {
            sections[oldSection].classList.remove('section--next', 'section--prev');
            this.isScrolling = false;
        }, this.scrollDelay);
    }
    
    // ===== ОБНОВЛЕНИЕ НАВИГАЦИИ =====
    updateNavigation() {
        // Боковая навигация
        document.querySelectorAll('.side-nav__item').forEach((item, index) => {
            if (index === this.currentSection) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        
        // Обновляем индикатор
        const indicator = document.querySelector('.side-nav__indicator');
        if (indicator) {
            indicator.style.transform = `translateY(${this.currentSection * 60}px)`;
        }
        
        // CTA кнопка в хедере
        const ctaBtn = document.querySelector('.header__cta');
        if (this.currentSection !== 0 && this.currentSection !== this.totalSections - 1) {
            ctaBtn.classList.add('active');
        } else {
            ctaBtn.classList.remove('active');
        }
        
        // Меню
        document.querySelectorAll('.fullscreen-menu__link').forEach((link, index) => {
            if (index === this.currentSection) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    // ===== ИНИЦИАЛИЗАЦИЯ СЛАЙДЕРА ПРОЕКТОВ =====
    initSlider() {
        const prevBtn = document.querySelector('.slider-btn--prev');
        const nextBtn = document.querySelector('.slider-btn--next');
        
        if (!prevBtn || !nextBtn) return;
        
        const projects = [
            {
                category: 'Технологии',
                title: 'AI Assistant для учебы',
                description: 'Инновационный помощник на базе ИИ',
                funded: '$75,000',
                goal: '$100,000',
                progress: 75
            },
            {
                category: 'Искусство',
                title: 'Интерактивная выставка',
                description: 'Современное искусство встречает технологии',
                funded: '$120,000',
                goal: '$200,000',
                progress: 60
            },
            {
                category: 'Экология',
                title: 'Зеленый город',
                description: 'Проект городского озеленения',
                funded: '$45,000',
                goal: '$50,000',
                progress: 90
            },
            {
                category: 'Образование',
                title: 'Школа будущего',
                description: 'Новый подход к образованию',
                funded: '$85,000',
                goal: '$150,000',
                progress: 57
            },
            {
                category: 'Здоровье',
                title: 'Умный фитнес-трекер',
                description: 'Персональный тренер в кармане',
                funded: '$200,000',
                goal: '$250,000',
                progress: 80
            }
        ];
        
        let currentIndex = 0;
        
        const updateSlider = () => {
            const cards = document.querySelectorAll('.project-card');
            const track = document.querySelector('.projects__track');
            
            track.style.opacity = '0';
            
            setTimeout(() => {
                const leftIndex = currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
                const centerIndex = currentIndex;
                const rightIndex = currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
                
                // Обновляем левую карточку
                if (cards[0]) {
                    updateCard(cards[0], projects[leftIndex]);
                }
                
                // Обновляем центральную карточку
                if (cards[1]) {
                    updateCard(cards[1], projects[centerIndex]);
                }
                
                // Обновляем правую карточку
                if (cards[2]) {
                    updateCard(cards[2], projects[rightIndex]);
                }
                
                track.style.opacity = '1';
            }, 300);
        };
        
        const updateCard = (card, project) => {
            const category = card.querySelector('.project-card__category');
            const title = card.querySelector('.project-card__title');
            const description = card.querySelector('.project-card__description');
            const funded = card.querySelector('.progress-info__funded');
            const goal = card.querySelector('.progress-info__goal');
            const progressBar = card.querySelector('.progress-bar__fill');
            
            if (category) category.textContent = project.category;
            if (title) title.textContent = project.title;
            if (description) description.textContent = project.description;
            if (funded) funded.textContent = project.funded;
            if (goal) goal.textContent = `из ${project.goal}`;
            if (progressBar) progressBar.style.width = `${project.progress}%`;
        };
        
        nextBtn.addEventListener('click', () => {
            currentIndex = currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
            updateSlider();
        });
        
        prevBtn.addEventListener('click', () => {
            currentIndex = currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
            updateSlider();
        });
    }
    
    // ===== ИНИЦИАЛИЗАЦИЯ ФОРМЫ =====
    initForm() {
        const form = document.querySelector('.project-form');
        if (!form) return;
        
        // Обработка чекбоксов
        const checkboxCards = document.querySelectorAll('.checkbox-card');
        checkboxCards.forEach(card => {
            card.addEventListener('click', () => {
                const input = card.querySelector('input');
                input.checked = !input.checked;
                
                // Триггерим событие change для визуального обновления
                input.dispatchEvent(new Event('change'));
            });
        });
        
        // Обработка полей ввода
        const inputs = form.querySelectorAll('input[type="text"], input[type="email"]');
        inputs.forEach(input => {
            // Проверяем валидность при вводе
            input.addEventListener('input', () => {
                if (input.value.trim()) {
                    input.setAttribute('valid', '');
                } else {
                    input.removeAttribute('valid');
                }
            });
            
            // Фикс для автозаполнения
            input.addEventListener('blur', () => {
                if (input.value.trim()) {
                    input.setAttribute('valid', '');
                }
                // Возвращаем скролл на место (фикс для мобильных)
                window.scrollTo(0, 0);
            });
        });
        
        // Отправка формы
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = {
                categories: [],
                name: formData.get('name') || document.getElementById('name').value,
                email: formData.get('email') || document.getElementById('email').value
            };
            
            // Собираем выбранные категории
            document.querySelectorAll('.checkbox-card input:checked').forEach(input => {
                data.categories.push(input.value);
            });
            
            console.log('Отправка формы:', data);
            
            // Здесь будет отправка на backend Django
            // fetch('/api/submit-project/', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(data)
            // })
            
            // Показываем уведомление об успехе
            this.showNotification('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
            
            // Очищаем форму
            form.reset();
            inputs.forEach(input => input.removeAttribute('valid'));
        });
    }
    
    // ===== ИНИЦИАЛИЗАЦИЯ МЕНЮ =====
    initMenu() {
        const menuToggle = document.querySelector('.header__menu-toggle');
        const menu = document.querySelector('.fullscreen-menu');
        const menuClose = document.querySelector('.fullscreen-menu__close');
        const menuLinks = document.querySelectorAll('.fullscreen-menu__link');
        
        if (!menuToggle || !menu) return;
        
        // Открытие меню
        menuToggle.addEventListener('click', () => {
            menu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        // Закрытие меню
        const closeMenu = () => {
            menu.classList.remove('active');
            document.body.style.overflow = '';
        };
        
        if (menuClose) {
            menuClose.addEventListener('click', closeMenu);
        }
        
        // Переход по пунктам меню
        menuLinks.forEach((link, index) => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = parseInt(link.dataset.menuSection);
                this.goToSection(section);
                closeMenu();
            });
        });
        
        // Закрытие по ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menu.classList.contains('active')) {
                closeMenu();
            }
        });
    }
    
    // ===== УВЕДОМЛЕНИЯ =====
    showNotification(message) {
        // Создаем элемент уведомления
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div class="notification__content">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <span>${message}</span>
            </div>
        `;
        
        // Добавляем стили, если их еще нет
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 2rem;
                    right: 2rem;
                    z-index: 10000;
                    backdrop-filter: blur(20px);
                    -webkit-backdrop-filter: blur(20px);
                    background: var(--glass-bg);
                    border: 1px solid var(--glass-border);
                    border-radius: 16px;
                    padding: 1rem 1.5rem;
                    box-shadow: var(--glow-primary);
                    animation: slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                }
                
                .notification__content {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    color: var(--color-text);
                }
                
                .notification__content svg {
                    color: var(--color-primary);
                    flex-shrink: 0;
                }
                
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Удаляем через 3 секунды
        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1) reverse';
            setTimeout(() => {
                notification.remove();
            }, 400);
        }, 3000);
    }
}

// ===== ДОПОЛНИТЕЛЬНЫЕ УТИЛИТЫ =====

// Плавная прокрутка для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Анимация при скролле (для элементов с data-animate)
const observeElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });
};

// Параллакс эффект для мыши
const initParallax = () => {
    const parallaxElements = document.querySelectorAll('.neon-circle, .glass-card');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        parallaxElements.forEach((el, index) => {
            const speed = (index + 1) * 10;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            
            el.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
};

// Обработка изменения размера окна
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Пересчитываем позиции элементов
        if (window.app) {
            window.app.updateNavigation();
        }
    }, 250);
});

// ===== ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ =====
document.addEventListener('DOMContentLoaded', () => {
    // Инициализируем главное приложение
    window.app = new NeoFundApp();
    
    // Инициализируем дополнительные функции
    observeElements();
    initParallax();
    
    // Показываем приветственное сообщение в консоли
    console.log('%c🚀 NeoFund Platform', 'font-size: 24px; font-weight: bold; background: linear-gradient(135deg, #00f0ff, #7b2ff7); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
    console.log('%c✨ Создано с использованием современных веб-технологий', 'font-size: 14px; color: #00f0ff;');
});

// ===== ПРЕДЗАГРУЗКА ИЗОБРАЖЕНИЙ =====
const preloadImages = () => {
    const images = [
        // Добавьте пути к изображениям, которые нужно предзагрузить
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
};

// Запускаем предзагрузку
preloadImages();

// Предотвращаем дефолтное поведение для touch событий на iOS
document.addEventListener('touchmove', (e) => {
    if (e.scale !== 1) {
        e.preventDefault();
    }
}, { passive: false });


