// script.js - интерактивность и управление страницами

// Данные для страниц (уникальный контент)
const siteData = {
    home: {
        title: "Привет, я Милена Сафина",
        intro: "Студент-программист, 3 курс • 18 лет • УКГП",
        description: "Создаю элегантный код и современные веб-решения. Увлечена разработкой, алгоритмами и дизайном интерфейсов. Постоянно учусь новому и стремлюсь к созданию полезных цифровых продуктов.",
        cta: "Показать достижения",
        achievements: [
            "Диплом участника отборочных соревнований на право участия в Регионального этапа чемпионата по профессиональному мастерству Профессионалы",
            "Сертификат конкурсанта Регионального этапа чемпионата по профессиональному мастерству Профессионалы"
            
        ]
    },
    about: {
        title: "Обо мне",
        bio: "Меня зовут Милена Артуровна Сафина, мне 18 лет, я студентка 3 курса. Постоянно учусь новому, участвую и развиваю свои навыки.",
        education: "Изучаю современные фреймворки и архитектуру ПО.",
        goals: "Моя цель — стать Fullstack-разработчиком международного уровня, внедрять инновации и создавать продукты, которые меняют жизнь к лучшему. В планах: изучить React, TypeScript и Go, а также внести вклад в Open Source проекты.",
        skills: ["HTML5/CSS3", "JavaScript (ES6+)", "Python", "Git & GitHub", "UI/UX основы", "Адаптивная вёрстка"],
        experience: "Местом прохождения производственной практики выбрана Администрация городского поселения город Учалы муниципального района Учалинский район Республики Башкортостан \nВолонтерство и участие в разных мероприятиях и конкурсах"
    },
    contents: {
        title: "Моё портфолио",
        subtitle: "Проекты, которыми я горжусь",
        projects: [
            { name: "Информационная система для салона фото-услуг", desc: "Информационная система для автоматизации салона и его качественной работы.", icon: "fas fa-hand-holding-heart", tags: ["1С"] },
            { name: "Сайт-визитка фрилансера", desc: "Визуализация портфолио фрилансира, для лучшего ознакомления с его работами.", icon: "fas fa-chart-line", tags: ["JavaScript", "HTML5", "CSS3"] }
        ],
        certificates: [
            "Сертификат конкурсанта Регионального этапа Профессионалы"
        ]
    },
    contact: {
        title: "Контактная информация",
        email: "milkaway1710@gmail.com",
        phone: "8-927-943-17-09",
        location: "Учалы, Россия",
        socials: [
            { name: "GitHub", icon: "fab fa-github", url: "https://github.com", tooltip: "Мои репозитории" },
            { name: "Telegram", icon: "fab fa-telegram", url: "https://t.me", tooltip: "Написать в Telegram" }
        ],
        additional: "Всегда открыта для сотрудничества, стажировок и интересных проектов. Буду рада вашему сообщению! Можете связаться по телефону или в мессенджерах."
    }
};

// Функции рендера страниц
function renderHome() {
    const data = siteData.home;
    // Круглая фотография (можно заменить на своё фото)
    const profilePhoto = "me.jpg";
    return `
        <div class="card">
            <div class="profile-grid">
                <img src="${profilePhoto}" alt="Милена Сафина" class="photo-circle" onerror="this.src='https://ui-avatars.com/api/?background=e6f0fa&color=6c8fb3&name=MS&rounded=true&size=200'">
                <div class="info-text">
                    <h1>${data.title}</h1>
                    <p style="font-size:1.2rem; color:#5a7d9f; font-weight:500;">${data.intro}</p>
                    <p style="margin-top:0.8rem;">${data.description}</p>
                    <button id="achievementModalBtn" class="btn-primary"><i class="fas fa-trophy"></i> ${data.cta}</button>
                </div>
            </div>
            <div style="margin-top: 2rem;">
                <h2>Ключевые достижения</h2>
                <ul style="list-style-type: none; display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 1rem;">
                    ${data.achievements.map(ach => `<li style="background:#f0f6fc; padding:0.5rem 1.2rem; border-radius:2rem; color:#2c4c6e;">${ach}</li>`).join('')}
                </ul>
            </div>
            <div style="margin-top: 1.5rem; background: #f4f9fe; padding: 1rem; border-radius: 1.5rem;">
                <i class="fas fa-quote-left" style="color:#6c8fb3;"></i> "Код — это поэзия логики, а хороший программист — творец"
            </div>
        </div>
    `;
}

