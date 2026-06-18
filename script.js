const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const controls = document.querySelector('.controls');
const menuBtn = document.querySelector('.menu');
const patternToggle = document.querySelector('.pattern-toggle');
const mockupToggle = document.querySelector('.mockup-toggle');
const mockupModal = document.querySelector('.mockup-modal');
const mockupModalImage = document.querySelector('.mockup-modal__dialog img');
const mockupSlides = {
    19: {
        src: 'images/мокап/бланк.png',
        alt: 'Мокап фирменного бланка'
    },
    20: {
        src: 'images/мокап/папка.png',
        alt: 'Мокап папки для бумаги'
    },
    21: {
        src: 'images/мокап/визитка.png',
        alt: 'Мокап визитки'
    },
    22: {
        src: 'images/мокап/конверт.png',
        alt: 'Мокап конверта'
    },
    23: {
        src: 'images/мокап/евробуклет1.png',
        alt: 'Мокап евробуклета'
    },
    24: {
        src: 'images/мокап/флаер.png',
        alt: 'Мокап флаера'
    },
    25: {
        src: 'images/мокап/бейдж.png',
        alt: 'Мокап бейджа'
    },
    26: {
        src: 'images/мокап/шары.png',
        alt: 'Мокап шариков'
    },
    27: {
        src: 'images/мокап/именные_наклейки.png',
        alt: 'Мокап именных наклеек'
    },
    28: {
        src: 'images/мокап/футболка1.png',
        alt: 'Мокап футболки'
    },
    30: {
        src: 'images/мокап/баннер1.png',
        alt: 'Мокап баннера'
    },
    31: {
        src: 'images/мокап/плакат1.png',
        alt: 'Мокап плаката'
    },
    32: {
        src: 'images/мокап/флагштоки.png',
        alt: 'Мокап флагштоков'
    },
    33: {
        src: 'images/мокап/ручка.png',
        alt: 'Мокап ручки'
    },
    34: {
        src: 'images/мокап/приглашения.png',
        alt: 'приглашения.png'
    },
    35: {
        src: 'images/мокап/пакеты.png',
        alt: 'Подарочные пакеты'
    },
    36: {
        src: 'images/мокап/коробка1.png',
        alt: 'Мокап коробки'
    },
    37: {
        src: 'images/мокап/шоппер.png',
        alt: 'Мокап шоппера'
    },
    38: {
        src: 'images/мокап/диск.png',
        alt: 'Мокап мини-диско CD диска'
    },
    39: {
        src: 'images/мокап/наклейки.png',
        alt: 'Мокап наклеек'
    },
    40: {
        src: 'images/мокап/сообщество_вк.png',
        alt: 'Мокап сообщества Вконтакте'
    },
    41: {
        src: 'images/мокап/посты1.png',
        alt: 'Мокап постов'
    },
    
};

const totalSlides = slides.length;

let currentIndex = 0;

const interactiveHintText = {
    hover: '*Эта страница с интерактивными элементами, наведите на изображение',
    clickImage: '*Эта страница с интерактивными элементами, нажмите на изображение',
    clickButtons: '*Эта страница с интерактивными элементами, нажмите на кнопки'
};

const interactiveHintSlides = [6, 8, 11, 17, ...Array.from({ length: 23 }, (_, index) => index + 19).filter((slide) => slide !== 29)];

const setPage17InteractiveHint = (variant) => {
    const hint = document.querySelector('.page17 .interactive-hint');

    if (!hint) {
        return;
    }

    const isClickVariant = variant === 'variant2' || variant === 'variant3';
    hint.closest('.block2')?.classList.toggle('has-interactive-hint', isClickVariant);
    hint.hidden = !isClickVariant;
    hint.textContent = interactiveHintText.clickImage;
};

interactiveHintSlides.forEach((slideNumber) => {
    const slide = document.querySelector(`.page${slideNumber}`);
    const titlepage = slide?.querySelector('.block2 > .titlepage');

    if (!slide || !titlepage || titlepage.nextElementSibling?.classList.contains('interactive-hint')) {
        return;
    }

    const hint = document.createElement('p');
    hint.className = 'interactive-hint';
    hint.textContent = slideNumber === 8 ? interactiveHintText.clickButtons : interactiveHintText.hover;

    titlepage.insertAdjacentElement('afterend', hint);
    titlepage.closest('.block2')?.classList.add('has-interactive-hint');
});

setPage17InteractiveHint('variant1');


// menu

const menuPanel = document.querySelector('.menu-panel');
const menuList = document.querySelector('.menu-list');


