/**
 * ЖемчугДент - Основной JavaScript
 * Обеспечивает интерактивность сайта
 */

(function() {
    'use strict';

    // DOM элементы
    let mobileMenuBtn;
    let navigation;
    let scrollTopBtn;
    let header;
    let appointmentForm;
    let dropdowns;
    let mobileOverlay;

    // Состояние мобильного меню
    let mobileMenuOpen = false;

    /**
     * Инициализация после загрузки DOM
     */
    function init() {
        // Получаем элементы DOM
        getDOMElements();
        
        // Создаем оверлей для мобильного меню
        createMobileOverlay();
        
        // Устанавливаем обработчики событий
        setupEventListeners();
        
        // Инициализируем компоненты
        initScrollTop();
        initSmoothScrolling();
        initFormValidation();
        
        console.log('ЖемчугДент: Сайт инициализирован');
    }

    /**
     * Получение ссылок на DOM элементы
     */
    function getDOMElements() {
        mobileMenuBtn = document.getElementById('mobileMenuBtn');
        navigation = document.getElementById('navigation');
        scrollTopBtn = document.getElementById('scrollTop');
        header = document.getElementById('header');
        appointmentForm = document.getElementById('appointmentForm');
        dropdowns = document.querySelectorAll('.dropdown');
    }

    /**
     * Создание оверлея для мобильного меню
     */
    function createMobileOverlay() {
        mobileOverlay = document.createElement('div');
        mobileOverlay.className = 'mobile-overlay';
        mobileOverlay.addEventListener('click', closeMobileMenu);
        document.body.appendChild(mobileOverlay);
    }

    /**
     * Установка обработчиков событий
     */
    function setupEventListeners() {
        // Мобильное меню
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', toggleMobileMenu);
        }

        // Скролл
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);

        // Dropdown меню для мобильных устройств
        dropdowns.forEach(dropdown => {
            const link = dropdown.querySelector('.nav-link');
            if (link) {
                link.addEventListener('click', handleDropdownClick);
            }
        });

        // Закрытие меню при клике на ссылки
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    // Если это не dropdown ссылка, закрываем меню
                    if (!link.closest('.dropdown')) {
                        closeMobileMenu();
                    }
                }
            });
        });

        // Клавиши ESC для закрытия меню
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenuOpen) {
                closeMobileMenu();
            }
        });

        // Предотвращение зума на iOS при фокусе на input
        if (navigator.userAgent.match(/iPhone|iPad|iPod/i)) {
            const inputs = document.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.addEventListener('focus', () => {
                    input.style.fontSize = '16px';
                });
            });
        }
    }

    /**
     * Переключение мобильного меню
     */
    function toggleMobileMenu() {
        mobileMenuOpen = !mobileMenuOpen;
        
        if (mobileMenuOpen) {
            openMobileMenu();
        } else {
            closeMobileMenu();
        }
    }

    /**
     * Открытие мобильного меню
     */
    function openMobileMenu() {
        navigation.classList.add('active');
        mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Анимация кнопки меню
        animateMenuButton(true);
    }

    /**
     * Закрытие мобильного меню
     */
    function closeMobileMenu() {
        mobileMenuOpen = false;
        navigation.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
        
        // Закрываем все открытые dropdown
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove('active');
        });
        
        // Анимация кнопки меню
        animateMenuButton(false);
    }

    /**
     * Анимация кнопки мобильного меню
     */
    function animateMenuButton(isOpen) {
        const spans = mobileMenuBtn.querySelectorAll('span');
        
        if (isOpen) {
            spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }

    /**
     * Обработка клика на dropdown в мобильной версии
     */
    function handleDropdownClick(e) {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            const dropdown = e.target.closest('.dropdown');
            dropdown.classList.toggle('active');
        }
    }

    /**
     * Обработка скролла страницы
     */
    function handleScroll() {
        const scrolled = window.pageYOffset;
        
        // Показ/скрытие кнопки "Наверх"
        if (scrolled > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
        
        // Добавление тени к header при скролле
        if (scrolled > 10) {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        }
    }

    /**
     * Обработка изменения размера окна
     */
    function handleResize() {
        // Закрываем мобильное меню при увеличении экрана
        if (window.innerWidth > 768 && mobileMenuOpen) {
            closeMobileMenu();
        }
    }

    /**
     * Инициализация кнопки "Наверх"
     */
    function initScrollTop() {
        if (scrollTopBtn) {
            scrollTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }

    /**
     * Плавная прокрутка к якорям
     */
    function initSmoothScrolling() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');
        
        anchorLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                if (href === '#' || href.length <= 1) return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    
                    // Закрываем мобильное меню если открыто
                    if (mobileMenuOpen) {
                        closeMobileMenu();
                    }
                    
                    // Вычисляем отступ с учетом фиксированного header
                    const headerHeight = header.offsetHeight + 60; // header + nav
                    const targetTop = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    /**
     * Инициализация валидации формы
     */
    function initFormValidation() {
        if (!appointmentForm) return;
        
        appointmentForm.addEventListener('submit', handleFormSubmit);
        
        // Реал-тайм валидация
        const inputs = appointmentForm.querySelectorAll('input[required], select[required]');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
        });
        
        // Маска для телефона
        const phoneInput = appointmentForm.querySelector('#phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', formatPhoneNumber);
        }
    }

    /**
     * Обработка отправки формы
     */
    function handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(appointmentForm);
        const data = Object.fromEntries(formData);
        
        // Валидация формы
        if (!validateForm()) {
            return;
        }
        
        // Показываем загрузку
        showFormLoading(true);
        
        // Имитация отправки (в реальном проекте здесь был бы AJAX запрос)
        setTimeout(() => {
            showFormLoading(false);
            showFormSuccess();
            appointmentForm.reset();
            console.log('Заявка отправлена:', data);
        }, 2000);
    }

    /**
     * Валидация всей формы
     */
    function validateForm() {
        let isValid = true;
        const requiredFields = appointmentForm.querySelectorAll('input[required], select[required]');
        
        requiredFields.forEach(field => {
            if (!validateField({ target: field })) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    /**
     * Валидация отдельного поля
     */
    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        let isValid = true;
        let message = '';
        
        // Очищаем предыдущие ошибки
        clearFieldError({ target: field });
        
        // Проверка на обязательность
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            message = 'Это поле обязательно для заполнения';
        }
        
        // Специфичная валидация по типу поля
        if (value) {
            switch (field.type) {
                case 'tel':
                    if (!isValidPhone(value)) {
                        isValid = false;
                        message = 'Введите корректный номер телефона';
                    }
                    break;
                case 'email':
                    if (!isValidEmail(value)) {
                        isValid = false;
                        message = 'Введите корректный email адрес';
                    }
                    break;
            }
        }
        
        // Показываем ошибку если есть
        if (!isValid) {
            showFieldError(field, message);
        }
        
        return isValid;
    }

    /**
     * Очистка ошибки поля
     */
    function clearFieldError(e) {
        const field = e.target;
        const errorElement = field.parentNode.querySelector('.field-error');
        
        if (errorElement) {
            errorElement.remove();
        }
        
        field.classList.remove('error');
    }

    /**
     * Показ ошибки поля
     */
    function showFieldError(field, message) {
        field.classList.add('error');
        
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.textContent = message;
        errorElement.style.color = '#E53E3E';
        errorElement.style.fontSize = '0.875rem';
        errorElement.style.marginTop = '4px';
        
        field.parentNode.appendChild(errorElement);
    }

    /**
     * Форматирование номера телефона
     */
    function formatPhoneNumber(e) {
        const input = e.target;
        const value = input.value.replace(/\D/g, '');
        
        let formattedValue = '';
        
        if (value.startsWith('375')) {
            // Белорусский формат
            formattedValue = '+375';
            if (value.length > 3) {
                formattedValue += ' ' + value.substring(3, 5);
            }
            if (value.length > 5) {
                formattedValue += ' ' + value.substring(5, 8);
            }
            if (value.length > 8) {
                formattedValue += '-' + value.substring(8, 10);
            }
            if (value.length > 10) {
                formattedValue += '-' + value.substring(10, 12);
            }
        } else if (value.startsWith('8')) {
            // Российский формат
            formattedValue = '+7 ' + value.substring(1);
        } else if (value) {
            formattedValue = '+' + value;
        }
        
        input.value = formattedValue;
    }

    /**
     * Проверка валидности телефона
     */
    function isValidPhone(phone) {
        const cleaned = phone.replace(/\D/g, '');
        return cleaned.length >= 10 && cleaned.length <= 15;
    }

    /**
     * Проверка валидности email
     */
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Показ состояния загрузки формы
     */
    function showFormLoading(isLoading) {
        const submitBtn = appointmentForm.querySelector('button[type="submit"]');
        const originalText = 'Отправить заявку';
        const loadingText = 'Отправляется...';
        
        if (isLoading) {
            submitBtn.disabled = true;
            submitBtn.textContent = loadingText;
            submitBtn.style.opacity = '0.7';
        } else {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            submitBtn.style.opacity = '1';
        }
    }

    /**
     * Показ успешной отправки формы
     */
    function showFormSuccess() {
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success';
        successMessage.innerHTML = `
            <div style="
                background: #48BB78;
                color: white;
                padding: 1rem;
                border-radius: 6px;
                margin-top: 1rem;
                text-align: center;
                animation: fadeIn 0.3s ease;
            ">
                <i class="fas fa-check-circle" style="margin-right: 8px;"></i>
                Ваша заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.
            </div>
        `;
        
        appointmentForm.appendChild(successMessage);
        
        // Удаляем сообщение через 5 секунд
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    }

    /**
     * Функция для автоматического скролла вверх при смене страницы
     */
    function scrollToTopOnPageChange() {
        // При загрузке страницы всегда скроллим наверх
        if (window.history.scrollRestoration) {
            window.history.scrollRestoration = 'manual';
        }
        
        window.scrollTo(0, 0);
        
        // Обработчик для переходов через History API
        window.addEventListener('popstate', () => {
            setTimeout(() => {
                window.scrollTo(0, 0);
            }, 100);
        });
    }

    /**
     * Утилиты для работы с localStorage
     */
    const storage = {
        set: function(key, value) {
            try {
                localStorage.setItem('zhemchugdent_' + key, JSON.stringify(value));
            } catch (e) {
                console.warn('Не удалось сохранить в localStorage:', e);
            }
        },
        
        get: function(key) {
            try {
                const item = localStorage.getItem('zhemchugdent_' + key);
                return item ? JSON.parse(item) : null;
            } catch (e) {
                console.warn('Не удалось прочитать из localStorage:', e);
                return null;
            }
        },
        
        remove: function(key) {
            try {
                localStorage.removeItem('zhemchugdent_' + key);
            } catch (e) {
                console.warn('Не удалось удалить из localStorage:', e);
            }
        }
    };

    /**
     * Сохранение настроек пользователя
     */
    function saveUserPreferences() {
        // Сохраняем предпочтения пользователя
        const preferences = {
            visitCount: (storage.get('visitCount') || 0) + 1,
            lastVisit: new Date().toISOString(),
            preferredLanguage: 'ru'
        };
        
        storage.set('preferences', preferences);
    }

    /**
     * Загрузка настроек пользователя
     */
    function loadUserPreferences() {
        const preferences = storage.get('preferences');
        
        if (preferences) {
            console.log('Добро пожаловать обратно! Посещение №', preferences.visitCount);
        } else {
            console.log('Добро пожаловать на сайт ЖемчугДент!');
        }
        
        saveUserPreferences();
    }

    // Запуск инициализации при загрузке DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Инициализируем компоненты после загрузки
    window.addEventListener('load', () => {
        scrollToTopOnPageChange();
        loadUserPreferences();
    });

    // Экспорт функций для глобального использования
    window.ZhemchugDent = {
        closeMobileMenu,
        scrollToTopOnPageChange,
        storage
    };

})();