function renderAbout() {
    const data = siteData.about;
    const experienceList = data.experience.split('\n').map(item => `<li style="margin-bottom: 0.5rem;">${item}</li>`).join('');
    return `
        <div class="card">
            <h1>${data.title}</h1>
            <div class="profile-grid">
                <img src="me.jpg" alt="Милена Сафина" class="photo-circle" onerror="this.src='https://ui-avatars.com/api/?background=e6f0fa&color=6c8fb3&name=MS&rounded=true&size=200'" style="width:140px; height:140px;">
                <div class="info-text">
                    <p>${data.bio}</p>
                </div>
            </div>
            <h2>Образование</h2>
            <p>${data.education}</p>
            <h2>Цели и амбиции</h2>
            <p>${data.goals}</p>
            <h2>Технологии и навыки</h2>
            <div class="skills-list">
                ${data.skills.map(skill => `<span class="skill-chip">${skill}</span>`).join('')}
            </div>
            <h2>Опыт работы и активности</h2>
            <ul style="margin-left: 1.5rem; color: var(--text-light);">${experienceList}</ul>
            <div class="timeline-item">
                
            </div>
            <button id="moreInfoBtn" class="btn-primary"><i class="fas fa-star"></i> Моя философия</button>
        </div>
    `;
}

function renderContents() {
    const data = siteData.contents;
    return `
        <div class="card">
            <h1>${data.title}</h1>
            <p style="font-size: 1.1rem; margin-bottom: 1rem;">${data.subtitle}</p>
            <h2>Проекты</h2>
            <div class="projects-grid">
                ${data.projects.map(proj => `
                    <div class="project-card">
                        <i class="${proj.icon}"></i>
                        <h3>${proj.name}</h3>
                        <p style="font-size: 0.9rem; color: var(--text-light);">${proj.desc}</p>
                        <div class="project-tags">
                            ${proj.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
            <h2>Сертификаты и курсы</h2>
            <ul style="margin: 1rem 0 0 1.5rem;">
                ${data.certificates.map(cert => `<li style="margin: 0.5rem 0;">🎓 ${cert}</li>`).join('')}
            </ul>
            <button id="contentsModalBtn" class="btn-primary"><i class="fas fa-code"></i> Показать итоги 2025</button>
        </div>
    `;
}

function renderContact() {
    const data = siteData.contact;
    return `
        <div class="card">
            <h1>${data.title}</h1>
            <div style="display: flex; gap: 1.5rem; flex-wrap: wrap; margin: 1.5rem 0;">
                <div><i class="fas fa-envelope highlight"></i> <strong>Email:</strong> <a href="mailto:${data.email}" style="color:#5a7d9f;">${data.email}</a></div>
                <div><i class="fas fa-phone-alt highlight"></i> <strong>Телефон:</strong> <a href="tel:+79279431709" style="color:#5a7d9f;">${data.phone}</a></div>
                <div><i class="fas fa-map-marker-alt highlight"></i> <strong>Локация:</strong> ${data.location}</div>
            </div>
            <h2>Социальные сети и профили</h2>
            <div class="social-links">
                ${data.socials.map(soc => `
                    <a href="${soc.url}" target="_blank" class="social-icon" title="${soc.tooltip}">
                        <i class="${soc.icon}"></i> ${soc.name}
                    </a>
                `).join('')}
            </div>
            <div style="margin-top: 2rem; background: #f8fafc; border-radius: 1.5rem; padding: 1rem;">
                <p><i class="fas fa-comment-dots"></i> ${data.additional}</p>
                <button id="contactReminderBtn" class="btn-primary" style="margin-top: 0.8rem;"><i class="fas fa-paper-plane"></i> Напомнить о связи</button>
            </div>
        </div>
    `;
}

// Модальное окно
const modal = document.getElementById('successModal');
let closeModalBtn = document.getElementById('closeModalBtn');

function showModal() {
    if(modal) modal.style.display = 'flex';
}
function hideModal() {
    if(modal) modal.style.display = 'none';
    restoreModalOriginal();
}
function restoreModalOriginal() {
    const modalContent = document.querySelector('#successModal .modal-content');
    if(modalContent) {
        modalContent.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <h3>Спасибо за внимание!</h3>
            <p>Свяжитесь со мной в соцсетях или по телефону. Рада новым возможностям ✨</p>
            <button class="close-modal" id="closeModalBtn">Закрыть</button>
        `;
        const newClose = document.getElementById('closeModalBtn');
        if(newClose) newClose.addEventListener('click', hideModal);
    }
}