function placeControlsInViewport() {
    if (!controls) {
        return;
    }

    const viewport = window.visualViewport;
    const viewportWidth = viewport ? viewport.width : window.innerWidth;
    const viewportHeight = viewport ? viewport.height : window.innerHeight;
    const viewportLeft = viewport ? viewport.offsetLeft : 0;
    const viewportTop = viewport ? viewport.offsetTop : 0;
    const isCompactViewport = viewportWidth <= 1024 || window.innerWidth <= 1024;

    if (!isCompactViewport) {
        controls.style.left = '';
        controls.style.right = '';
        controls.style.top = '';
        controls.style.bottom = '';
        controls.style.width = '';
        controls.style.maxWidth = '';
        controls.style.zIndex = '';
        return;
    }

    const sideInset = viewportWidth <= 640 ? 16 : 30;
    const bottomInset = viewportWidth <= 640 ? 18 : 28;
    const controlsHeight = controls.getBoundingClientRect().height || controls.offsetHeight || 24;
    const controlsWidth = controls.getBoundingClientRect().width || controls.offsetWidth || 0;
    const centeredLeft = viewportLeft + Math.max(sideInset, (viewportWidth - controlsWidth) / 2);

    controls.style.left = `${Math.round(viewportWidth <= 640 ? centeredLeft : viewportLeft + sideInset)}px`;
    controls.style.right = 'auto';
    controls.style.bottom = 'auto';
    controls.style.top = `${Math.round(viewportTop + viewportHeight - controlsHeight - bottomInset)}px`;
    controls.style.width = 'auto';
    controls.style.maxWidth = `${Math.max(0, Math.round(viewportWidth - sideInset * 2))}px`;
    controls.style.zIndex = '2000';
}


function updateControlsPosition() {
    placeControlsInViewport();
    requestAnimationFrame(placeControlsInViewport);
}

function placeMockupModalInViewport() {
    if (!mockupModal) {
        return;
    }

    const viewport = window.visualViewport;
    const viewportWidth = viewport ? viewport.width : window.innerWidth;
    const viewportHeight = viewport ? viewport.height : window.innerHeight;
    const viewportLeft = viewport ? viewport.offsetLeft : 0;
    const viewportTop = viewport ? viewport.offsetTop : 0;
    const isCompactViewport = viewportWidth <= 1024 || window.innerWidth <= 1024;

    if (!isCompactViewport) {
        mockupModal.style.left = '';
        mockupModal.style.top = '';
        mockupModal.style.right = '';
        mockupModal.style.bottom = '';
        mockupModal.style.width = '';
        mockupModal.style.height = '';
        return;
    }

    mockupModal.style.left = `${Math.round(viewportLeft)}px`;
    mockupModal.style.top = `${Math.round(viewportTop)}px`;
    mockupModal.style.right = 'auto';
    mockupModal.style.bottom = 'auto';
    mockupModal.style.width = `${Math.round(viewportWidth)}px`;
    mockupModal.style.height = `${Math.round(viewportHeight)}px`;
}


function updateMockupModalPosition() {
    placeMockupModalInViewport();
    requestAnimationFrame(placeMockupModalInViewport);
}




function updateSlider() {

    slider.style.transform = `translateX(-${currentIndex * 100}vw)`;


    // prev button

    if (currentIndex === 0) {

        prevBtn.style.visibility = 'hidden';
        prevBtn.style.pointerEvents = 'none';

    } else {

        prevBtn.style.visibility = 'visible';
        prevBtn.style.pointerEvents = 'auto';

    }


    // next button

    if (currentIndex === totalSlides - 1) {

        nextBtn.style.visibility = 'hidden';
        nextBtn.style.pointerEvents = 'none';

    } else {

        nextBtn.style.visibility = 'visible';
        nextBtn.style.pointerEvents = 'auto';

    }


    // menu button

    if (currentIndex === 1) {

        menuBtn.style.display = '';
        menuBtn.style.visibility = 'hidden';
        menuBtn.style.pointerEvents = 'none';
        menuPanel.classList.remove('active');

    } else {

        menuBtn.style.display = '';
        menuBtn.style.visibility = 'visible';
        menuBtn.style.pointerEvents = 'auto';

    }

    if (patternToggle) {
        patternToggle.style.display = currentIndex === 15 ? 'inline-flex' : 'none';
    }

    if (mockupToggle) {
        mockupToggle.style.display = mockupSlides[currentIndex] ? 'inline-flex' : 'none';
    }

    updateControlsPosition();

}






function nextSlide() {

    if (currentIndex < totalSlides - 1) {

        currentIndex++;

        updateSlider();

    }

}






function prevSlide() {

    if (currentIndex > 0) {

        currentIndex--;

        updateSlider();

    }

}






// создание пунктов меню

slides.forEach((slide, index) => {

    const title = slide.dataset.title;

    const item = document.createElement('button');

    item.classList.add('menu-item');

    item.textContent = `${index}. ${title}`;


    item.addEventListener('click', () => {

        currentIndex = index;

        updateSlider();

        menuPanel.classList.remove('active');

    });


    menuList.appendChild(item);

});


document.querySelectorAll('.toc-item[data-slide], .section-subnav__item[data-slide]').forEach((item) => {

    item.addEventListener('click', () => {

        currentIndex = Number(item.dataset.slide);
        updateSlider();

    });

});


document.querySelectorAll('.hover-swap').forEach((image) => {

    const wrapper = document.createElement('div');
    wrapper.className = 'hover-crossfade';
    wrapper.style.width = `${image.width}px`;
    wrapper.style.aspectRatio = `${image.width} / ${image.height}`;

    const baseImage = image.cloneNode();
    const hoverImage = image.cloneNode();

    baseImage.classList.remove('hover-swap');
    baseImage.removeAttribute('data-base');
    baseImage.removeAttribute('data-hover');
    baseImage.src = image.dataset.base;
    baseImage.draggable = false;

    hoverImage.classList.remove('hover-swap');
    hoverImage.classList.add('hover-crossfade__hover');
    hoverImage.removeAttribute('data-base');
    hoverImage.removeAttribute('data-hover');
    hoverImage.src = image.dataset.hover;
    hoverImage.draggable = false;

    wrapper.appendChild(baseImage);
    wrapper.appendChild(hoverImage);
    image.replaceWith(wrapper);

});