if(closeModalBtn) closeModalBtn.addEventListener('click', hideModal);
window.addEventListener('click', (e) => {
    if(e.target === modal) hideModal();
});

// Навигация и рендер
let currentPage = 'home';

function setActiveNav(pageId) {
    document.querySelectorAll('.nav-links a').forEach(link => {
        if(link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function loadPage(page) {
    currentPage = page;
    let content = '';
    if(page === 'home') content = renderHome();
    else if(page === 'about') content = renderAbout();
    else if(page === 'contents') content = renderContents();
    else if(page === 'contact') content = renderContact();
    else content = renderHome();
    
    const renderDiv = document.getElementById('page-render');
    if(renderDiv) {
        renderDiv.innerHTML = content;
        renderDiv.classList.remove('fade-in');
        void renderDiv.offsetWidth;
        renderDiv.classList.add('fade-in');
    }
    setActiveNav(page);
    attachInteractiveEvents(page);
}

function attachInteractiveEvents(page) {
    if(page === 'home') {
        const achievBtn = document.getElementById('achievementModalBtn');
        if(achievBtn) achievBtn.addEventListener('click', showModal);
    }
    if(page === 'about') {
        const moreBtn = document.getElementById('moreInfoBtn');
        if(moreBtn) {
            moreBtn.addEventListener('click', () => {
                const modalContent = document.querySelector('#successModal .modal-content');
                if(modalContent) {
                    modalContent.innerHTML = `
                        <i class="fas fa-heart" style="color:#f43f5e;"></i>
                        <h3>Моя философия</h3>
                        <p>«Программирование — это искусство решать задачи с элегантностью. Я стремлюсь писать код, который вдохновляет и помогает людям. Каждый день — шаг к совершенству.»</p>
                        <button class="close-modal" id="dynamicCloseModal">Закрыть</button>
                    `;
                    const newClose = document.getElementById('dynamicCloseModal');
                    if(newClose) newClose.addEventListener('click', () => {
                        hideModal();
                        restoreModalOriginal();
                    });
                    showModal();
                } else showModal();
            });
        }
    }
    if(page === 'contents') {
        const contentsBtn = document.getElementById('contentsModalBtn');
        if(contentsBtn) {
            contentsBtn.addEventListener('click', () => {
                const modalContent = document.querySelector('#successModal .modal-content');
                if(modalContent) {
                    modalContent.innerHTML = `
                        <i class="fas fa-chart-simple"></i>
                        <h3>Итоги 2025</h3>
                        <p>Сдача демо экзамена<br> прохождение учебной практики<br> Сертификат конкурсанта Регионального этапа Профессионалы</p>
                        <button class="close-modal" id="closeContentsModal">Закрыть</button>
                    `;
                    const closeCustom = document.getElementById('closeContentsModal');
                    if(closeCustom) closeCustom.addEventListener('click', () => {
                        hideModal();
                        restoreModalOriginal();
                    });
                    showModal();
                } else showModal();
            });
        }
    }
    if(page === 'contact') {
        const remindBtn = document.getElementById('contactReminderBtn');
        if(remindBtn) {
            remindBtn.addEventListener('click', () => {
                const modalContent = document.querySelector('#successModal .modal-content');
                if(modalContent) {
                    modalContent.innerHTML = `
                        <i class="fas fa-envelope-open-text"></i>
                        <h3>Контакты сохранены </h3>
                        <p>Вы можете написать Милене по телефону 8-927-943-17-09 или в Telegram. Ожидайте ответ в течение дня!</p>
                        <button class="close-modal" id="restoreModalClose">Понятно</button>
                    `;
                    const restoreBtn = document.getElementById('restoreModalClose');
                    if(restoreBtn) restoreBtn.addEventListener('click', () => {
                        hideModal();
                        restoreModalOriginal();
                    });
                    showModal();
                } else showModal();
            });
        }
    }
}

// Назначение обработчиков навигации
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.getAttribute('data-page');
        if(page) loadPage(page);
    });
});

// Стартовая загрузка
loadPage('home');