const mobileSplitGroups = [
    {
        target: '.page11-content, .page11 .block2 > .content',
        images: [
            { file: 'цвета1.png', hoverFile: 'Цвета1.png', width: 592, height: 355, alt: 'Фирменные цвета, часть 1' },
            { file: 'Цвета2.png', width: 592, height: 355, alt: 'Фирменные цвета, часть 2' },
            { file: 'Цвета3.png', width: 789, height: 213, alt: 'Фирменные цвета, часть 3' }
        ]
    },
    {
        target: '.page14-content > .page14-variant--drawings',
        variantClasses: ['page14-variant', 'page14-variant--drawings'],
        images: [
            { file: 'Иллюстр_вар2_1.png', width: 564, height: 252, alt: 'Иллюстрации вариант 2, часть 1', hover: false },
            { file: 'Иллюстр_вар2_2.png', width: 554, height: 255, alt: 'Иллюстрации вариант 2, часть 2', hover: false },
            { file: 'Иллюстр_вар2_3.png', width: 553, height: 229, alt: 'Иллюстрации вариант 2, часть 3', hover: false },
            { file: 'Иллюстр_вар2_4.png', width: 524, height: 230, alt: 'Иллюстрации вариант 2, часть 4', hover: false }
        ]
    },
    {
        target: '.page15-content > .page15-image--pattern',
        variantClasses: ['page15-image', 'page15-image--pattern', 'active'],
        images: [
            { file: 'паттерн1_1.png', width: 354, height: 354, alt: 'Основной паттерн, часть 1', hover: false },
            { file: 'Паттерн1_2.png', width: 705, height: 682, alt: 'Основной паттерн, часть 2', hover: false }
        ]
    },
    {
        target: '.page15-content > .page15-image--colors',
        variantClasses: ['page15-image', 'page15-image--colors'],
        images: [
            { file: 'паттерн2_1.png', width: 721, height: 354, alt: 'Цветовые решения паттерна, часть 1', hover: false },
            { file: 'паттерн2_2.png', width: 721, height: 354, alt: 'Цветовые решения паттерна, часть 2', hover: false },
            { file: 'паттерн2_3.png', width: 721, height: 354, alt: 'Цветовые решения паттерна, часть 3', hover: false }
        ]
    },
    {
        target: '.page16-content > .page16-variant--variant1',
        variantClasses: ['page16-variant', 'page16-variant--variant1', 'active'],
        images: [
            { file: 'фотостиль1_1.png', width: 553, height: 512, alt: 'Фотостиль вариант 1, изображение 1', hover: false },
            { file: 'фотостиль1_2.png', width: 562, height: 559, alt: 'Фотостиль вариант 1, изображение 2', hover: false }
        ]
    },
    {
        target: '.page16-content > .page16-variant--variant2',
        variantClasses: ['page16-variant', 'page16-variant--variant2'],
        images: [
            { file: 'фотостиль2_1.png', width: 363, height: 536, alt: 'Фотостиль вариант 2, изображение 1', hover: false },
            { file: 'фотостиль2_2.png', width: 363, height: 536, alt: 'Фотостиль вариант 2, изображение 2', hover: false },
            { file: 'фотостиль2_3.png', width: 363, height: 536, alt: 'Фотостиль вариант 2, изображение 3', hover: false }
        ]
    },
    {
        target: '.page17-content > .page17-variant--variant1',
        variantClasses: ['page17-variant', 'page17-variant--variant1', 'active'],
        insertAfterTarget: true,
        images: [
            { file: 'Композиции1_1.png', width: 448, height: 448, alt: 'Композиции вариант 1, часть 1', hover: false },
            { file: 'Композиции1_2.png', width: 691, height: 448, alt: 'Композиции вариант 1, часть 2', hover: false },
            { file: 'Композиции1_3.png', width: 987, height: 235, alt: 'Композиции вариант 1, часть 3', hover: false }
        ]
    },
    {
        target: '.page22-content',
        images: [
            { file: 'Конверт1.png', width: 641, height: 556, alt: 'Конверт лицевая сторона' },
            { file: 'Конверт2.png', width: 598, height: 556, alt: 'Конверт оборотная сторона' }
        ]
    },
    {
        target: '.page23-variant--variant1',
        images: [
            { file: 'евробуклет_сторона1_1.png', width: 367, height: 707, alt: 'Евробуклет сторона 1, часть 1' },
            { file: 'евробуклет_сторона1_2.png', width: 367, height: 707, alt: 'Евробуклет сторона 1, часть 2' },
            { file: 'евробуклет_сторона1_3.png', width: 367, height: 707, alt: 'Евробуклет сторона 1, часть 3' }
        ]
    },
    {
        target: '.page23-variant--variant2',
        images: [
            { file: 'евробуклет_сторона2_1.png', width: 336, height: 702, alt: 'Евробуклет сторона 2, часть 1' },
            { file: 'евробуклет_сторона2_2.png', width: 336, height: 702, alt: 'Евробуклет сторона 2, часть 2' },
            { file: 'евробуклет_сторона2_3.png', width: 336, height: 702, alt: 'Евробуклет сторона 2, часть 3' }
        ]
    },
    {
        target: '.page24-content',
        images: [
            { file: 'Флаер1.png', width: 459, height: 656, alt: 'Флаер сторона 1' },
            { file: 'Флаер2.png', width: 459, height: 656, alt: 'Флаер сторона 2' }
        ]
    },
    {
        target: '.page25-content',
        images: [
            { file: 'Бейдж1.png', width: 460, height: 702, alt: 'Бейдж вариант 1' },
            { file: 'Бейдж2.png', width: 460, height: 702, alt: 'Бейдж вариант 2' }
        ]
    },
    {
        target: '.page26-content',
        images: [
            { file: 'Шарик1.png', width: 475, height: 479, alt: 'Шарик вариант 1', hover: false },
            { file: 'Шарик2.png', width: 476, height: 479, alt: 'Шарик вариант 2', hover: false }
        ]
    },
    {
        target: '.page27-content',
        images: [
            { file: 'именные_наклейки1.png', width: 553, height: 330, alt: 'Именные наклейки, вариант 1' },
            { file: 'именные_наклейки2.png', width: 553, height: 330, alt: 'Именные наклейки, вариант 2' },
            { file: 'именные_наклейки3.png', width: 553, height: 330, alt: 'Именные наклейки, вариант 3' },
            { file: 'именные_наклейки4.png', width: 553, height: 330, alt: 'Именные наклейки, вариант 4' }
        ]
    },
    {
        target: '.page32-content',
        images: [
            { file: 'Флагшток1.png', width: 341, height: 776, alt: 'Флагшток вариант 1' },
            { file: 'Флагшток2.png', width: 341, height: 776, alt: 'Флагшток вариант 2' },
            { file: 'Флагшток3.png', width: 341, height: 776, alt: 'Флагшток вариант 3' }
        ]
    },
    {
        target: '.page34-content',
        images: [
            { file: 'Приглашение1.png', width: 585, height: 369, alt: 'Приглашение вариант 1' },
            { file: 'Приглашение2.png', width: 585, height: 369, alt: 'Приглашение вариант 2' },
            { file: 'Приглашение3.png', width: 585, height: 369, alt: 'Приглашение вариант 3' },
            { file: 'Приглашение4.png', width: 585, height: 369, alt: 'Приглашение вариант 4' }
        ]
    },
    {
        target: '.page35-content',
        images: [
            { file: 'Пакет1.png', width: 406, height: 510, alt: 'Подарочный пакет вариант 1' },
            { file: 'Пакет2.png', width: 405, height: 514, alt: 'Подарочный пакет вариант 2' },
            { file: 'Пакет3.png', width: 405, height: 514, alt: 'Подарочный пакет вариант 3' }
        ]
    },
    {
        target: '.page36-variant--variant1',
        images: [
            { file: 'Коробка1_1.png', width: 717, height: 689, alt: 'Подарочная коробка вариант 1, часть 1' },
            { file: 'Коробка1_2.png', width: 347, height: 788, alt: 'Подарочная коробка вариант 1, часть 2' }
        ]
    },
    {
        target: '.page36-variant--variant2',
        images: [
            { file: 'Коробка2_1.png', width: 719, height: 689, alt: 'Подарочная коробка вариант 2, часть 1' },
            { file: 'Коробка2_2.png', width: 348, height: 758, alt: 'Подарочная коробка вариант 2, часть 2' }
        ]
    },
    {
        target: '.page38-content',
        images: [
            { file: 'Диск1.png', width: 584, height: 575, alt: 'Мини-диско CD диск, часть 1' },
            { file: 'Диск2.png', width: 584, height: 575, alt: 'Мини-диско CD диск, часть 2' }
        ]
    },
    {
        target: '.page39-content',
        images: [
            { file: 'Наклейка1.png', width: 276, height: 279, alt: 'Наклейка вариант 1' },
            { file: 'Наклейка2.png', width: 279, height: 279, alt: 'Наклейка вариант 2' },
            { file: 'Наклейка3.png', width: 279, height: 279, alt: 'Наклейка вариант 3' },
            { file: 'Наклейка4.png', width: 276, height: 278, alt: 'Наклейка вариант 4' },
            { file: 'Наклейка5.png', width: 279, height: 278, alt: 'Наклейка вариант 5' },
            { file: 'Наклейка6.png', width: 282, height: 278, alt: 'Наклейка вариант 6' }
        ]
    },
    {
        target: '.page40-content',
        images: [
            { file: 'сообщество_вк_аватарка.png', width: 321, height: 322, alt: 'Сообщество ВКонтакте, аватарка' },
            { file: 'сообщество_вк_баннер.png', width: 777, height: 357, alt: 'Сообщество ВКонтакте, баннер' },
            { file: 'сообщество_вк_меню1.png', width: 698, height: 178, alt: 'Сообщество ВКонтакте, меню 1' },
            { file: 'сообщество_вк_меню2.png', width: 435, height: 141, alt: 'Сообщество ВКонтакте, меню 2' }
        ]
    },
    {
        target: '.page41-variant--variant1',
        images: [
            { file: 'Посты1_1.png', width: 425, height: 488, alt: 'Посты вариант 1, изображение 1' },
            { file: 'Посты1_2.png', width: 425, height: 488, alt: 'Посты вариант 1, изображение 2' },
            { file: 'Посты1_3.png', width: 425, height: 488, alt: 'Посты вариант 1, изображение 3' }
        ]
    },
    {
        target: '.page41-variant--variant2',
        images: [
            { file: 'Посты2_1.png', width: 527, height: 587, alt: 'Посты вариант 2, изображение 1' },
            { file: 'Посты2_2.png', width: 526, height: 587, alt: 'Посты вариант 2, изображение 2' }
        ]
    }
];

function createMobileSplitImage(image) {
    const wrapper = document.createElement('div');
    wrapper.className = 'hover-crossfade mobile-split__image';
    wrapper.style.width = `${image.width}px`;
    wrapper.style.aspectRatio = `${image.width} / ${image.height}`;

    const baseImage = document.createElement('img');
    baseImage.src = `img_for_mobile/база/${image.file}`;
    baseImage.alt = image.alt;
    baseImage.draggable = false;
    wrapper.appendChild(baseImage);

    if (image.hover !== false) {
        const hoverImage = document.createElement('img');
        hoverImage.src = `img_for_mobile/ховер/${image.hoverFile || image.file}`;
        hoverImage.alt = '';
        hoverImage.draggable = false;
        hoverImage.className = 'hover-crossfade__hover';
        wrapper.appendChild(hoverImage);

        wrapper.tabIndex = 0;
        wrapper.setAttribute('role', 'button');
        wrapper.setAttribute('aria-label', `${image.alt}: показать интерактивный вариант`);

        const toggleMobileHover = () => {
            const isActive = wrapper.classList.toggle('mobile-is-hover');
            wrapper.setAttribute('aria-pressed', String(isActive));
        };

        wrapper.addEventListener('click', toggleMobileHover);
        wrapper.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleMobileHover();
            }
        });
    }

    return wrapper;
}

mobileSplitGroups.forEach((group) => {
    const target = document.querySelector(group.target);

    if (!target) {
        return;
    }

    const split = document.createElement('div');
    split.className = 'mobile-split';

    if (group.variantClasses) {
        split.classList.add(...group.variantClasses);
    }

    group.images.forEach((image) => {
        split.appendChild(createMobileSplitImage(image));
    });

    const content = target.closest('.content');
    content?.classList.add('has-mobile-split');

    if (target.matches('img') || group.insertAfterTarget) {
        target.insertAdjacentElement('afterend', split);
    } else {
        target.appendChild(split);
    }
});


document.querySelectorAll('.page14-tab').forEach((tab) => {

    tab.addEventListener('click', () => {

        const variant = tab.dataset.variant;

        document.querySelectorAll('.page14-tab').forEach((button) => {
            button.classList.toggle('active', button === tab);
        });

        document.querySelectorAll('.page14-text').forEach((text) => {
            text.classList.toggle('active', text.classList.contains(`page14-text--${variant}`));
        });

        document.querySelectorAll('.page14-variant').forEach((image) => {
            const isActive = image.classList.contains(`page14-variant--${variant}`);
            image.classList.toggle('active', isActive);
            image.hidden = !isActive;
        });

    });

});

document.querySelectorAll('.page14-variant').forEach((image) => {
    image.hidden = !image.classList.contains('active');
});


document.querySelectorAll('.page8-flower-button').forEach((button) => {

    button.addEventListener('click', () => {

        const preview = document.querySelector('.page8-logo-preview');
        const logo = button.dataset.logo;

        if (!preview || !logo) {
            return;
        }

        document.querySelectorAll('.page8-flower-button').forEach((item) => {
            item.classList.toggle('active', item === button);
        });

        preview.src = logo;

    });

});


document.querySelectorAll('.page16-tab').forEach((tab) => {

    tab.addEventListener('click', () => {

        const variant = tab.dataset.variant;

        document.querySelectorAll('.page16-tab').forEach((button) => {
            button.classList.toggle('active', button === tab);
        });

        document.querySelectorAll('.page16-text').forEach((text) => {
            text.classList.toggle('active', text.classList.contains(`page16-text--${variant}`));
        });

        document.querySelectorAll('.page16-variant').forEach((image) => {
            image.classList.toggle('active', image.classList.contains(`page16-variant--${variant}`));
        });

    });

});


document.querySelectorAll('.page17-tab').forEach((tab) => {

    tab.addEventListener('click', () => {

        const variant = tab.dataset.variant;

        document.querySelectorAll('.page17-tab').forEach((button) => {
            button.classList.toggle('active', button === tab);
        });

        document.querySelectorAll('.page17-text').forEach((text) => {
            text.classList.toggle('active', text.classList.contains(`page17-text--${variant}`));
        });

        document.querySelectorAll('.page17-variant').forEach((image) => {
            image.classList.toggle('active', image.classList.contains(`page17-variant--${variant}`));
        });

        setPage17InteractiveHint(variant);

        document.querySelectorAll('.page17-step').forEach((step) => {
            resetPage17Step(step);
        });

    });

});

const setPage17StepImage = (image, src, smooth = false) => {
    if (!image || !src) {
        return;
    }

    if (!smooth || image.getAttribute('src') === src) {
        image.src = src;
        image.classList.remove('is-fading');
        return;
    }

    image.classList.add('is-fading');

    window.setTimeout(() => {
        image.src = src;

        window.requestAnimationFrame(() => {
            image.classList.remove('is-fading');
        });
    }, 170);
};

const stopPage17Step = (step) => {
    if (step.dataset.timer) {
        window.clearInterval(Number(step.dataset.timer));
        delete step.dataset.timer;
    }
};

const resetPage17Step = (step) => {
    const sequence = step.dataset.sequence?.split('|') || [];
    const image = step.querySelector('img');

    stopPage17Step(step);
    step.dataset.index = String(Math.max(sequence.length - 1, 0));

    if (sequence.length && image) {
        setPage17StepImage(image, sequence[sequence.length - 1]);
    }
};

document.querySelectorAll('.page17-step').forEach((step) => {

    resetPage17Step(step);

    step.addEventListener('click', () => {

        const sequence = step.dataset.sequence?.split('|') || [];

        if (sequence.length < 2) {
            return;
        }

        const image = step.querySelector('img');

        stopPage17Step(step);
        step.dataset.index = '0';

        if (image) {
            setPage17StepImage(image, sequence[0], true);
        }

        const timer = window.setInterval(() => {
            const currentStep = Number(step.dataset.index || 0);
            const nextStep = currentStep + 1;

            if (nextStep >= sequence.length) {
                stopPage17Step(step);
                return;
            }

            step.dataset.index = String(nextStep);

            if (image) {
                setPage17StepImage(image, sequence[nextStep], true);
            }

            if (nextStep === sequence.length - 1) {
                stopPage17Step(step);
            }
        }, 520);

        step.dataset.timer = String(timer);

    });

});

document.querySelectorAll('.page23-tab').forEach((tab) => {

    tab.addEventListener('click', () => {

        const variant = tab.dataset.variant;

        document.querySelectorAll('.page23-tab').forEach((button) => {
            button.classList.toggle('active', button === tab);
        });

        document.querySelectorAll('.page23-variant').forEach((image) => {
            image.classList.toggle('active', image.classList.contains(`page23-variant--${variant}`));
        });

    });

});

document.querySelectorAll('.page28-tab').forEach((tab) => {

    tab.addEventListener('click', () => {

        const variant = tab.dataset.variant;

        document.querySelectorAll('.page28-tab').forEach((button) => {
            button.classList.toggle('active', button === tab);
        });

        document.querySelectorAll('.page28-variant').forEach((image) => {
            image.classList.toggle('active', image.classList.contains(`page28-variant--${variant}`));
        });

    });

});

document.querySelectorAll('.page30-tab').forEach((tab) => {

    tab.addEventListener('click', () => {

        const variant = tab.dataset.variant;

        document.querySelectorAll('.page30-tab').forEach((button) => {
            button.classList.toggle('active', button === tab);
        });

        document.querySelectorAll('.page30-variant').forEach((image) => {
            image.classList.toggle('active', image.classList.contains(`page30-variant--${variant}`));
        });

    });

});

document.querySelectorAll('.page31-tab').forEach((tab) => {

    tab.addEventListener('click', () => {

        const variant = tab.dataset.variant;

        document.querySelectorAll('.page31-tab').forEach((button) => {
            button.classList.toggle('active', button === tab);
        });

        document.querySelectorAll('.page31-variant').forEach((image) => {
            image.classList.toggle('active', image.classList.contains(`page31-variant--${variant}`));
        });

    });

});

document.querySelectorAll('.page36-tab').forEach((tab) => {

    tab.addEventListener('click', () => {

        const variant = tab.dataset.variant;

        document.querySelectorAll('.page36-tab').forEach((button) => {
            button.classList.toggle('active', button === tab);
        });

        document.querySelectorAll('.page36-variant').forEach((image) => {
            image.classList.toggle('active', image.classList.contains(`page36-variant--${variant}`));
        });

        document.querySelectorAll('.page36-text').forEach((text) => {
            text.classList.toggle('active', text.classList.contains(`page36-text--${variant}`));
        });

    });

});

document.querySelectorAll('.page41-tab').forEach((tab) => {

    tab.addEventListener('click', () => {

        const variant = tab.dataset.variant;

        document.querySelectorAll('.page41-tab').forEach((button) => {
            button.classList.toggle('active', button === tab);
        });

        document.querySelectorAll('.page41-variant').forEach((image) => {
            image.classList.toggle('active', image.classList.contains(`page41-variant--${variant}`));
        });

    });

});


if (patternToggle) {

    let patternMode = 'pattern';

    patternToggle.addEventListener('click', () => {

        patternMode = patternMode === 'pattern' ? 'colors' : 'pattern';

        const isColors = patternMode === 'colors';

        patternToggle.textContent = isColors ? 'Паттерн' : 'Цветовые решения';
        patternToggle.classList.toggle('active', isColors);

        document.querySelectorAll('.page15-title').forEach((title) => {
            const isActive = title.classList.contains(isColors ? 'page15-title--colors' : 'page15-title--pattern');
            title.classList.toggle('active', isActive);
            title.hidden = !isActive;
        });

        document.querySelectorAll('.page15-text').forEach((text) => {
            const isActive = text.classList.contains(isColors ? 'page15-text--colors' : 'page15-text--pattern');
            text.classList.toggle('active', isActive);
            text.hidden = !isActive;
        });

        document.querySelectorAll('.page15-image').forEach((image) => {
            const isActive = image.classList.contains(isColors ? 'page15-image--colors' : 'page15-image--pattern');
            image.classList.toggle('active', isActive);
            image.hidden = !isActive;
        });

    });

}


if (mockupToggle && mockupModal) {
    let lastMockupOpen = 0;

    const closeMockupModal = () => {
        mockupModal.classList.remove('active');
        mockupModal.setAttribute('aria-hidden', 'true');
        updateMockupModalPosition();
    };

    const openMockupModal = () => {
        const mockup = { ...mockupSlides[currentIndex] };

        if (!mockup.src) {
            return;
        }

        if (currentIndex === 23) {
            const activeVariant = document.querySelector('.page23-tab.active')?.dataset.variant;
            mockup.src = activeVariant === 'variant2' ? 'images/мокап/евробуклет2.png' : 'images/мокап/евробуклет1.png';
            mockup.alt = activeVariant === 'variant2' ? 'Мокап евробуклета вариант 2' : 'Мокап евробуклета вариант 1';
        }

        if (currentIndex === 28) {
            const activeVariant = document.querySelector('.page28-tab.active')?.dataset.variant || 'variant1';
            const variantNumber = activeVariant.replace('variant', '');
            mockup.src = `images/мокап/футболка${variantNumber}.png`;
            mockup.alt = `Мокап футболки вариант ${variantNumber}`;
        }

        if (currentIndex === 30) {
            const activeVariant = document.querySelector('.page30-tab.active')?.dataset.variant || 'variant1';
            const variantNumber = activeVariant.replace('variant', '');
            mockup.src = `images/мокап/баннер${variantNumber}.png`;
            mockup.alt = `Мокап баннера вариант ${variantNumber}`;
        }

        if (currentIndex === 31) {
            const activeVariant = document.querySelector('.page31-tab.active')?.dataset.variant || 'variant1';
            const variantNumber = activeVariant.replace('variant', '');
            mockup.src = `images/мокап/плакат${variantNumber}.png`;
            mockup.alt = `Мокап плаката вариант ${variantNumber}`;
        }

        if (currentIndex === 36) {
            const activeVariant = document.querySelector('.page36-tab.active')?.dataset.variant || 'variant1';
            const variantNumber = activeVariant.replace('variant', '');
            mockup.src = `images/мокап/коробка${variantNumber}.png`;
            mockup.alt = `Мокап коробка вариант ${variantNumber}`;
        }

        if (currentIndex === 41) {
            const activeVariant = document.querySelector('.page41-tab.active')?.dataset.variant || 'variant1';
            const variantNumber = activeVariant.replace('variant', '');
            mockup.src = `images/мокап/посты${variantNumber}.png`;
            mockup.alt = `Мокап постов вариант ${variantNumber}`;
        }

        if (mockup && mockupModalImage) {
            mockupModalImage.src = mockup.src;
            mockupModalImage.alt = mockup.alt;
        }

        mockupModal.classList.add('active');
        mockupModal.setAttribute('aria-hidden', 'false');
        updateMockupModalPosition();
    };

    const openMockupModalFromControl = (event) => {
        const isMousePointer = event.type === 'pointerdown' && event.pointerType === 'mouse';

        if (isMousePointer) {
            return;
        }

        if (Date.now() - lastMockupOpen < 450) {
            if (event.cancelable) {
                event.preventDefault();
            }

            event.stopPropagation();
            return;
        }

        lastMockupOpen = Date.now();

        if (event.cancelable) {
            event.preventDefault();
        }

        event.stopPropagation();
        openMockupModal();
    };

    mockupToggle.addEventListener('pointerdown', openMockupModalFromControl);
    mockupToggle.addEventListener('touchstart', openMockupModalFromControl, { passive: false });

    mockupToggle.addEventListener('click', (event) => {
        if (Date.now() - lastMockupOpen < 450) {
            event.preventDefault();
            event.stopPropagation();
            return;
        }

        lastMockupOpen = Date.now();
        openMockupModal();
    });

    mockupModal.querySelectorAll('.mockup-modal__backdrop').forEach((button) => {
        button.addEventListener('click', closeMockupModal);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mockupModal.classList.contains('active')) {
            closeMockupModal();
        }
    });

}


// перейти к содержанию

menuBtn.addEventListener('click', () => {

    currentIndex = 1;
    menuPanel.classList.remove('active');
    updateSlider();

});


let touchStartX = 0;
let touchStartY = 0;
let touchStartTime = 0;

slider.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 1 || event.target.closest('button, .mockup-modal.active')) {
        touchStartTime = 0;
        return;
    }

    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
    touchStartTime = Date.now();
}, { passive: true });

slider.addEventListener('touchend', (event) => {
    if (!touchStartTime) {
        return;
    }

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;
    const elapsed = Date.now() - touchStartTime;

    touchStartTime = 0;

    if (elapsed > 700 || Math.abs(deltaX) < 52 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) {
        return;
    }

    if (deltaX < 0) {
        nextSlide();
    } else {
        prevSlide();
    }
}, { passive: true });


window.addEventListener('resize', updateControlsPosition);
window.addEventListener('resize', updateMockupModalPosition);

if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', updateControlsPosition);
    window.visualViewport.addEventListener('scroll', updateControlsPosition);
    window.visualViewport.addEventListener('resize', updateMockupModalPosition);
    window.visualViewport.addEventListener('scroll', updateMockupModalPosition);
}

document.querySelectorAll('.page15-title, .page15-text, .page15-image').forEach((element) => {
    element.hidden = !element.classList.contains('active');
});




updateSlider();
