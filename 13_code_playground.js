function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// VS School Deluxe v12 — Encyclopedia & AI Studio for Ultimate LMS (React 18 UMD).
(function () {
  'use strict';
  if (typeof React === 'undefined') return;

  const { useState, useEffect, useRef, useMemo, useCallback } = React;
  const REQUIRED_MASTERY = 2;

  const WEB_DATABASE = {"HTML · Текст и заголовки": [["<h1>–<h6>", "html", "easy", "Заголовки 6 уровней"], ["<p>", "html", "easy", "Абзац текста"], ["<span>", "html", "easy", "Строчный контейнер"], ["<strong>", "html", "easy", "Важный жирный текст"], ["<em>", "html", "easy", "Логический курсив"], ["<mark>", "html", "easy", "Выделение маркером"], ["<small>", "html", "easy", "Мелкий примечательный текст"], ["<blockquote>", "html", "easy", "Блочная цитата"], ["<q>", "html", "easy", "Строчная цитата"], ["<code>", "html", "easy", "Фрагмент кода"], ["<pre>", "html", "easy", "Предформатированный текст"], ["<br>", "html", "easy", "Перенос строки"], ["<hr>", "html", "easy", "Горизонтальный разделитель"], ["<abbr>", "html", "medium", "Аббревиатура с title"], ["<time>", "html", "medium", "Машиночитаемая дата/время"], ["<sup>", "html", "easy", "Верхний индекс (степень)"], ["<sub>", "html", "easy", "Нижний индекс (формула)"], ["<del> / <ins>", "html", "medium", "Удалённый и добавленный текст"]], "HTML · Списки, ссылки и медиа": [["<ul>", "html", "easy", "Маркированный список"], ["<ol>", "html", "easy", "Нумерованный список"], ["<li>", "html", "easy", "Пункт списка"], ["<dl> / <dt> / <dd>", "html", "medium", "Список определений"], ["<a>", "html", "easy", "Гиперссылка и якорь"], ["<img>", "html", "easy", "Изображение (src, alt)"], ["<picture>", "html", "medium", "Адаптивные изображения"], ["<figure>", "html", "easy", "Контейнер иллюстрации"], ["<figcaption>", "html", "easy", "Подпись к figure"], ["<svg>", "html", "medium", "Векторная графика"], ["<audio>", "html", "medium", "Аудиоплеер HTML5"], ["<video>", "html", "medium", "Видеоплеер HTML5"], ["<source>", "html", "medium", "Источник медиафайла"], ["<iframe>", "html", "medium", "Встроенный фрейм"], ["<canvas>", "html", "hard", "Холст для 2D/3D графики"], ["<map> / <area>", "html", "hard", "Карта кликабельных областей"], ["<embed>", "html", "medium", "Встраивание внешнего контента"]], "HTML · Таблицы и формы": [["<table>", "html", "easy", "Таблица данных"], ["<thead>", "html", "easy", "Шапка таблицы"], ["<tbody>", "html", "easy", "Основное тело таблицы"], ["<tfoot>", "html", "medium", "Итоговая строка таблицы"], ["<tr>", "html", "easy", "Строка таблицы"], ["<th>", "html", "easy", "Ячейка-заголовок"], ["<td>", "html", "easy", "Ячейка данных"], ["<caption>", "html", "easy", "Название таблицы"], ["<form>", "html", "easy", "Форма отправки данных"], ["<label>", "html", "easy", "Подпись к полю формы"], ["<input>", "html", "easy", "Поле ввода (text/email/...)"], ["<textarea>", "html", "easy", "Многострочное текстовое поле"], ["<select>", "html", "easy", "Выпадающий список"], ["<option>", "html", "easy", "Пункт выпадающего списка"], ["<optgroup>", "html", "medium", "Группа пунктов в select"], ["<button>", "html", "easy", "Интерактивная кнопка"], ["<fieldset>", "html", "medium", "Группа полей формы"], ["<legend>", "html", "medium", "Заголовок fieldset"], ["<datalist>", "html", "medium", "Автодополнение для input"], ["<progress>", "html", "medium", "Индикатор выполнения"], ["<meter>", "html", "medium", "Шкала измерения значения"]], "HTML · Семантика и атрибуты": [["<header>", "html", "easy", "Шапка сайта или секции"], ["<nav>", "html", "easy", "Навигационное меню"], ["<main>", "html", "easy", "Главный контент страницы"], ["<section>", "html", "easy", "Тематический раздел"], ["<article>", "html", "easy", "Независимая карточка/статья"], ["<aside>", "html", "easy", "Боковая панель"], ["<footer>", "html", "easy", "Подвал страницы"], ["<div>", "html", "easy", "Универсальный блочный контейнер"], ["<details>", "html", "easy", "Раскрывающийся спойлер"], ["<summary>", "html", "easy", "Заголовок спойлера details"], ["<dialog>", "html", "medium", "Нативное модальное окно"], ["<template>", "html", "hard", "HTML-шаблон для JS"], ["class / id", "html", "easy", "Идентификация для CSS и JS"], ["data-*", "html", "medium", "Пользовательские атрибуты"], ["aria-label", "html", "medium", "Доступность для скринридеров"], ["<meta>", "html", "medium", "Метаданные и viewport"]], "CSS · Текст, шрифты и цвета": [["color", "css", "easy", "Цвет текста"], ["background", "css", "easy", "Фон элемента (цвет/градиент)"], ["background-color", "css", "easy", "Сплошной цвет фона"], ["background-image", "css", "medium", "Фоновая картинка или градиент"], ["background-size", "css", "medium", "Масштаб фона (cover/contain)"], ["linear-gradient()", "css", "medium", "Линейный градиент"], ["radial-gradient()", "css", "medium", "Радиальный градиент"], ["font-family", "css", "easy", "Семейство шрифтов"], ["font-size", "css", "easy", "Размер шрифта"], ["font-weight", "css", "easy", "Жирность начертания (100–900)"], ["font-style", "css", "easy", "Курсив / обычный стиль"], ["line-height", "css", "easy", "Межстрочный интервал"], ["letter-spacing", "css", "easy", "Межбуквенный интервал"], ["text-align", "css", "easy", "Выравнивание текста"], ["text-decoration", "css", "easy", "Подчёркивание и линии текста"], ["text-transform", "css", "easy", "Регистр букв (uppercase)"], ["text-overflow", "css", "medium", "Многоточие при обрезке"], ["opacity", "css", "easy", "Прозрачность элемента (0..1)"]], "CSS · Блочная модель и позиция": [["width / height", "css", "easy", "Ширина и высота блока"], ["min-width / max-width", "css", "easy", "Ограничения ширины"], ["padding", "css", "easy", "Внутренний отступ"], ["margin", "css", "easy", "Внешний отступ"], ["border", "css", "easy", "Рамка вокруг блока"], ["border-radius", "css", "easy", "Скругление углов"], ["outline", "css", "medium", "Внешняя обводка фокуса"], ["box-sizing", "css", "easy", "Расчёт ширины (border-box)"], ["display", "css", "easy", "Тип отображения блока"], ["position: relative", "css", "medium", "Относительное позиционирование"], ["position: absolute", "css", "medium", "Абсолютное позиционирование"], ["position: fixed", "css", "medium", "Фиксация к окну браузера"], ["position: sticky", "css", "medium", "Липкий блок при скролле"], ["top / right / bottom / left", "css", "medium", "Координаты смещения"], ["z-index", "css", "medium", "Порядок наложения слоёв"], ["overflow", "css", "easy", "Поведение переполнения (hidden/auto)"], ["aspect-ratio", "css", "medium", "Соотношение сторон блока"], ["object-fit", "css", "medium", "Вписывание фото (cover/contain)"]], "CSS · Flexbox и Grid": [["display: flex", "css", "easy", "Включение Flexbox-контейнера"], ["flex-direction", "css", "easy", "Направление оси (row/column)"], ["flex-wrap", "css", "easy", "Перенос элементов на строки"], ["justify-content", "css", "easy", "Выравнивание по главной оси"], ["align-items", "css", "easy", "Выравнивание по поперечной оси"], ["align-self", "css", "medium", "Личное выравнивание элемента"], ["flex", "css", "medium", "Сокращение grow / shrink / basis"], ["flex-grow", "css", "medium", "Растяжение свободного места"], ["order", "css", "medium", "Порядок элемента без правки HTML"], ["gap", "css", "easy", "Отступ между элементами сетки"], ["display: grid", "css", "medium", "Включение CSS Grid-сетки"], ["grid-template-columns", "css", "medium", "Колонки сетки (fr, repeat)"], ["grid-template-rows", "css", "medium", "Строки сетки"], ["grid-column", "css", "medium", "Объединение колонок (span)"], ["grid-row", "css", "medium", "Объединение строк"], ["grid-template-areas", "css", "hard", "Именованные зоны макета"], ["place-items", "css", "easy", "Центрирование в Grid одной строкой"], ["repeat() / minmax()", "css", "hard", "Автоадаптивные колонки Grid"]], "CSS · Эффекты, анимации и адаптив": [["box-shadow", "css", "easy", "Тень вокруг блока"], ["text-shadow", "css", "easy", "Тень текста"], ["filter", "css", "medium", "Фильтры (blur, brightness)"], ["backdrop-filter", "css", "medium", "Размытие фона (стекло)"], ["transform", "css", "medium", "Сдвиг, поворот, масштаб"], ["transition", "css", "easy", "Плавный переход стилей"], ["@keyframes", "css", "medium", "Ключевые кадры анимации"], ["animation", "css", "medium", "Запуск анимации keyframes"], [":hover", "css", "easy", "Стиль при наведении курсора"], [":focus", "css", "easy", "Стиль активного фокуса"], [":active", "css", "easy", "Стиль в момент нажатия"], [":nth-child()", "css", "medium", "Выбор элемента по номеру"], ["::before / ::after", "css", "medium", "Псевдоэлементы контента"], [":root / var()", "css", "medium", "CSS-переменные палитры"], ["@media", "css", "medium", "Медиазапросы для адаптива"], ["clamp()", "css", "hard", "Плавный адаптивный размер"], ["calc()", "css", "medium", "Математика внутри CSS"], ["cursor", "css", "easy", "Вид курсора (pointer)"]], "JS · Основы, условия и функции": [["const", "js", "easy", "Константа (неизменяемая ссылка)"], ["let", "js", "easy", "Изменяемая переменная"], ["typeof", "js", "easy", "Определение типа значения"], ["Шаблонные строки", "js", "easy", "Подстановка `${...}` в ``"], ["if / else", "js", "easy", "Условное ветвление"], ["Тернарный ? :", "js", "easy", "Короткое условие в строку"], ["switch / case", "js", "medium", "Выбор по точному совпадению"], ["&& / || / !", "js", "easy", "Логические И, ИЛИ, НЕ"], ["=== / !==", "js", "easy", "Строгое сравнение с типом"], ["?? (Nullish)", "js", "medium", "Значение по умолчанию для null"], ["?. (Optional Chaining)", "js", "medium", "Безопасный доступ к полям"], ["try / catch", "js", "medium", "Перехват и обработка ошибок"], ["throw new Error", "js", "medium", "Генерация собственной ошибки"], ["function", "js", "easy", "Объявление функции и return"], ["=> (Стрелочная)", "js", "easy", "Краткий синтаксис функции ES6"], ["Параметры по умолчанию", "js", "easy", "Значения аргументов по умолчанию"], ["...spread / ...rest", "js", "medium", "Распаковка и сбор аргументов"], ["Деструктуризация", "js", "medium", "Быстрое извлечение из {} и []"]], "JS · Циклы, массивы и объекты": [["for", "js", "easy", "Классический цикл со счётчиком"], ["for...of", "js", "easy", "Перебор значений массива"], ["for...in", "js", "medium", "Перебор ключей объекта"], ["while", "js", "easy", "Цикл с проверкой условия"], ["Array.push / pop", "js", "easy", "Добавить/удалить с конца"], ["Array.shift / unshift", "js", "easy", "Удалить/добавить в начало"], ["Array.splice()", "js", "medium", "Удаление/вставка по индексу"], ["Array.slice()", "js", "easy", "Копирование части массива"], ["Array.forEach()", "js", "easy", "Проход по каждому элементу"], ["Array.map()", "js", "medium", "Преобразование массива"], ["Array.filter()", "js", "medium", "Фильтрация по условию"], ["Array.reduce()", "js", "hard", "Свёртка массива в одно значение"], ["Array.find()", "js", "medium", "Поиск первого совпадения"], ["Array.some / every", "js", "medium", "Проверка хотя бы одного / всех"], ["Array.sort()", "js", "medium", "Сортировка массива"], ["Array.includes()", "js", "easy", "Проверка наличия элемента"], ["Object.keys / values / entries", "js", "medium", "Получение ключей и пар объекта"], ["Set / Map", "js", "hard", "Уникальные коллекции и словари"]], "JS · Строки, числа, даты и таймеры": [["String.trim()", "js", "easy", "Удаление пробелов по краям"], ["String.split()", "js", "easy", "Разбиение строки в массив"], ["Array.join()", "js", "easy", "Склейка массива в строку"], ["String.replace / replaceAll", "js", "easy", "Замена подстроки"], ["String.toUpperCase / Lower", "js", "easy", "Смена регистра символов"], ["String.includes / startsWith", "js", "easy", "Поиск подстроки в тексте"], ["String.slice()", "js", "easy", "Вырезание фрагмента строки"], ["Number / parseInt / parseFloat", "js", "easy", "Преобразование строки в число"], ["Number.toFixed()", "js", "easy", "Округление до N знаков"], ["Math.round / floor / ceil", "js", "easy", "Округление чисел"], ["Math.random()", "js", "easy", "Случайное число 0..1"], ["Math.max / min / abs", "js", "easy", "Максимум, минимум и модуль"], ["new Date()", "js", "medium", "Работа с датой и временем"], ["Date.now()", "js", "easy", "Текущее время в миллисекундах"], ["setTimeout()", "js", "medium", "Отложенный запуск функции"], ["setInterval()", "js", "medium", "Повторяющийся таймер"], ["JSON.stringify / parse", "js", "medium", "Упаковка и чтение JSON"]], "JS · DOM, события и Full-Stack API": [["document.getElementById()", "js", "easy", "Поиск элемента по id"], ["document.querySelector()", "js", "easy", "Поиск первого элемента по CSS"], ["document.querySelectorAll()", "js", "medium", "Поиск всех элементов по CSS"], ["element.textContent", "js", "easy", "Безопасная замена текста"], ["element.innerHTML", "js", "medium", "Вставка HTML-разметки"], ["element.style", "js", "easy", "Изменение inline-стилей"], ["element.classList", "js", "easy", "add / remove / toggle классов"], ["element.setAttribute()", "js", "medium", "Установка HTML-атрибута"], ["element.dataset", "js", "medium", "Чтение data-* атрибутов"], ["document.createElement()", "js", "medium", "Создание нового DOM-узла"], ["appendChild / remove", "js", "medium", "Вставка и удаление из DOM"], ["addEventListener()", "js", "easy", "Подписка на события UI"], ["e.preventDefault()", "js", "medium", "Отмена перезагрузки формы"], ["e.target.closest()", "js", "hard", "Делегирование событий"], ["new Promise()", "js", "hard", "Асинхронное обещание"], ["async / await", "js", "hard", "Современная асинхронность"], ["fetch() GET / POST", "js", "hard", "HTTP-запросы к Backend API"], ["localStorage", "js", "medium", "Локальное хранилище браузера"]]};
  const CATEGORY_META = {"HTML · Текст и заголовки": {"lang": "html", "color": "#f97316"}, "HTML · Списки, ссылки и медиа": {"lang": "html", "color": "#fb923c"}, "HTML · Таблицы и формы": {"lang": "html", "color": "#ea580c"}, "HTML · Семантика и атрибуты": {"lang": "html", "color": "#f59e0b"}, "CSS · Текст, шрифты и цвета": {"lang": "css", "color": "#38bdf8"}, "CSS · Блочная модель и позиция": {"lang": "css", "color": "#0ea5e9"}, "CSS · Flexbox и Grid": {"lang": "css", "color": "#6366f1"}, "CSS · Эффекты, анимации и адаптив": {"lang": "css", "color": "#8b5cf6"}, "JS · Основы, условия и функции": {"lang": "js", "color": "#eab308"}, "JS · Циклы, массивы и объекты": {"lang": "js", "color": "#d97706"}, "JS · Строки, числа, даты и таймеры": {"lang": "js", "color": "#10b981"}, "JS · DOM, события и Full-Stack API": {"lang": "js", "color": "#c084fc"}};
  const SEED_LESSONS = {"<h1>–<h6>": {"name": "<h1>–<h6>", "enName": "HTML Heading Elements (Levels 1 to 6)", "lang": "html", "difficulty": "easy", "xp": 60, "def": {"ru": "Парные теги <h1>–<h6> создают заголовки на веб-странице — от самого главного (<h1>) до самых мелких (<h6>). Тег <h1> обозначает главную тему всей страницы и используется один раз. Тег <h2> задаёт название крупного раздела, а <h3> — подраздела внутри него. Браузер сам отображает <h1> самым крупным, а <h3> поменьше.", "en": "Paired tags <h1> through <h6> create page headings from the main title (<h1>) down to smaller subheadings (<h6>). Use <h1> once for the main topic, <h2> for major sections, and <h3> for subsections.", "uz": "<h1>–<h6> жуфт теглари веб-саҳифада сарлавҳалар яратади. <h1> энг асосий сарлавҳа бўлиб, саҳифада бир марта ишлатилади. <h2> бўлимлар номини, <h3> эса ички сарлавҳаларни белгилайди."}, "syntax": "<h1>Моя первая страница</h1>\n<h2>О себе</h2>\n<h3>Мои интересы</h3>", "params": [["<h1>...</h1>", "Главный заголовок всей страницы (уровень 1 — самый крупный и важный)"], ["<h2>...</h2>", "Заголовок крупного раздела (уровень 2)"], ["<h3>–<h6>", "Вложенные подзаголовки внутри разделов"]], "remember": {"ru": "У каждого заголовка обязательна закрывающая пара со слешем (</h1>). Не перескакивай через уровни: после <h1> идёт <h2>, затем <h3>.", "en": "Every heading tag needs a closing tag (</h1>), and keep heading levels in order: <h1>, then <h2>, then <h3>.", "uz": "Ҳар бир сарлавҳа теги ёпилиши шарт (</h1>), даражаларни тартиб билан ишлатинг."}, "taskDesc": {"ru": "Создай структуру мини-статьи во вкладке HTML: добавь главный заголовок <h1> «Мой путь в IT», ниже заголовок раздела <h2> «План обучения» и подзаголовок <h3> «Шаг 1: HTML».", "en": "Create a mini-article outline in HTML: add an <h1> main heading, an <h2> section heading, and an <h3> subheading.", "uz": "HTML бўлимида мини-мақола тузинг: асосий <h1> сарлавҳа, <h2> бўлим сарлавҳаси ва <h3> кичик сарлавҳа қўшинг."}, "hints": {"ru": ["Тебе понадобятся три парных тега: <h1>, <h2> и <h3>.", "Каждый тег открывается <h1...> и обязательно закрывается со слешем </h1>.", "<h1>Мой путь в IT</h1>\n<h2>План обучения</h2>\n<h3>Шаг 1: HTML</h3>"], "en": ["You need three paired tags: <h1>, <h2>, and <h3>.", "Close every tag with a slash, e.g. </h1>.", "<h1>My IT Path</h1>\n<h2>Study Plan</h2>\n<h3>Step 1: HTML</h3>"], "uz": ["Сизга учта жуфт тег керак: <h1>, <h2> ва <h3>.", "Ҳар бир тегни слеш билан ёпинг: </h1>.", "<h1>IT йўлим</h1>\n<h2>Ўқув режаси</h2>\n<h3>1-қадам: HTML</h3>"]}, "starter": {"html": "<!-- Напиши <h1>, <h2> и <h3> ниже -->\n", "css": "", "js": ""}, "solution": {"html": "<h1>Мой путь в IT</h1>\n<h2>План обучения</h2>\n<h3>Шаг 1: HTML</h3>"}, "checks": [["html", "<h1\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</h1>", "Добавь непустой главный заголовок <h1>...</h1>."], ["html", "<h2\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</h2>", "Добавь заголовок раздела <h2>...</h2>."], ["html", "<h3\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</h3>", "Добавь подзаголовок <h3>...</h3>."]]}, "<p>": {"name": "<p>", "enName": "HTML Paragraph Element", "lang": "html", "difficulty": "easy", "xp": 60, "def": {"ru": "Парный тег <p> (от английского paragraph — абзац) создаёт отдельный абзац текста. Браузер автоматически ставит каждый новый <p> с новой строки и добавляет аккуратный отступ сверху и снизу, чтобы текст было удобно читать.", "en": "The paired <p> tag defines a text paragraph. Browsers automatically start each <p> on a new line with clean vertical spacing.", "uz": "<p> жуфт теги матн абзацини яратади. Браузер ҳар бир <p> ни янги қатордан бошлайди ва орасига бўш жой қўшади."}, "syntax": "<h1>О себе</h1>\n<p>Привет! Я начинаю изучать веб-разработку.</p>\n<p>Сегодня я осваиваю абзацы в HTML.</p>", "params": [["<p>", "Открывающий тег начала абзаца"], ["</p>", "Закрывающий тег конца абзаца"]], "remember": {"ru": "Каждый отдельный абзац оборачивай в свою пару <p>...</p>. Не ставь заголовки <h1> внутрь <p>.", "en": "Wrap each separate paragraph in its own <p>...</p> pair. Never nest headings inside <p>.", "uz": "Ҳар бир абзацни алоҳида <p>...</p> ичига олинг."}, "taskDesc": {"ru": "Добавь заголовок <h1> «О себе» и напиши под ним два разных абзаца с помощью тега <p>: расскажи в первом, как тебя зовут, а во втором — чему хочешь научиться.", "en": "Add an <h1> heading and two separate <p> paragraphs below it.", "uz": "<h1> сарлавҳаси ва унинг остида иккита алоҳида <p> абзац ёзинг."}, "hints": {"ru": ["Сначала напиши заголовок <h1>О себе</h1>.", "Ниже добавь два парных тега <p>...</p> с текстом внутри.", "<h1>О себе</h1>\n<p>Меня зовут Артём.</p>\n<p>Я хочу научиться делать сайты.</p>"], "en": ["Start with <h1>About Me</h1>.", "Add two <p>...</p> tags below it.", "<h1>About Me</h1>\n<p>My name is Alex.</p>\n<p>I want to build websites.</p>"], "uz": ["Аввал <h1>Ўзим ҳақимда</h1> ёзинг.", "Пастига иккита <p>...</p> қўшинг.", "<h1>Ўзим ҳақимда</h1>\n<p>Менинг исмим Али.</p>\n<p>Мен сайт яратишни ўрганмоқчиман.</p>"]}, "starter": {"html": "<!-- Напиши заголовок <h1> и два абзаца <p> -->\n", "css": "", "js": ""}, "solution": {"html": "<h1>О себе</h1>\n<p>Привет! Я изучаю HTML шаг за шагом.</p>\n<p>Моя цель — создать свой первый сайт.</p>"}, "checks": [["html", "<h1\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</h1>", "Добавь заголовок <h1>...</h1>."], ["html", "(<p\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</p>[\\s\\S]*?){2}", "Добавь минимум два непустых абзаца <p>...</p>."]]}, "<strong>": {"name": "<strong>", "enName": "Strong Importance Text Element", "lang": "html", "difficulty": "easy", "xp": 60, "def": {"ru": "Парный тег <strong> выделяет самые важные слова внутри текста. Браузер автоматически показывает такой текст жирным шрифтом. Тег <strong> обычно пишется прямо внутри абзаца <p> вокруг ключевого слова или фразы.", "en": "The <strong> tag marks important words inside text and renders them in bold. It is placed inline inside paragraphs like <p>.", "uz": "<strong> теги матн ичидаги муҳим сўзларни қалин (жирный) қилиб ажратиб кўрсатади."}, "syntax": "<p>Главное правило: <strong>практикуйся каждый день</strong>!</p>", "params": [["<strong>...</strong>", "Выделяет важную часть фразы жирным начертанием"]], "remember": {"ru": "Тег <strong> вкладывается внутрь <p>, но закрывается строго раньше, чем </p>: <p>Текст <strong>важно</strong>.</p>.", "en": "Always close </strong> before closing the surrounding </p>.", "uz": "<strong> тегини </p> дан олдин ёпинг."}, "taskDesc": {"ru": "Напиши абзац <p> с коротким советом для новичков и выдели в нём самое важное слово или фразу тегом <strong>.", "en": "Write a <p> paragraph with a tip and highlight the key word using <strong>.", "uz": "<p> абзацида маслаҳат ёзинг ва муҳим сўзни <strong> билан ажратинг."}, "hints": {"ru": ["Создай абзац <p>...</p>.", "Внутри него оберни важное слово в <strong>...</strong>.", "<p>Чтобы освоить HTML, нужно <strong>писать код руками</strong>.</p>"], "en": ["Create a <p>...</p> paragraph.", "Wrap the key phrase in <strong>...</strong>.", "<p>To learn HTML, <strong>practice every day</strong>.</p>"], "uz": ["<p>...</p> абзац яратинг.", "Муҳим сўзни <strong>...</strong> ичига олинг.", "<p>HTML ўрганиш учун <strong>ҳар куни машқ қилинг</strong>.</p>"]}, "starter": {"html": "<h1>Совет дня</h1>\n<!-- Добавь абзац <p> с важным словом в <strong> -->\n", "css": "", "js": ""}, "solution": {"html": "<h1>Совет дня</h1>\n<p>Чтобы быстро выучить HTML, нужно <strong>писать код каждый день</strong>.</p>"}, "checks": [["html", "<p\\b[^>]*>[\\s\\S]*?<strong\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</strong>[\\s\\S]*?</p>", "Добавь абзац <p>, внутри которого есть непустой тег <strong>...</strong>."]]}, "<a>": {"name": "<a>", "enName": "HTML Anchor (Hyperlink) Element", "lang": "html", "difficulty": "easy", "xp": 60, "def": {"ru": "Парный тег <a> (anchor — якорь) создаёт кликабельную ссылку на другой сайт или страницу. Адрес, куда ведёт ссылка, указывается в атрибуте href внутри открывающего тега, а видимый текст ссылки пишется между <a> и </a>.", "en": "The <a> tag creates a clickable hyperlink. Put the destination URL in the href attribute and the visible label between <a> and </a>.", "uz": "<a> теги босиладиган ҳавола (ссылка) яратади. Манзил href атрибутига ёзилади, кўринадиган матн эса <a> ва </a> орасида бўлади."}, "syntax": "<a href=\"https://google.com\">Открыть Google</a>\n<p>Перейти на <a href=\"https://wikipedia.org\">Википедию</a></p>", "params": [["href=\"...\"", "Обязательный атрибут — адрес страницы, на которую ведёт ссылка"], ["Текст ссылки", "Слова между <a> и </a>, на которые нажимает пользователь"]], "remember": {"ru": "Адрес внешнего сайта всегда начинается с https://, а значение атрибута href обязательно берётся в кавычки.", "en": "External URLs should start with https:// and be wrapped in quotes inside href=\"...\".", "uz": "Ташқи сайт манзили https:// билан бошланади ва қўштирноқ ичида ёзилади."}, "taskDesc": {"ru": "Создай заголовок <h2> «Полезные сайты» и добавь ниже ссылку <a> с атрибутом href=\"https://wikipedia.org\" и текстом «Открыть Википедию».", "en": "Add an <h2> heading and an <a> link with href=\"https://wikipedia.org\" and visible link text.", "uz": "<h2> сарлавҳаси ва href=\"https://wikipedia.org\" атрибутига эга <a> ҳаволасини яратинг."}, "hints": {"ru": ["Тег ссылки пишется так: <a href=\"адрес\">Текст</a>.", "Укажи href=\"https://wikipedia.org\" внутри открывающего тега <a>.", "<h2>Полезные сайты</h2>\n<a href=\"https://wikipedia.org\">Открыть Википедию</a>"], "en": ["Write a link as <a href=\"url\">Text</a>.", "Use href=\"https://wikipedia.org\".", "<h2>Useful Sites</h2>\n<a href=\"https://wikipedia.org\">Open Wikipedia</a>"], "uz": ["Ҳавола <a href=\"манзил\">Матн</a> кўринишида ёзилади.", "href=\"https://wikipedia.org\" қўшинг.", "<h2>Фойдали сайтлар</h2>\n<a href=\"https://wikipedia.org\">Википедияни очиш</a>"]}, "starter": {"html": "<!-- Добавь заголовок <h2> и ссылку <a> ниже -->\n", "css": "", "js": ""}, "solution": {"html": "<h2>Полезные сайты</h2>\n<a href=\"https://wikipedia.org\">Открыть Википедию</a>"}, "checks": [["html", "<h2\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</h2>", "Добавь заголовок <h2>...</h2>."], ["html", "<a\\b[^>]*href\\s*=\\s*['\"]https?://[^'\"]+['\"][^>]*>[\\s\\S]*?\\S[\\s\\S]*?</a>", "Добавь ссылку <a href=\"https://...\">Текст</a>."]]}, "<img>": {"name": "<img>", "enName": "HTML Image Element", "lang": "html", "difficulty": "easy", "xp": 60, "def": {"ru": "Одиночный тег <img> вставляет картинку на страницу. Закрывающий тег </img> ему НЕ нужен. У картинки два главных атрибута: src — адрес изображения, и alt — короткое описание картинки (оно показывается, если картинка не загрузилась).", "en": "The self-contained <img> tag embeds an image on the page. It needs no closing tag and uses two key attributes: src (image URL) and alt (description).", "uz": "<img> теги саҳифага расм жойлайди. У ёпилувчи тег талаб қилмайди. Иккита асосий атрибути бор: src (расм манзили) ва alt (тавсиф)."}, "syntax": "<img src=\"https://picsum.photos/320/180\" alt=\"Красивый пейзаж\">", "params": [["src=\"...\"", "Ссылка (путь) к файлу изображения"], ["alt=\"...\"", "Текстовое описание картинки для доступности и на случай ошибки загрузки"]], "remember": {"ru": "Тег <img> — одиночный, писать </img> не нужно. Всегда добавляй понятный атрибут alt.", "en": "<img> is a void tag—never write </img>, and always include a descriptive alt attribute.", "uz": "<img> якка тег — </img> ёзилмайди. Доим alt атрибутини қўшинг."}, "taskDesc": {"ru": "Добавь заголовок <h2> «Моя галерея» и вставь картинку через тег <img> с атрибутом src=\"https://picsum.photos/320/180\" и описанием в alt (например, alt=\"Случайное фото\").", "en": "Add an <h2> heading and an <img> tag with src=\"https://picsum.photos/320/180\" and a non-empty alt attribute.", "uz": "<h2> сарлавҳаси ва src ҳамда alt атрибутларига эга <img> тегини қўшинг."}, "hints": {"ru": ["Тег <img> пишется без закрывающей пары.", "Укажи два атрибута: src=\"https://picsum.photos/320/180\" и alt=\"Описание\".", "<h2>Моя галерея</h2>\n<img src=\"https://picsum.photos/320/180\" alt=\"Случайное фото\">"], "en": ["<img> does not need a closing tag.", "Include both src=\"https://picsum.photos/320/180\" and alt=\"Photo\".", "<h2>My Gallery</h2>\n<img src=\"https://picsum.photos/320/180\" alt=\"Random photo\">"], "uz": ["<img> ёпилувчи тегсиз ёзилади.", "src ва alt атрибутларини қўшинг.", "<h2>Галереям</h2>\n<img src=\"https://picsum.photos/320/180\" alt=\"Тасодифий расм\">"]}, "starter": {"html": "<!-- Добавь <h2> и картинку <img> с src и alt -->\n", "css": "", "js": ""}, "solution": {"html": "<h2>Моя галерея</h2>\n<img src=\"https://picsum.photos/320/180\" alt=\"Случайное фото\">"}, "checks": [["html", "<img\\b[^>]*src\\s*=\\s*['\"][^'\"]+['\"][^>]*>", "Добавь тег <img> с атрибутом src=\"...\"."], ["html", "<img\\b[^>]*alt\\s*=\\s*['\"][^'\"]+['\"][^>]*>", "Добавь непустой атрибут alt=\"...\" у тега <img>."]]}, "<ul>": {"name": "<ul>", "enName": "Unordered (Bulleted) List", "lang": "html", "difficulty": "easy", "xp": 60, "def": {"ru": "Парный тег <ul> (unordered list) создаёт маркированный список с точками. Сам <ul> — это обёртка для всего списка, а каждый отдельный пункт внутри него записывается в теге <li>.", "en": "The <ul> tag creates a bulleted (unordered) list container. Individual items inside <ul> are wrapped in <li> tags.", "uz": "<ul> теги нуқтали рўйхат (контейнер) яратади. Унинг ичидаги ҳар бир банд <li> теги билан ёзилади."}, "syntax": "<ul>\n  <li>Яблоки</li>\n  <li>Бананы</li>\n  <li>Апельсины</li>\n</ul>", "params": [["<ul>...</ul>", "Контейнер всего маркированного списка"], ["<li>...</li>", "Отдельный пункт списка внутри <ul>"]], "remember": {"ru": "Внутри <ul> должны находиться именно теги <li>, а не просто голый текст.", "en": "Place <li> elements directly inside <ul> rather than raw text.", "uz": "<ul> ичида фақат <li> элементлари бўлиши керак."}, "taskDesc": {"ru": "Создай маркированный список <ul> из трёх своих любимых фильмов, игр или хобби (каждый пункт оберни в <li>).", "en": "Create an unordered list <ul> with three <li> items.", "uz": "Учта <li> банддан иборат <ul> рўйхат тузинг."}, "hints": {"ru": ["Открой список тегом <ul> и закрой тегом </ul>.", "Внутри добавь три строки <li>...</li>.", "<ul>\n  <li>Шахматы</li>\n  <li>Программирование</li>\n  <li>Музыка</li>\n</ul>"], "en": ["Wrap your items in <ul>...</ul>.", "Add three <li>...</li> elements inside.", "<ul>\n  <li>Chess</li>\n  <li>Coding</li>\n  <li>Music</li>\n</ul>"], "uz": ["<ul>...</ul> очинг.", "Ичига учта <li>...</li> ёзинг.", "<ul>\n  <li>Шахмат</li>\n  <li>Дастурлаш</li>\n  <li>Мусиқа</li>\n</ul>"]}, "starter": {"html": "<h2>Мои интересы</h2>\n<!-- Создай список <ul> с тремя пунктами <li> -->\n", "css": "", "js": ""}, "solution": {"html": "<h2>Мои интересы</h2>\n<ul>\n  <li>Программирование</li>\n  <li>Шахматы</li>\n  <li>Чтение</li>\n</ul>"}, "checks": [["html", "<ul\\b[^>]*>[\\s\\S]*?</ul>", "Добавь контейнер списка <ul>...</ul>."], ["html", "(<li\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</li>[\\s\\S]*?){3}", "Добавь минимум три пункта <li>...</li> внутри списка."]]}, "<li>": {"name": "<li>", "enName": "List Item Element", "lang": "html", "difficulty": "easy", "xp": 60, "def": {"ru": "Парный тег <li> (list item) обозначает один пункт списка. Он работает внутри <ul> (маркированный список) или <ol> (нумерованный список 1, 2, 3). Внутри <li> можно писать не только текст, но и ссылки <a> или <strong>.", "en": "The <li> tag represents a single item inside a <ul> (bulleted) or <ol> (numbered) list. It can contain plain text, <strong>, or <a> links.", "uz": "<li> теги рўйхатнинг битта бандини билдиради. У <ul> ёки <ol> ичида ишлатилади."}, "syntax": "<ol>\n  <li>Изучить <strong>HTML</strong></li>\n  <li>Перейти к CSS</li>\n  <li>Освоить JavaScript</li>\n</ol>", "params": [["<li>...</li>", "Один пункт списка"], ["<ol>...</ol>", "Нумерованный список (1, 2, 3), внутри которого тоже живут <li>"]], "remember": {"ru": "Тег <li> всегда должен лежать внутри <ul> или <ol> — сам по себе его не используют.", "en": "Always nest <li> inside <ul> or <ol>.", "uz": "<li> ҳар доим <ul> ёки <ol> ичида ёзилади."}, "taskDesc": {"ru": "Сделай нумерованный список <ol> из трёх шагов твоего дня: в каждый пункт <li> добавь текст, а в одном из пунктов выдели главное слово тегом <strong>.", "en": "Create a numbered <ol> list with three <li> items and highlight one word with <strong>.", "uz": "Учта <li> бандли <ol> рақамланган рўйхат тузинг ва битта сўзни <strong> билан ажратинг."}, "hints": {"ru": ["Для нумерованного списка используй <ol>...</ol>.", "Внутри напиши три тега <li>...</li> и в одном добавь <strong>...</strong>.", "<ol>\n  <li>Проснуться вовремя</li>\n  <li>Решить <strong>задачу по HTML</strong></li>\n  <li>Погулять вечером</li>\n</ol>"], "en": ["Use <ol>...</ol> for a numbered list.", "Add three <li> items and one <strong> tag.", "<ol>\n  <li>Wake up</li>\n  <li>Practice <strong>HTML</strong></li>\n  <li>Rest</li>\n</ol>"], "uz": ["Рақамли рўйхат учун <ol>...</ol> ёзинг.", "Учта <li> ва битта <strong> қўшинг.", "<ol>\n  <li>Уйғониш</li>\n  <li><strong>HTML</strong> машқ қилиш</li>\n  <li>Дам олиш</li>\n</ol>"]}, "starter": {"html": "<h2>План на день</h2>\n<!-- Создай нумерованный список <ol> с тремя <li> -->\n", "css": "", "js": ""}, "solution": {"html": "<h2>План на день</h2>\n<ol>\n  <li>Повторить теги HTML</li>\n  <li>Выполнить <strong>практику</strong></li>\n  <li>Отдохнуть</li>\n</ol>"}, "checks": [["html", "<ol\\b[^>]*>[\\s\\S]*?</ol>", "Создай нумерованный список <ol>...</ol>."], ["html", "(<li\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</li>[\\s\\S]*?){3}", "Добавь три пункта <li>...</li>."], ["html", "<strong\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</strong>", "Выдели важное слово тегом <strong>...</strong>."]]}, "<div>": {"name": "<div>", "enName": "HTML Division (Block Container)", "lang": "html", "difficulty": "easy", "xp": 60, "def": {"ru": "Парный тег <div> (division — блок/раздел) — это универсальная коробка-контейнер, которая объединяет несколько тегов в одну смысловую группу: например, карточку товара или блок профиля. Сам по себе <div> ничего не рисует, но помогает аккуратно сгруппировать элементы на странице.", "en": "The <div> tag is a generic block container used to group related elements together—like a profile block or product card.", "uz": "<div> теги бир нечта элементларни битта блокка бирлаштирадиган универсал контейнер."}, "syntax": "<div>\n  <h2>Карточка ученика</h2>\n  <p>Этап: Основы HTML</p>\n</div>", "params": [["<div>...</div>", "Блочный контейнер, объединяющий вложенные теги в одну группу"]], "remember": {"ru": "Каждый <div> начинается с новой строки. Следи, чтобы у каждого <div> была закрывающая пара </div>.", "en": "Every <div> starts on a new line. Always match every opening <div> with </div>.", "uz": "Ҳар бир <div> учун </div> ёпилишини текширинг."}, "taskDesc": {"ru": "Создай контейнер <div>, а внутри него собери мини-карточку: заголовок <h2> с названием твоего любимого предмета, абзац <p> с коротким описанием и ссылку <a>.", "en": "Create a <div> container holding an <h2> heading, a <p> description, and an <a> link.", "uz": "<div> контейнери ичида <h2> сарлавҳа, <p> тавсиф ва <a> ҳавола жойланг."}, "hints": {"ru": ["Открой <div> и закрой </div>.", "Внутри напиши <h2>, <p> и <a href=\"https://...\">.", "<div>\n  <h2>Информатика</h2>\n  <p>Изучаю создание сайтов.</p>\n  <a href=\"https://developer.mozilla.org\">Справочник</a>\n</div>"], "en": ["Wrap everything inside <div>...</div>.", "Place <h2>, <p>, and <a href=\"https://...\"> inside.", "<div>\n  <h2>Web Dev</h2>\n  <p>Learning HTML step by step.</p>\n  <a href=\"https://developer.mozilla.org\">Docs</a>\n</div>"], "uz": ["Ҳаммасини <div>...</div> ичига олинг.", "Ичига <h2>, <p> ва <a> ёзинг.", "<div>\n  <h2>Информатика</h2>\n  <p>Сайт яратишни ўрганяпман.</p>\n  <a href=\"https://developer.mozilla.org\">Қўлланма</a>\n</div>"]}, "starter": {"html": "<!-- Собери мини-карточку внутри <div> -->\n", "css": "", "js": ""}, "solution": {"html": "<div>\n  <h2>Веб-разработка</h2>\n  <p>Учусь создавать страницы на чистом HTML.</p>\n  <a href=\"https://developer.mozilla.org\">Открыть справочник</a>\n</div>"}, "checks": [["html", "<div\\b[^>]*>[\\s\\S]*?</div>", "Создай контейнер <div>...</div>."], ["html", "<div\\b[^>]*>[\\s\\S]*?<h2\\b[^>]*>[\\s\\S]*?</h2>[\\s\\S]*?</div>", "Помести заголовок <h2> внутрь <div>."], ["html", "<div\\b[^>]*>[\\s\\S]*?<p\\b[^>]*>[\\s\\S]*?</p>[\\s\\S]*?</div>", "Помести абзац <p> внутрь <div>."], ["html", "<div\\b[^>]*>[\\s\\S]*?<a\\b[^>]*href\\s*=[\\s\\S]*?</a>[\\s\\S]*?</div>", "Помести ссылку <a href=\"...\"> внутрь <div>."]]}, "<button>": {"name": "<button>", "enName": "HTML Button Element", "lang": "html", "difficulty": "easy", "xp": 60, "def": {"ru": "Парный тег <button> создаёт настоящую кнопку на странице, на которую можно нажать. Текст кнопки пишется прямо между <button> и </button>. Позже, на этапе CSS, ты научишься красиво её раскрашивать, а на этапе JavaScript — оживлять её нажатие!", "en": "The <button> tag creates a clickable button with text inside <button>...</button>. Later in CSS and JS you will style and program its actions.", "uz": "<button> теги босиладиган тугма яратади. Тугма матни <button> ва </button> орасига ёзилади."}, "syntax": "<div>\n  <h2>Готов продолжить?</h2>\n  <button>Начать урок</button>\n</div>", "params": [["<button>...</button>", "Кнопка с видимым текстом внутри"], ["type=\"button\"", "Необязательный атрибут обычной кнопки"]], "remember": {"ru": "Для переходов на другие страницы используй <a>, а для действий на странице — <button>.", "en": "Use <a> for navigating to URLs and <button> for actions.", "uz": "Бошқа саҳифага ўтиш учун <a>, амал бажариш учун <button> ишлатинг."}, "taskDesc": {"ru": "Финальное задание Этапа 1 (HTML)! Создай блок <div> с заголовком <h1> «Я освоил HTML!», коротким абзацем <p> и кнопкой <button> «Перейти к CSS».", "en": "Stage 1 HTML Finale! Build a <div> containing an <h1>, a <p>, and a <button>.", "uz": "1-босқич якуни! <div> ичида <h1>, <p> ва <button> тугмасини яратинг."}, "hints": {"ru": ["Создай <div>...</div> и помести внутрь <h1>, <p> и <button>.", "Текст кнопки пишется между <button> и </button>.", "<div>\n  <h1>Я освоил HTML!</h1>\n  <p>Теперь я готов изучать стили CSS.</p>\n  <button>Перейти к CSS</button>\n</div>"], "en": ["Create a <div> containing <h1>, <p>, and <button>.", "Put the label between <button> and </button>.", "<div>\n  <h1>I mastered HTML!</h1>\n  <p>Ready for CSS styling.</p>\n  <button>Go to CSS</button>\n</div>"], "uz": ["<div> ичига <h1>, <p> ва <button> ёзинг.", "Тугма матнини <button>...</button> ичига қўшинг.", "<div>\n  <h1>HTML ни ўзлаштирдим!</h1>\n  <p>Энди CSS га тайёрман.</p>\n  <button>CSS га ўтиш</button>\n</div>"]}, "starter": {"html": "<!-- Собери финальную карточку HTML: <div>, <h1>, <p> и <button> -->\n", "css": "", "js": ""}, "solution": {"html": "<div>\n  <h1>Я освоил HTML!</h1>\n  <p>Теперь я умею создавать структуру страницы и готов к CSS.</p>\n  <button>Перейти к CSS</button>\n</div>"}, "checks": [["html", "<div\\b[^>]*>[\\s\\S]*?</div>", "Оберни карточку в <div>...</div>."], ["html", "<h1\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</h1>", "Добавь заголовок <h1>...</h1>."], ["html", "<p\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</p>", "Добавь абзац <p>...</p>."], ["html", "<button\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</button>", "Добавь кнопку <button>...</button>."]]}, "color": {"name": "color", "enName": "CSS Text Color Property", "lang": "css", "difficulty": "easy", "xp": 60, "def": {"ru": "Добро пожаловать в CSS! CSS отвечает за внешний вид HTML-страницы. Свойство color задаёт цвет текста у выбранного тега. Сначала ты пишешь имя HTML-тега (например, h1 или p), затем фигурные скобки { }, а внутри — color: цвет;.", "en": "Welcome to CSS! CSS controls how HTML looks. The color property sets the text color of a selected HTML tag inside curly braces { }.", "uz": "CSS га хуш келибсиз! color хусусияти танланган HTML тегидаги матн рангини ўзгартиради."}, "syntax": "h1 {\n  color: #c084fc;\n}\np {\n  color: #7dd3fc;\n}", "params": [["h1 { ... }", "Селектор тега — выбирает все заголовки <h1> на странице"], ["color: ...", "Свойство цвета текста (например: orange, #7dd3fc, gold)"]], "remember": {"ru": "После каждого CSS-свойства ставь точку с запятой (;). На этом шаге классы ещё не нужны — просто обращайся к тегам h1 и p по имени!", "en": "End every CSS declaration with a semicolon (;). Use plain tag selectors like h1 and p.", "uz": "Ҳар бир CSS қатори охирига нуқтали вергул (;) қўйинг."}, "taskDesc": {"ru": "Во вкладке CSS покрась заголовок h1 в цвет gold (или #fbbf24), а абзац p — в цвет #7dd3fc.", "en": "In the CSS tab, set the color of h1 and p tags.", "uz": "CSS бўлимида h1 ва p тегларига color беринг."}, "hints": {"ru": ["Напиши правило для h1 { color: gold; }.", "Ниже добавь правило для p { color: #7dd3fc; }.", "h1 {\n  color: gold;\n}\np {\n  color: #7dd3fc;\n}"], "en": ["Add h1 { color: gold; }.", "Add p { color: #7dd3fc; }.", "h1 { color: gold; }\np { color: #7dd3fc; }"], "uz": ["h1 { color: gold; } ёзинг.", "p { color: #7dd3fc; } қўшинг.", "h1 { color: gold; }\np { color: #7dd3fc; }"]}, "starter": {"html": "<h1>Привет, CSS!</h1>\n<p>Теперь я умею управлять цветом текста.</p>", "css": "body {\n  font-family: 'Segoe UI', sans-serif;\n  padding: 24px;\n  background: #141122;\n  color: #f5f0ff;\n}\n/* Задай color для h1 и p ниже */\n", "js": ""}, "solution": {"css": "body {\n  font-family: 'Segoe UI', sans-serif;\n  padding: 24px;\n  background: #141122;\n  color: #f5f0ff;\n}\nh1 {\n  color: gold;\n}\np {\n  color: #7dd3fc;\n}"}, "checks": [["css", "h1\\s*\\{[^}]*color\\s*:", "Задай свойство color для h1."], ["css", "p\\s*\\{[^}]*color\\s*:", "Задай свойство color для p."]]}, "class / id": {"name": "class / id", "enName": "HTML class & id Attributes for CSS", "lang": "css", "difficulty": "easy", "xp": 60, "def": {"ru": "Атрибут class позволяет дать HTML-элементу имя-метку, чтобы оформить именно его в CSS, не затрагивая остальные такие же теги. В HTML пишут <p class=\"accent\">, а в CSS к классу обращаются через точку: .accent { ... }. Один класс можно использовать на многих элементах.", "en": "The class attribute labels HTML elements so you can style specific ones in CSS using a dot selector (.accent { ... }).", "uz": "class атрибути HTML элементга ном беради, CSS да эса унга нуқта (.accent) орқали мурожаат қилинади."}, "syntax": "<!-- HTML -->\n<p class=\"accent\">Выделенный абзац</p>\n\n/* CSS */\n.accent {\n  color: #fbbf24;\n}", "params": [["class=\"имя\"", "Пишется внутри открывающего HTML-тега"], [".имя { ... }", "Точка перед именем в CSS выбирает все элементы с этим классом"]], "remember": {"ru": "В HTML точка НЕ ставится (class=\"card\"), а в CSS точка обязательна (.card { ... }).", "en": "Never put a dot in HTML (class=\"card\"), always put a dot in CSS (.card).", "uz": "HTML да нуқта қўйилмайди, CSS да эса .card деб нуқта билан ёзилади."}, "taskDesc": {"ru": "Во вкладке CSS оформи уже добавленный класс .highlight: задай ему цвет текста color: #fbbf24 и внутренний отступ padding: 12px.", "en": "In CSS, style the .highlight class with a text color and padding.", "uz": "CSS да .highlight классига color ва padding беринг."}, "hints": {"ru": ["Обратись к классу через точку: .highlight { ... }.", "Внутри добавь color: #fbbf24; и padding: 12px;.", ".highlight {\n  color: #fbbf24;\n  padding: 12px;\n}"], "en": ["Target the class with .highlight { ... }.", "Add color and padding inside.", ".highlight {\n  color: #fbbf24;\n  padding: 12px;\n}"], "uz": [".highlight { ... } ёзинг.", "Ичига color ва padding қўшинг.", ".highlight {\n  color: #fbbf24;\n  padding: 12px;\n}"]}, "starter": {"html": "<h2>Знакомство с классами</h2>\n<p>Это обычный абзац.</p>\n<p class=\"highlight\">А этот абзац отмечен классом highlight!</p>", "css": "body { font-family: 'Segoe UI', sans-serif; padding: 24px; background: #141122; color: #f5f0ff; }\n/* Оформи .highlight ниже */\n", "js": ""}, "solution": {"css": "body { font-family: 'Segoe UI', sans-serif; padding: 24px; background: #141122; color: #f5f0ff; }\n.highlight {\n  color: #fbbf24;\n  padding: 12px;\n}"}, "checks": [["css", "\\.highlight\\s*\\{[^}]*color\\s*:", "Задай color для класса .highlight."], ["css", "\\.highlight\\s*\\{[^}]*padding\\s*:", "Задай padding для класса .highlight."]]}, "display: flex": {"name": "display: flex", "enName": "CSS Flexbox Layout Container", "lang": "css", "difficulty": "easy", "xp": 60, "def": {"ru": "Свойство display: flex превращает элемент в гибкий флекс-контейнер, а всех его прямых потомков — во флекс-элементы. По умолчанию элементы выстраиваются в одну горизонтальную строку и автоматически распределяют пространство. В связке с justify-content, align-items и gap Flexbox позволяет за пару строк идеально выровнять меню, карточки или отцентрировать любой блок по центру экрана.", "en": "Setting display: flex turns an element into a flex container and its direct children into flex items laid out along a flexible axis. Combined with justify-content, align-items, and gap, Flexbox effortlessly aligns navbars, cards, and centered layouts.", "uz": "display: flex хусусияти элементни мослашувчан флекс-контейнерга айлантиради. justify-content, align-items ва gap билан биргаликда карточкалар ва менюларни текислаш жуда осон бўлади."}, "syntax": ".row {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n}", "params": [["flex-direction", "Направление оси: row (строка) или column (столбец)"], ["justify-content", "Выравнивание вдоль главной оси: flex-start | center | space-between"], ["align-items", "Выравнивание по поперечной оси: stretch | center | flex-start"], ["gap", "Чистый отступ между элементами (например, 12px или 16px)"]], "remember": {"ru": "display: flex всегда пишется РОДИТЕЛЮ, а не дочерним карточкам. Чтобы карточки переносились на новую строку на телефоне, добавь flex-wrap: wrap.", "en": "Always apply display: flex to the parent container, not to child items. Add flex-wrap: wrap for multi-line wrapping.", "uz": "display: flex ҳар доим ОНА контейнергa ёзилади. Янги қаторга ўтиш учун flex-wrap: wrap қўшинг."}, "taskDesc": {"ru": "Во вкладке CSS преврати контейнер .deck во флекс-контейнер: добавь display: flex, выровняй карточки по центру (justify-content: center и align-items: center) и задай расстояние gap: 16px.", "en": "In CSS, make .deck a flex container centered on both axes with a 16px gap.", "uz": "CSS да .deck контейнерини флекс қилинг, марказга текисланг ва gap: 16px қўшинг."}, "hints": {"ru": ["Добавь в .deck свойство display: flex;.", "Для центрирования напиши justify-content: center; и align-items: center;.", ".deck { min-height: 220px; display: flex; justify-content: center; align-items: center; gap: 16px; }"], "en": ["Add display: flex; inside .deck.", "Use justify-content: center; and align-items: center;.", "Add gap: 16px; to space the boxes."], "uz": [".deck ичига display: flex; ёзинг.", "justify-content: center; ва align-items: center; қўшинг.", "gap: 16px; орқали оралиқ беринг."]}, "starter": {"html": "<div class=\"deck\">\n  <div class=\"card\">HTML</div>\n  <div class=\"card\">CSS</div>\n  <div class=\"card\">JS</div>\n</div>", "css": "body { margin: 0; background: #141122; font-family: 'Segoe UI', sans-serif; }\n.deck {\n  min-height: 240px;\n  /* Напиши здесь display: flex, центрирование и gap */\n}\n.card {\n  width: 78px; height: 78px; border-radius: 16px;\n  background: linear-gradient(135deg, #a855f7, #6366f1);\n  color: #fff; font-weight: 800; display: grid; place-items: center;\n}", "js": ""}, "solution": {"css": "body { margin: 0; background: #141122; font-family: 'Segoe UI', sans-serif; }\n.deck {\n  min-height: 240px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n}\n.card {\n  width: 78px; height: 78px; border-radius: 16px;\n  background: linear-gradient(135deg, #a855f7, #6366f1);\n  color: #fff; font-weight: 800; display: grid; place-items: center;\n}"}, "checks": [["css", "display\\s*:\\s*flex", "Добавь display: flex в правило .deck."], ["css", "justify-content\\s*:\\s*center", "Добавь justify-content: center."], ["css", "gap\\s*:", "Задай промежуток между карточками через gap."]]}, "addEventListener()": {"name": "addEventListener()", "enName": "EventTarget.addEventListener()", "lang": "js", "difficulty": "easy", "xp": 60, "def": {"ru": "Метод addEventListener() подписывает элемент страницы на конкретное событие — клик, ввод текста, нажатие клавиши или отправку формы. Когда событие происходит, браузер запускает переданную функцию-обработчик. В отличие от onclick, на один элемент можно повесить сколько угодно независимых обработчиков, не перезатирая предыдущие.", "en": "addEventListener() attaches an event handler to an element for events like click, input, keydown, or submit without overwriting other listeners.", "uz": "addEventListener() методи элементни click, input ёки keydown каби ҳодисаларга обуна қилади ва бир элементга бир нечта обработчик қўшиш имконини беради."}, "syntax": "const btn = document.querySelector('#btn');\nbtn.addEventListener('click', () => {\n  console.log('Кнопка нажата!');\n});", "params": [["type (строка)", "Имя события БЕЗ приставки on: 'click', 'input', 'keydown', 'submit'"], ["listener (функция)", "Функция-обработчик, которая выполнится при событии"], ["options (объект)", "Необязательные опции, например { once: true } — сработать один раз"]], "remember": {"ru": "Имя события пишется без «on» ('click', а не 'onclick'). Передавай саму функцию, а не её вызов со скобками.", "en": "Omit 'on' from event names ('click', not 'onclick') and pass a function reference rather than invoking it immediately.", "uz": "Ҳодиса номини «on» сиз ёзинг ('click') ва функцияни қавсларсиз узатинг."}, "taskDesc": {"ru": "Во вкладке JS повесь обработчик 'click' на кнопку #tapBtn через addEventListener(), который меняет текст элемента #msg на «Готово!» и выводит в консоль 'Клик засчитан'.", "en": "In JS, attach a 'click' listener to #tapBtn that updates #msg textContent and logs a message.", "uz": "JS да #tapBtn тугмасига addEventListener('click', ...) қўшинг ва #msg матнини янгиланг."}, "hints": {"ru": ["Используй btn.addEventListener('click', () => { ... });", "Внутри измени msg.textContent = 'Готово!' и вызови console.log('Клик засчитан').", "btn.addEventListener('click', () => {\n  msg.textContent = 'Готово!';\n  console.log('Клик засчитан');\n});"], "en": ["Call btn.addEventListener('click', () => { ... });", "Set msg.textContent = 'Done!' and call console.log().", "btn.addEventListener('click', () => { msg.textContent = 'Done!'; console.log('Clicked'); });"], "uz": ["btn.addEventListener('click', () => { ... }); ёзинг.", "msg.textContent = 'Тайёр!'; ва console.log() чақиринг.", "btn.addEventListener('click', () => { msg.textContent = 'Тайёр!'; console.log('OK'); });"]}, "starter": {"html": "<div class=\"box\">\n  <button id=\"tapBtn\">Нажми меня</button>\n  <p id=\"msg\">Ожидание клика...</p>\n</div>", "css": "body { font-family: 'Segoe UI', sans-serif; padding: 26px; background: #141122; color: #f5f0ff; }\nbutton { padding: 11px 20px; border: 0; border-radius: 12px; background: linear-gradient(120deg,#a855f7,#6366f1); color: #fff; font-weight: 700; cursor: pointer; }\np { margin-top: 14px; color: #c4b5fd; font-weight: 600; }", "js": "const btn = document.querySelector('#tapBtn');\nconst msg = document.querySelector('#msg');\n\n// Добавь addEventListener ниже\n"}, "solution": {"js": "const btn = document.querySelector('#tapBtn');\nconst msg = document.querySelector('#msg');\n\nbtn.addEventListener('click', () => {\n  msg.textContent = 'Готово!';\n  console.log('Клик засчитан');\n});"}, "checks": [["js", "addEventListener\\s*\\(\\s*['\"]click['\"]", "Вызови addEventListener('click', ...) на кнопке."], ["js", "textContent|innerText", "Измени текст элемента msg через textContent."]]}, "fetch() GET / POST": {"name": "fetch() GET / POST", "enName": "Fetch API — HTTP Requests", "lang": "js", "difficulty": "hard", "xp": 150, "def": {"ru": "Функция fetch() — современный стандарт браузера для отправки HTTP-запросов к серверу и получения данных без перезагрузки страницы. Она возвращает Promise, который разрешается в объект Response. Поскольку тело ответа приходит потоком, данные разбираются вторым шагом через await response.json(). Для POST-запросов передают объект настроек с method, headers и body: JSON.stringify(...).", "en": "fetch() sends asynchronous HTTP requests and returns a Promise resolving to a Response object. Parse JSON with await response.json() and always check response.ok.", "uz": "fetch() серверга HTTP-сўров юборади ва Promise қайтаради. Жавобни await response.json() орқали ўқийсиз ва response.ok ни текширасиз."}, "syntax": "const res = await fetch('/api/users');\nif (!res.ok) throw new Error('HTTP ' + res.status);\nconst data = await res.json();", "params": [["url", "Адрес API-эндпоинта или ресурса"], ["options.method", "HTTP-метод: 'GET' (по умолчанию), 'POST', 'PUT', 'DELETE'"], ["options.headers", "Заголовки запроса, например { 'Content-Type': 'application/json' }"], ["options.body", "Тело POST/PUT запроса в виде строки JSON.stringify(payload)"]], "remember": {"ru": "fetch() не выбрасывает ошибку при статусах 404 или 500 — он падает в catch только при обрыве сети. Всегда проверяй if (!res.ok) вручную!", "en": "fetch() only rejects on network failure, not HTTP 404/500. Always check if (!res.ok).", "uz": "fetch() 404 ёки 500 хатоларида catch га тушмайди — доимо if (!res.ok) ни текширинг."}, "taskDesc": {"ru": "Напиши во вкладке JS асинхронную функцию loadData(url), которая делает запрос через await fetch(url), проверяет res.ok, разбирает JSON через await res.json() и возвращает данные.", "en": "Write an async function loadData(url) that fetches url, checks res.ok, parses await res.json(), and returns it.", "uz": "JS да async function loadData(url) ёзинг: await fetch(url), res.ok текшируви ва await res.json()."}, "hints": {"ru": ["Объяви async function loadData(url) { ... }.", "Внутри: const res = await fetch(url); if (!res.ok) throw new Error(res.status);", "return await res.json();"], "en": ["Declare async function loadData(url) { ... }.", "Use const res = await fetch(url); and check if (!res.ok).", "Return await res.json();"], "uz": ["async function loadData(url) { ... } эълон қилинг.", "const res = await fetch(url); ва if (!res.ok) ёзинг.", "return await res.json();"]}, "starter": {"html": "<p id=\"out\">Напиши async-функцию loadData(url) во вкладке JS</p>", "css": "body { font-family: 'Segoe UI', sans-serif; padding: 24px; background: #141122; color: #c4b5fd; }", "js": "// Напиши async function loadData(url)\n"}, "solution": {"js": "async function loadData(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('HTTP ' + res.status);\n  return await res.json();\n}\nconsole.log('loadData готова к работе');"}, "checks": [["js", "async\\s+function\\s+loadData", "Объяви async function loadData(url)."], ["js", "await\\s+fetch\\s*\\(", "Выполни запрос через await fetch(url)."], ["js", "res\\.json\\s*\\(|response\\.json\\s*\\(", "Преобразуй ответ через .json()."]]}};

  const ALL_ITEMS = [];
  const ITEM_MAP = {};
  Object.entries(WEB_DATABASE).forEach(([cat, list]) => {
    list.forEach(([name, lang, diff, short]) => {
      const obj = { name, lang, diff, short, category: cat };
      ALL_ITEMS.push(obj);
      ITEM_MAP[name.toLowerCase()] = obj;
    });
  });

  const XP_BY_DIFF = { easy: 60, medium: 100, hard: 150 };
  const LANGS = ['html', 'css', 'js'];
  const LANG_META = {
    html: { file: 'index.html', short: 'HTML', accent: '#fb923c' },
    css: { file: 'style.css', short: 'CSS', accent: '#38bdf8' },
    js: { file: 'script.js', short: 'JS', accent: '#fbbf24' }
  };
  const PAIR_MAP = { '(': ')', '{': '}', '[': ']', '"': '"', "'": "'" };
  const CLOSERS = [')', '}', ']', '"', "'"];

  const PROGRESS_STORAGE_KEY = 'vs_school_progress_v1';

  const LEARNING_STAGES = [
    {
      id: 'html',
      num: 1,
      lang: 'html',
      title: { ru: 'Этап 1 · HTML', en: 'Stage 1 · HTML', uz: '1-босқич · HTML' },
      subtitle: { ru: 'Базовые теги без CSS и JS', en: 'Core HTML tags only', uz: 'CSS ва JS сиз HTML асослари' },
      accent: '#fb923c',
      topics: ['<h1>–<h6>', '<p>', '<strong>', '<a>', '<img>', '<ul>', '<li>', '<div>', '<button>']
    },
    {
      id: 'css',
      num: 2,
      lang: 'css',
      title: { ru: 'Этап 2 · CSS', en: 'Stage 2 · CSS', uz: '2-босқич · CSS' },
      subtitle: { ru: 'Цвета, отступы, классы и Flexbox', en: 'Colors, spacing, classes & Flexbox', uz: 'Ранглар, масофалар, класслар ва Flexbox' },
      accent: '#38bdf8',
      topics: ['color', 'background-color', 'font-size', 'padding', 'margin', 'border', 'class / id', 'display: flex']
    },
    {
      id: 'js',
      num: 3,
      lang: 'js',
      title: { ru: 'Этап 3 · JavaScript', en: 'Stage 3 · JavaScript', uz: '3-босқич · JavaScript' },
      subtitle: { ru: 'Переменные, логика, DOM и события', en: 'Variables, logic, DOM & events', uz: 'Ўзгарувчилар, мантиқ, DOM ва ҳодисалар' },
      accent: '#fbbf24',
      topics: ['const', 'let', 'if / else', 'function', 'document.querySelector()', 'element.textContent', 'addEventListener()']
    }
  ];

  const CORE_TOPIC_ORDER = LEARNING_STAGES.flatMap(s => s.topics);
  const HTML_REQUIRES_CSS = new Set(['class / id']);
  const HTML_REQUIRES_JS = new Set(['data-*', '<template>', '<canvas>']);

  function getRequiredStageForItem(item) {
    if (!item) return 'html';
    if (item.lang === 'js' || HTML_REQUIRES_JS.has(item.name)) return 'js';
    if (item.lang === 'css' || HTML_REQUIRES_CSS.has(item.name)) return 'css';
    return 'html';
  }

  function computeStageState(completedList) {
    const doneSet = new Set(Array.isArray(completedList) ? completedList : []);
    const stages = LEARNING_STAGES.map(st => {
      const doneCount = st.topics.filter(t => doneSet.has(t)).length;
      const total = st.topics.length;
      return { ...st, doneCount, total, completed: doneCount >= total };
    });
    const htmlDone = stages[0].completed;
    const cssDone = htmlDone && stages[1].completed;
    const jsDone = cssDone && stages[2].completed;

    const unlockedLangs = ['html'];
    if (htmlDone) unlockedLangs.push('css');
    if (cssDone) unlockedLangs.push('js');

    const currentStage = !htmlDone ? 'html' : (!cssDone ? 'css' : 'js');
    const activeStageObj = stages.find(s => s.id === currentStage) || stages[0];
    const nextCoreName = CORE_TOPIC_ORDER.find(t => !doneSet.has(t)) || CORE_TOPIC_ORDER[CORE_TOPIC_ORDER.length - 1];
    const nextCoreItem = ITEM_MAP[nextCoreName.toLowerCase()] || ALL_ITEMS[0];

    function isStageUnlocked(stageId) {
      if (stageId === 'html') return true;
      if (stageId === 'css') return htmlDone;
      if (stageId === 'js') return cssDone;
      return false;
    }

    function getItemLockReason(item, uiFn) {
      if (!item) return null;
      const t = uiFn || ((ru) => ru);
      const reqStage = getRequiredStageForItem(item);
      if (reqStage === 'css' && !htmlDone) {
        return t(
          `Сначала освой Этап 1 (HTML: ${stages[0].doneCount}/${stages[0].total}), чтобы открыть CSS и классы.`,
          `Finish Stage 1 (HTML: ${stages[0].doneCount}/${stages[0].total}) first to unlock CSS & classes.`,
          `CSS ва классларни очиш учун аввал 1-босқични (HTML: ${stages[0].doneCount}/${stages[0].total}) тугатинг.`
        );
      }
      if (reqStage === 'js' && !cssDone) {
        return t(
          `Сначала освой Этап 1 (HTML) и Этап 2 (CSS: ${stages[1].doneCount}/${stages[1].total}), чтобы открыть JavaScript.`,
          `Complete Stage 1 (HTML) and Stage 2 (CSS: ${stages[1].doneCount}/${stages[1].total}) to unlock JavaScript.`,
          `JavaScript ни очиш учун аввал HTML ва CSS (${stages[1].doneCount}/${stages[1].total}) босқичларини тугатинг.`
        );
      }

      const stObj = stages.find(s => s.id === reqStage);
      if (stObj) {
        const coreIdx = stObj.topics.indexOf(item.name);
        if (coreIdx > 0) {
          const prevTopic = stObj.topics[coreIdx - 1];
          if (!doneSet.has(prevTopic)) {
            return t(
              `Сначала освой предыдущую тему этапа: «${prevTopic}».`,
              `Master the previous topic first: "${prevTopic}".`,
              `Аввал олдинги мавзуни ўзлаштиринг: «${prevTopic}».`
            );
          }
        } else if (coreIdx === -1 && !stObj.completed) {
          const nextInStage = stObj.topics.find(name => !doneSet.has(name));
          return t(
            `Сначала пройди базовый путь этапа (${stObj.doneCount}/${stObj.total}). Следующий шаг: «${nextInStage}».`,
            `Finish the stage core path first (${stObj.doneCount}/${stObj.total}). Next: "${nextInStage}".`,
            `Аввал босқич асосини тугатинг (${stObj.doneCount}/${stObj.total}). Кейинги қадам: «${nextInStage}».`
          );
        }
      }
      return null;
    }

    function isItemUnlocked(item) {
      return !getItemLockReason(item);
    }

    return {
      stages,
      currentStage,
      activeStageObj,
      unlockedLangs,
      htmlDone,
      cssDone,
      jsDone,
      nextCoreItem,
      doneSet,
      isStageUnlocked,
      isItemUnlocked,
      getItemLockReason
    };
  }

  function stripUnfamiliarHtml(htmlStr, allowCss, allowJs) {
    let s = String(htmlStr || '');
    if (!allowJs) {
      s = s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
      s = s.replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');
    }
    if (!allowCss) {
      s = s.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
      s = s.replace(/\s+(?:class|style)\s*=\s*("[^"]*"|'[^']*')/gi, '');
    }
    return s;
  }

  function sanitizeLessonForStage(rawLesson, stageState) {
    if (!rawLesson) return rawLesson;
    const allowCss = stageState.unlockedLangs.includes('css');
    const allowJs = stageState.unlockedLangs.includes('js');
    const allowClasses = allowCss && (stageState.doneSet.has('class / id') || rawLesson.name === 'class / id' || stageState.cssDone);

    const starter = rawLesson.starter || { html: '', css: '', js: '' };
    const cleanStarter = {
      html: stripUnfamiliarHtml(starter.html, allowClasses, allowJs),
      css: allowCss ? String(starter.css || '') : '',
      js: allowJs ? String(starter.js || '') : ''
    };

    const sol = rawLesson.solution ? { ...rawLesson.solution } : undefined;
    if (sol) {
      if (typeof sol.html === 'string') sol.html = stripUnfamiliarHtml(sol.html, allowClasses, allowJs);
      if (!allowCss) delete sol.css;
      if (!allowJs) delete sol.js;
    }

    let safeLang = LANGS.includes(rawLesson.lang) ? rawLesson.lang : 'html';
    if (!stageState.unlockedLangs.includes(safeLang)) safeLang = stageState.currentStage;

    const cleanSyntax = safeLang === 'html' && !allowCss
      ? stripUnfamiliarHtml(rawLesson.syntax || '', false, false)
      : String(rawLesson.syntax || '');

    return {
      ...rawLesson,
      lang: safeLang,
      syntax: cleanSyntax,
      starter: cleanStarter,
      solution: sol
    };
  }

  function loadLocalProgress() {
    try {
      const raw = window.localStorage?.getItem(PROGRESS_STORAGE_KEY);
      if (!raw) return { xp: 0, completed: [], streak: 0 };
      const parsed = JSON.parse(raw);
      return {
        xp: Math.max(0, Number(parsed.xp) || 0),
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        streak: Math.max(0, Number(parsed.streak) || 0)
      };
    } catch (e) {
      return { xp: 0, completed: [], streak: 0 };
    }
  }

  function saveLocalProgress(next) {
    try {
      window.localStorage?.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({
        xp: next.xp || 0,
        completed: Array.isArray(next.completed) ? next.completed : [],
        streak: next.streak || 0
      }));
    } catch (e) {}
  }


  const DEFAULT_CODE = {
    html: "<main class=\"page\">\n  <span class=\"tag\"><i></i> МОЯ ПЕРВАЯ ИДЕЯ В ИНТЕРНЕТЕ</span>\n  <h1>Большие идеи.<br><em>Первая строка кода.</em></h1>\n  <p class=\"intro\">Здесь начинается мой путь в веб-разработке.\nМеняй текст, добавляй цвета и создавай своё.</p>\n  <button onclick=\"createMagic()\">Добавить немного магии <span>↗</span></button>\n  <p id=\"message\" aria-live=\"polite\">Нажми на кнопку — и посмотри, что произойдёт.</p>\n  <section class=\"cards\">\n    <article><b>01 / HTML</b><h2>Придай форму</h2><p>Заголовки, тексты и смысл.</p></article>\n    <article><b>02 / CSS</b><h2>Добавь характер</h2><p>Цвет, движение и настроение.</p></article>\n    <article><b>03 / JS</b><h2>Оживи идею</h2><p>Действия, события и открытия.</p></article>\n  </section>\n  <footer>СОЗДАНО МНОЙ · VS SCHOOL</footer>\n</main>",
    css: "* { box-sizing: border-box; }\nbody {\n  margin: 0;\n  min-height: 100vh;\n  font-family: \"Segoe UI\", sans-serif;\n  color: #f3f0ff;\n  background: radial-gradient(ellipse at 20% 0%, #382464, transparent 65%), #121223;\n}\n.page { max-width: 960px; margin: auto; padding: 46px 32px 24px; }\n.tag { display: inline-flex; align-items: center; gap: 9px; font-size: 10px; letter-spacing: 2px; color: #bdb1e5; }\n.tag i { width: 6px; height: 6px; border-radius: 50%; background: #a6efdc; box-shadow: 0 0 14px #a6efdc; }\nh1 { font-size: clamp(32px, 5vw, 58px); line-height: 1.12; letter-spacing: -2px; margin: 24px 0 20px; }\nh1 em { font-style: normal; background: linear-gradient(100deg, #c3a4ff, #86d7ed); color: transparent; background-clip: text; }\n.intro { color: #bcb7d1; font-size: 15px; line-height: 1.8; max-width: 540px; }\nbutton { display: inline-flex; align-items: center; gap: 24px; margin-top: 15px; padding: 16px 22px; border: 0; border-radius: 15px; background: linear-gradient(120deg, #9470f6, #6168df); color: white; font-weight: 700; cursor: pointer; box-shadow: 0 10px 30px #9163ed35; transition: transform .25s, box-shadow .25s; }\nbutton:hover { transform: translateY(-3px); box-shadow: 0 14px 38px #9163ed65; }\n#message { min-height: 32px; font-size: 12px; color: #a9a1c2; margin: 15px 0 30px; }\n.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\narticle { padding: 21px 18px; border: 1px solid #ffffff18; border-radius: 18px; background: linear-gradient(140deg, #ffffff0e, #ffffff03); }\narticle b { font-size: 10px; letter-spacing: 1px; color: #ac9fdc; }\narticle h2 { font-size: 16px; margin: 18px 0 9px; }\narticle p { font-size: 12px; line-height: 1.6; color: #a9a1c2; margin: 0; }\nfooter { margin-top: 30px; font-size: 9px; letter-spacing: 2px; color: #88829e; }\n.spark { animation: glow .6s ease; }\n@keyframes glow { 50% { filter: brightness(1.35); transform: translateY(-4px); } }\n@media(max-width: 520px) { .page { padding: 32px 22px; } .cards { grid-template-columns: 1fr; } }\n",
    js: "let clicks = 0;\nconst ideas = [\n  \"Всё начинается с любопытства. Первый шаг уже сделан!\",\n  \"Попробуй изменить цвет кнопки во вкладке CSS.\",\n  \"А теперь придумай свой заголовок во вкладке HTML.\"\n];\n\nfunction createMagic() {\n  const message = document.getElementById(\"message\");\n  message.textContent = ideas[clicks % ideas.length];\n  clicks += 1;\n  console.log('Магия сработала! Клик #' + clicks);\n  const cards = document.querySelector(\".cards\");\n  cards.classList.remove(\"spark\");\n  void cards.offsetWidth;\n  cards.classList.add(\"spark\");\n}\n"
  };

  function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  const HIGHLIGHT_RULES = {
    html: [['comment', /^<!--[\s\S]*?-->/], ['tag', /^<\/?[a-zA-Z][a-zA-Z0-9-]*/], ['entity', /^&[a-zA-Z#0-9]+;/], ['string', /^"[^"]*"|^'[^']*'/], ['attr', /^[a-zA-Z-]+(?=\s*=)/], ['punct', /^[<>\/=]/]],
    css: [['comment', /^\/\*[\s\S]*?\*\//], ['string', /^"[^"]*"|^'[^']*'/], ['number', /^-?\d+\.?\d*(px|em|rem|%|vh|vw|s|ms|deg|fr)?/], ['property', /^[a-zA-Z-]+(?=\s*:)/], ['selector', /^[.#@:]?[a-zA-Z][a-zA-Z0-9_-]*/], ['punct', /^[{}:;,()]/]],
    js: [['comment', /^\/\/.*|^\/\*[\s\S]*?\*\//], ['string', /^`[^`]*`|^"[^"]*"|^'[^']*'/], ['keyword', /^(function|const|let|var|if|else|for|while|return|new|this|true|false|null|undefined|typeof|class|extends|import|export|from|of|in|try|catch|finally|throw|async|await|break|continue|switch|case|default)\b/], ['number', /^-?\d+\.?\d*/], ['func', /^[a-zA-Z_$][a-zA-Z0-9_$]*(?=\s*\()/], ['punct', /^[{}()\[\];,.]/], ['operator', /^[=+\-*/%<>!&|?:]+/], ['identifier', /^[a-zA-Z_$][a-zA-Z0-9_$]*/]]
  };
  function tokenizeCode(code, lang) {
    const src = String(code || '');
    const rules = HIGHLIGHT_RULES[lang] || HIGHLIGHT_RULES.js;
    let i = 0, out = '';
    while (i < src.length) {
      let matched = false;
      for (const [type, re] of rules) {
        const m = re.exec(src.slice(i));
        if (m && m.index === 0 && m[0].length > 0) {
          out += `<span class="cq-tok-${type}">${escapeHtml(m[0])}</span>`;
          i += m[0].length;
          matched = true;
          break;
        }
      }
      if (!matched) { out += escapeHtml(src[i]); i++; }
    }
    return out;
  }

  const DEFAULT_HTML_PREVIEW_CSS = `body{font-family:'Segoe UI',system-ui,sans-serif;padding:24px;margin:0;background:#141122;color:#f5f0ff;line-height:1.6}h1{color:#d8b4fe;margin:0 0 10px;font-size:26px}h2{color:#7dd3fc;margin:14px 0 8px;font-size:20px}h3{color:#5eead4;margin:12px 0 6px;font-size:16px}p{margin:0 0 12px;color:#e2d9f3}strong{color:#fde68a}a{color:#7dd3fc}img{max-width:100%;border-radius:10px;display:block;margin:10px 0}ul,ol{padding-left:22px;margin:8px 0 12px}li{margin:4px 0}div{padding:12px 14px;border-radius:10px;border:1px solid rgba(196,161,255,.22);background:rgba(255,255,255,.04);margin:10px 0}button{padding:9px 18px;border-radius:10px;border:0;background:linear-gradient(120deg,#9470f6,#6168df);color:#fff;font-weight:700;cursor:pointer;margin-top:6px}`;

  function siteDocument(code, bridge = false) {
    const effectiveCss = (code.css && code.css.trim()) ? code.css : DEFAULT_HTML_PREVIEW_CSS;
    const css = JSON.stringify(effectiveCss).replace(/</g, '\\u003c');
    const js = JSON.stringify(code.js || '').replace(/</g, '\\u003c');
    const catcher = bridge ? `(function(){const s=(k,a)=>{try{parent.postMessage({__vsStudioLog:true,kind:k,text:a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' ')},'*')}catch(e){}};const oL=console.log,oW=console.warn,oE=console.error;console.log=(...a)=>{s('log',a);oL&&oL.apply(console,a)};console.warn=(...a)=>{s('warn',a);oW&&oW.apply(console,a)};console.error=(...a)=>{s('err',a);oE&&oE.apply(console,a)};window.addEventListener('error',e=>s('err',[e.message]));window.addEventListener('unhandledrejection',e=>s('err',[String(e.reason?.message||e.reason)]));})();` : '';
    return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>VS School</title><script>${catcher}const style=document.createElement('style');style.textContent=${css};document.head.appendChild(style);<\/script></head><body>${code.html || ''}<script>try{const script=document.createElement('script');script.textContent=${js};document.body.appendChild(script);}catch(e){console.error(e.message)}<\/script></body></html>`;
  }

  const ICON_PATHS = {
    code: 'm8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 22',
    layers: 'm12 2 9 4.5-9 4.5-9-4.5L12 2Zm-9 9.5 9 4.5 9-4.5M3 16.5l9 4.5 9-4.5',
    search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35',
    sparkles: 'm12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z',
    book: 'M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20',
    target: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
    bolt: 'M13 2 3 14h7l-1 8 10-12h-7l1-8Z',
    check: 'M20 6 9 17l-5-5',
    copy: 'M9 9h11v11H9V9ZM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1',
    refresh: 'M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8m0-5v5h5m-5 4a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16m-5 5v-5h5',
    bulb: 'M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5M9 18h6M10 22h4',
    play: 'M6 3 20 12 6 21 6 3Z',
    chart: 'M3 17 9 11l4 4 8-8m-7 0h7v7',
    chevronDown: 'm6 9 6 6 6-6',
    arrowLeft: 'M19 12H5m6-6-6 6 6 6',
    arrowRight: 'M5 12h14m-6-6 6 6-6 6',
    shuffle: 'M16 3h5v5M4 20 21 3m0 13v5h-5m-1-5 6 6M4 4l5 5',
    download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m2-5 7 5 7-5m-7 5V3',
    monitor: 'M3 4h18v12H3ZM8 21h8m-4-5v5',
    phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2',
    globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM2 12h20M12 2c3 3.5 3 16.5 0 20-3-3.5-3-16.5 0-20Z',
    x: 'M18 6 6 18M6 6l12 12',
    eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
    trash: 'M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14',
    alert: 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3ZM12 9v4m0 4h.01',
    lock: 'M7 11V7a5 5 0 0 1 10 0v4M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z'
  };
  const SIcon = ({ name, size = 16, style, className }) => React.createElement("svg", {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className,
    style: { display: 'block', flexShrink: 0, ...style }, "aria-hidden": "true"
  }, React.createElement("path", { d: ICON_PATHS[name] || ICON_PATHS.code }));

  const EditorPane = ({ lang, value, isActive, onChange, onKeyDown, onScroll, taRef, preRef, gutterRef }) => {
    const safeVal = String(value || '');
    const lineCount = safeVal.split('\n').length;
    const highlighted = useMemo(() => (safeVal.length <= 120000 ? tokenizeCode(safeVal, lang) : escapeHtml(safeVal)) + '\n', [safeVal, lang]);
    return React.createElement("div", { style: { position: 'absolute', inset: 0, display: isActive ? 'flex' : 'none' } },
      React.createElement("div", {
        ref: gutterRef,
        style: { width: 42, flexShrink: 0, background: 'var(--vs-bg-deep)', color: 'var(--vs-text-dim2)', fontFamily: "'Cascadia Code',Consolas,monospace", fontSize: 13, lineHeight: '1.65', padding: '14px 10px 14px 0', textAlign: 'right', overflow: 'hidden', userSelect: 'none' }
      }, Array.from({ length: lineCount }, (_, i) => React.createElement("div", { key: i }, i + 1))),
      React.createElement("div", { style: { position: 'relative', flex: 1, overflow: 'hidden', minWidth: 0 } },
        React.createElement("pre", {
          ref: preRef,
          style: { position: 'absolute', inset: 0, margin: 0, padding: 14, fontFamily: "'Cascadia Code',Consolas,monospace", fontSize: 13, lineHeight: '1.65', whiteSpace: 'pre', overflow: 'auto', color: 'var(--vs-text)', pointerEvents: 'none', background: 'transparent' },
          dangerouslySetInnerHTML: { __html: highlighted }
        }),
        React.createElement("textarea", {
          ref: taRef,
          className: "vs-code-ta",
          value: safeVal,
          onChange: e => onChange(e.target.value),
          onKeyDown,
          onScroll,
          spellCheck: false,
          wrap: "off",
          autoCapitalize: "off",
          autoComplete: "off",
          style: { position: 'absolute', inset: 0, margin: 0, padding: 14, fontFamily: "'Cascadia Code',Consolas,monospace", fontSize: 13, lineHeight: '1.65', whiteSpace: 'pre', border: 'none', resize: 'none', outline: 'none', overflow: 'auto', background: 'transparent', color: 'transparent', caretColor: 'var(--vs-text)' }
        })
      )
    );
  };

  const VS_STYLES = "\n.vs-studio{box-sizing:border-box;--vs-bg:#110e1f;--vs-bg-deep:#171329;--vs-panel:#1e1934;--vs-card:#272144;--vs-border:rgba(167,139,250,.18);--vs-border-hi:rgba(184,140,255,.45);--vs-text:#f4f1ff;--vs-text-dim:#b4a7d6;--vs-text-dim2:#7e71a6;--vs-accent:#b88cff;--vs-accent2:#6c86f5;--vs-mint:#2dd4bf;--vs-amber:#fbbf24;--vs-rose:#fb7185;--vs-glow:rgba(168,122,255,.15);width:100%;max-width:none;min-width:0;margin:0 auto;color:var(--vs-text);font-family:Montserrat,'Segoe UI',sans-serif;position:relative;isolation:isolate;background:var(--vs-bg);border:1px solid var(--vs-border);border-radius:28px;box-shadow:0 26px 72px rgba(5,4,16,.44);overflow:visible;animation:vs-enter .48s cubic-bezier(.16,1,.3,1) both;color-scheme:dark}\n.vs-studio.theme-light{--vs-bg:#f6f3ff;--vs-bg-deep:#eee8fc;--vs-panel:#ffffff;--vs-card:#f7f3ff;--vs-border:rgba(117,79,209,.16);--vs-border-hi:rgba(117,79,209,.44);--vs-text:#201836;--vs-text-dim:#605482;--vs-text-dim2:#8b7fae;--vs-accent:#754fd1;--vs-accent2:#4f6de0;--vs-mint:#0d9488;--vs-amber:#d97706;--vs-rose:#e11d48;--vs-glow:rgba(117,79,209,.10);box-shadow:0 18px 56px rgba(68,42,126,.10);color-scheme:light}\n.vs-studio *,.vs-studio *::before,.vs-studio *::after{box-sizing:border-box}\n.vs-studio button,.vs-studio input,.vs-studio textarea{font-family:inherit}\n.vs-studio button{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:auto;height:auto;min-height:0;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;letter-spacing:normal;text-transform:none;background:transparent;color:inherit;cursor:pointer;line-height:1.35;transition:background .2s ease,color .2s ease,border-color .2s ease,transform .18s cubic-bezier(.22,1,.36,1),box-shadow .22s ease}\n.vs-studio button:disabled{opacity:.4;cursor:not-allowed;transform:none!important}\n.vs-studio button:active:not(:disabled){transform:scale(.97)}\n.vs-studio h1,.vs-studio h2,.vs-studio h3,.vs-studio h4,.vs-studio p{margin:0}\n\n/* Custom sleek scrollbars everywhere */\n.vs-studio ::-webkit-scrollbar{width:7px;height:7px}\n.vs-studio ::-webkit-scrollbar-track{background:transparent}\n.vs-studio ::-webkit-scrollbar-thumb{background:var(--vs-border-hi);border-radius:99px}\n.vs-studio ::-webkit-scrollbar-thumb:hover{background:var(--vs-accent)}\n\n/* ===== HERO HEADER WITH SUBTLE GRID + 3D ANIMATED SCENE ===== */\n.vs-studio .vse-hero{position:relative;border-radius:28px 28px 0 0;overflow:hidden;background:radial-gradient(ellipse at 86% 20%,rgba(176,120,255,.26),transparent 54%),radial-gradient(ellipse at 8% 100%,rgba(99,102,241,.2),transparent 54%),var(--vs-panel)}\n.vs-studio .vse-hero::before{content:\"\";position:absolute;inset:0;background-image:linear-gradient(var(--vs-border) 1px,transparent 1px),linear-gradient(90deg,var(--vs-border) 1px,transparent 1px);background-size:44px 44px;opacity:.22;mask-image:radial-gradient(ellipse at 70% 30%,#000 10%,transparent 75%);pointer-events:none}\n.vs-studio.theme-light .vse-hero{background:radial-gradient(ellipse at 88% 26%,rgba(167,139,250,.28),transparent 55%),radial-gradient(ellipse at 8% 100%,rgba(129,140,248,.18),transparent 55%),linear-gradient(125deg,#ffffff,#f3eeff)}\n.vs-studio .vse-brand{position:relative;z-index:2;display:flex;align-items:center;gap:12px;padding:16px 28px;border-bottom:1px solid var(--vs-border);flex-wrap:wrap;backdrop-filter:blur(8px)}\n.vs-studio .vse-brand-logo{position:relative;overflow:hidden;display:grid;place-items:center;width:40px;height:40px;border-radius:13px;background:linear-gradient(135deg,#c986ec,#7b5ce6 55%,#5b7de8);color:#fff;box-shadow:0 8px 22px rgba(132,90,224,.38)}\n.vs-studio .vse-brand-logo::after{content:\"\";position:absolute;inset:0;background:linear-gradient(120deg,transparent 25%,rgba(255,255,255,.32) 50%,transparent 75%);transform:translateX(-120%);animation:vse-shine 4.8s ease-in-out infinite}\n.vs-studio .vse-brand-name{font-size:14.5px;font-weight:800;letter-spacing:1.6px}\n.vs-studio .vse-brand-name b{color:var(--vs-accent)}\n.vs-studio .vse-brand-sep{width:1px;height:18px;background:var(--vs-border)}\n.vs-studio .vse-brand-cap{font-size:12px;color:var(--vs-text-dim);font-weight:600}\n.vs-studio .vse-brand-right{margin-left:auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.vs-studio .vse-mode-switch{display:inline-flex;gap:3px;padding:4px;border:1px solid var(--vs-border);border-radius:13px;background:var(--vs-bg-deep)}\n.vs-studio .vse-mode-btn{height:34px;padding:0 14px;border-radius:9px;font-size:12px;font-weight:700;color:var(--vs-text-dim)}\n.vs-studio .vse-mode-btn:hover:not(:disabled){color:var(--vs-text);background:var(--vs-card)}\n.vs-studio .vse-mode-btn.active{color:#fff;background:linear-gradient(125deg,#a974e8,#656be4);box-shadow:0 4px 14px rgba(130,92,226,.38)}\n.vs-studio .vse-lang-btn{height:42px;padding:0 13px;border:1px solid var(--vs-border);border-radius:12px;background:var(--vs-bg-deep);color:var(--vs-text);font-size:11.5px;font-weight:800;letter-spacing:.6px}\n.vs-studio .vse-lang-btn:hover{border-color:var(--vs-accent);color:var(--vs-accent);transform:translateY(-1px)}\n\n/* Hero Split + 3D Scene */\n.vs-studio .vse-hero-body{position:relative;z-index:2;display:grid;grid-template-columns:1.12fr 1fr;align-items:center;gap:28px;padding:28px 34px 32px}\n.vs-studio .vse-eyebrow{display:inline-flex;align-items:center;gap:8px;padding:5px 11px;border-radius:99px;border:1px solid var(--vs-border);background:var(--vs-glow);font-size:10px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:var(--vs-accent)}\n.vs-studio .vse-eyebrow i{width:7px;height:7px;border-radius:50%;background:var(--vs-mint);box-shadow:0 0 12px var(--vs-mint);animation:vs-pulse 2.4s infinite}\n.vs-studio .vse-hero h2{font-size:clamp(30px,3.3vw,46px);font-weight:800;line-height:1.1;letter-spacing:-1.4px;margin:14px 0 12px}\n.vs-studio .vse-hero h2 em{font-style:normal;background:linear-gradient(100deg,#d8a8ff,#818cf8 55%,#5eead4);-webkit-background-clip:text;background-clip:text;color:transparent}\n.vs-studio.theme-light .vse-hero h2 em{background:linear-gradient(100deg,#7c3aed,#4f46e5 60%,#0d9488);-webkit-background-clip:text;background-clip:text;color:transparent}\n.vs-studio .vse-hero p{font-size:13.5px;line-height:1.72;color:var(--vs-text-dim);max-width:480px}\n\n.vs-studio .vse-scene{position:relative;width:100%;max-width:470px;height:252px;justify-self:end;isolation:isolate;pointer-events:none;user-select:none;animation:vse-sway 14s ease-in-out infinite}\n.vs-studio .vse-halo{position:absolute;inset:-8px;background:radial-gradient(ellipse at 65% 40%,rgba(184,140,255,.34),transparent 62%),radial-gradient(ellipse at 20% 80%,rgba(45,212,191,.22),transparent 55%);filter:blur(14px);animation:vse-halo 9s ease-in-out infinite}\n.vs-studio .vse-orbit{position:absolute;width:234px;height:234px;left:24%;top:6px;border:1px dashed var(--vs-border-hi);border-radius:50%;animation:vse-spin 28s linear infinite}\n.vs-studio .vse-orbit::before,.vs-studio .vse-orbit::after{content:\"\";position:absolute;border-radius:50%}\n.vs-studio .vse-orbit::before{top:-4px;left:50%;width:9px;height:9px;margin-left:-4.5px;background:var(--vs-accent);box-shadow:0 0 16px var(--vs-accent)}\n.vs-studio .vse-orbit::after{bottom:-3.5px;left:50%;width:7px;height:7px;margin-left:-3.5px;background:var(--vs-mint);box-shadow:0 0 14px var(--vs-mint)}\n.vs-studio .vse-browser-win{position:absolute;top:28px;left:16%;width:68%;border:1px solid var(--vs-border-hi);border-radius:17px;overflow:hidden;background:var(--vs-panel);box-shadow:0 20px 42px rgba(0,0,0,.3);transform:rotate(-4deg);animation:vse-float-a 7s ease-in-out infinite}\n.vs-studio .vse-win-bar{display:flex;align-items:center;gap:6px;padding:10px 13px;border-bottom:1px solid var(--vs-border);background:var(--vs-card);font-size:9px;font-weight:800;letter-spacing:1px;color:var(--vs-text-dim)}\n.vs-studio .vse-win-bar i{width:7px;height:7px;border-radius:50%}\n.vs-studio .vse-win-bar i:nth-child(1){background:#fb7185}.vs-studio .vse-win-bar i:nth-child(2){background:#fbbf24}.vs-studio .vse-win-bar i:nth-child(3){background:#2dd4bf}\n.vs-studio .vse-win-bar span{margin-left:auto;color:var(--vs-mint)}\n.vs-studio .vse-win-body{padding:15px;display:flex;flex-direction:column;gap:9px}\n.vs-studio .vse-demo-h{height:12px;width:62%;border-radius:6px;background:linear-gradient(90deg,#c084fc,#6366f1);animation:vse-pulse-bar 4s ease-in-out infinite}\n.vs-studio .vse-demo-p{height:7px;width:88%;border-radius:5px;background:var(--vs-border)}\n.vs-studio .vse-demo-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:4px}\n.vs-studio .vse-demo-grid b{height:36px;border-radius:10px;background:var(--vs-bg-deep);border:1px solid var(--vs-border);display:grid;place-items:center;font:700 9.5px Consolas,monospace;color:var(--vs-accent)}\n.vs-studio .vse-code-pill{position:absolute;top:0;left:0;width:82%;height:48px;display:flex;align-items:center;gap:11px;padding:10px 14px;border:1px solid var(--vs-border-hi);border-radius:14px;background:var(--vs-bg-deep);box-shadow:0 12px 28px rgba(0,0,0,.28);transform:rotate(2deg);animation:vse-float-b 6s ease-in-out infinite}\n.vs-studio .vse-code-tag{font:800 11px Consolas,monospace;padding:4px 8px;border-radius:7px;background:linear-gradient(120deg,#a974e8,#657ce2);color:#fff}\n.vs-studio .vse-code-lines{position:relative;height:20px;flex:1;overflow:hidden}\n.vs-studio .vse-code-lines code{position:absolute;left:0;top:0;height:20px;width:calc(var(--n,18) * 1ch);overflow:hidden;white-space:pre;border-right:2px solid var(--vs-accent);font:12px/20px Consolas,monospace;color:var(--vs-text);opacity:0;animation:vse-line 12s var(--d,0s) infinite,vse-type 12s var(--d,0s) steps(var(--n,18),end) infinite,vse-caret 1s steps(1) infinite}\n.vs-studio .vse-code-lines code:nth-child(1){--n:21;--d:0s}.vs-studio .vse-code-lines code:nth-child(2){--n:24;--d:4s}.vs-studio .vse-code-lines code:nth-child(3){--n:23;--d:8s}\n.vs-studio .vse-status-card{position:absolute;bottom:8px;right:0;display:flex;align-items:center;gap:10px;padding:11px 14px;border:1px solid rgba(45,212,191,.45);border-radius:15px;background:var(--vs-panel);box-shadow:0 12px 28px rgba(0,0,0,.24);animation:vse-float-c 5.5s ease-in-out infinite}\n.vs-studio .vse-status-ic{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;background:rgba(45,212,191,.15);color:var(--vs-mint)}\n.vs-studio .vse-status-card small{display:block;font-size:9px;text-transform:uppercase;letter-spacing:.7px;color:var(--vs-text-dim)}\n.vs-studio .vse-status-card b{display:block;font-size:13.5px;color:var(--vs-text)}\n.vs-studio .vse-mini-badge{position:absolute;bottom:18px;left:4%;padding:8px 13px;border-radius:12px;border:1px solid var(--vs-border-hi);background:var(--vs-panel);font:700 11px Consolas,monospace;color:var(--vs-accent);transform:rotate(-6deg);animation:vse-float-a 8s ease-in-out -3s infinite}\n\n/* ===== WORKBAR (Uniform 44px controls, clean search & progress) ===== */\n.vs-studio .vse-workbar{display:flex;align-items:center;gap:12px;padding:15px 28px;border-top:1px solid var(--vs-border);border-bottom:1px solid var(--vs-border);background:var(--vs-bg);position:relative;z-index:60;flex-wrap:wrap}\n.vs-studio .vse-cat-toggle,.vs-studio .vse-prog-btn{height:44px;padding:0 16px;border:1px solid var(--vs-border);border-radius:13px;background:var(--vs-panel);color:var(--vs-text);font-size:12.5px;font-weight:700}\n.vs-studio .vse-cat-toggle:hover,.vs-studio .vse-cat-toggle.active,.vs-studio .vse-prog-btn:hover,.vs-studio .vse-prog-btn.active{border-color:var(--vs-accent);background:var(--vs-glow);box-shadow:0 6px 18px rgba(139,92,246,.16)}\n.vs-studio .vse-gsearch{position:relative;flex:1;min-width:230px;max-width:460px}\n.vs-studio .vse-gsearch input{width:100%;height:44px;padding:0 36px 0 40px;border:1px solid var(--vs-border);border-radius:13px;background:var(--vs-panel);color:var(--vs-text);font-size:13px;font-weight:500;outline:none;transition:border-color .2s,box-shadow .2s}\n.vs-studio .vse-gsearch input:focus{border-color:var(--vs-accent);box-shadow:0 0 0 3px var(--vs-glow)}\n.vs-studio .vse-gsearch-ic{position:absolute;left:13px;top:50%;transform:translateY(-50%);color:var(--vs-text-dim);pointer-events:none}\n.vs-studio .vse-gsearch-clear{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:26px;height:26px;border-radius:8px;color:var(--vs-text-dim)}\n.vs-studio .vse-gsearch-clear:hover{background:var(--vs-card);color:var(--vs-text)}\n.vs-studio .vse-gsearch-drop{position:absolute;top:calc(100% + 8px);left:0;right:0;max-height:360px;overflow-y:auto;padding:6px;background:var(--vs-panel);border:1px solid var(--vs-border-hi);border-radius:15px;box-shadow:0 18px 44px rgba(0,0,0,.38);z-index:200;animation:vs-drop .18s ease}\n.vs-studio .vse-gsearch-item{width:100%;justify-content:space-between;text-align:left;padding:10px 12px;border-radius:10px;font-size:12px;color:var(--vs-text)}\n.vs-studio .vse-gsearch-item:hover{background:var(--vs-glow)}\n.vs-studio .vse-lib-count{margin-left:auto;font-size:11.5px;font-weight:700;color:var(--vs-text-dim);padding:6px 11px;border-radius:99px;background:var(--vs-bg-deep);border:1px solid var(--vs-border);white-space:nowrap}\n\n/* ===== EXPANDABLE PROGRESS PANEL ===== */\n.vs-studio .vse-prog-panel{padding:18px 28px;border-bottom:1px solid var(--vs-border);background:var(--vs-bg-deep);animation:vs-drop .22s ease}\n.vs-studio .vse-prog-card{display:grid;grid-template-columns:1fr 1fr;gap:14px 26px;padding:18px 22px;border:1px solid var(--vs-border);border-radius:18px;background:var(--vs-panel)}\n.vs-studio .vse-user-row{display:flex;align-items:center;gap:12px}\n.vs-studio .vse-avatar{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:linear-gradient(135deg,#b578eb,#5f7ce6);color:#fff;font-size:18px;font-weight:800;box-shadow:0 6px 16px rgba(128,90,224,.32)}\n.vs-studio .vse-stats-3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;grid-row:span 2}\n.vs-studio .vse-stat-box{padding:12px 10px;border:1px solid var(--vs-border);border-radius:13px;background:var(--vs-bg-deep);text-align:center}\n.vs-studio .vse-stat-box b{display:block;font-size:18px;font-weight:800;color:var(--vs-text)}\n.vs-studio .vse-stat-box span{display:block;font-size:10.5px;color:var(--vs-text-dim);margin-top:3px;font-weight:600}\n.vs-studio .vse-lvl-track{grid-column:1/-1;height:7px;border-radius:999px;background:var(--vs-card);overflow:hidden}\n.vs-studio .vse-lvl-track i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#b88cff,#2dd4bf);transition:width .55s cubic-bezier(.16,1,.3,1)}\n\n/* ===== EXPANDABLE 215-COMMAND CATALOG + FILTER PILLS ===== */\n.vs-studio .vse-catalog{padding:20px 28px;border-bottom:1px solid var(--vs-border);background:var(--vs-panel);animation:vs-drop .24s ease}\n.vs-studio .vse-ai-magic{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 14px;margin-bottom:14px;border:1px solid var(--vs-border-hi);border-radius:16px;background:radial-gradient(ellipse at 100% 0%,var(--vs-glow),transparent 65%),var(--vs-bg-deep)}\n.vs-studio .vse-ai-magic-title{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:800;color:var(--vs-accent);white-space:nowrap}\n.vs-studio .vse-ai-magic input{flex:1;min-width:210px;height:40px;padding:0 14px;border:1px solid var(--vs-border);border-radius:11px;background:var(--vs-panel);color:var(--vs-text);font-size:12.5px;outline:none;transition:border-color .2s,box-shadow .2s}\n.vs-studio .vse-ai-magic input:focus{border-color:var(--vs-accent);box-shadow:0 0 0 3px var(--vs-glow)}\n.vs-studio .vse-cat-filters{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px}\n.vs-studio .vse-pill-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}\n.vs-studio .vse-pill{height:32px;padding:0 12px;border-radius:99px;border:1px solid var(--vs-border);background:var(--vs-bg-deep);color:var(--vs-text-dim);font-size:11.5px;font-weight:700}\n.vs-studio .vse-pill:hover{border-color:var(--vs-border-hi);color:var(--vs-text)}\n.vs-studio .vse-pill.active{background:linear-gradient(120deg,#a972e6,#6876e5);border-color:transparent;color:#fff;box-shadow:0 4px 12px rgba(128,90,224,.3)}\n\n.vs-studio .vse-browser{display:grid;grid-template-columns:268px minmax(0,1fr);border:1px solid var(--vs-border);border-radius:18px;background:var(--vs-bg-deep);overflow:hidden}\n.vs-studio .vse-cats{display:flex;flex-direction:column;gap:5px;max-height:470px;overflow-y:auto;padding:10px;border-right:1px solid var(--vs-border)}\n.vs-studio .vse-cat-btn{width:100%;flex-direction:column;align-items:stretch;gap:6px;text-align:left;padding:10px 12px;border-radius:12px;border:1px solid transparent;font-size:11.5px;font-weight:700;color:var(--vs-text-dim)}\n.vs-studio .vse-cat-btn:hover{background:var(--vs-panel);color:var(--vs-text)}\n.vs-studio .vse-cat-btn.active{background:var(--vs-panel);border-color:var(--vs-border-hi);color:var(--vs-text);box-shadow:inset 3.5px 0 0 var(--cat-color)}\n.vs-studio .vse-cat-top{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%}\n.vs-studio .vse-cat-btn b{font-size:10px;padding:2px 7px;border-radius:6px;background:var(--vs-bg-deep);color:var(--vs-text-dim);flex-shrink:0}\n.vs-studio .vse-cat-prog{height:3px;width:100%;border-radius:99px;background:var(--vs-card);overflow:hidden}\n.vs-studio .vse-cat-prog i{display:block;height:100%;background:var(--cat-color);border-radius:99px;transition:width .35s ease}\n\n.vs-studio .vse-items-pane{padding:18px;background:var(--vs-panel);display:flex;flex-direction:column;max-height:470px;min-width:0}\n.vs-studio .vse-items-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}\n.vs-studio .vse-items-head h3{font-size:16.5px;font-weight:800;color:var(--vs-text)}\n.vs-studio .vse-items-filter{display:flex;align-items:center;gap:9px;height:40px;padding:0 13px;border:1px solid var(--vs-border);border-radius:11px;background:var(--vs-bg-deep);margin-bottom:13px;color:var(--vs-text-dim);transition:border-color .2s}\n.vs-studio .vse-items-filter:focus-within{border-color:var(--vs-accent)}\n.vs-studio .vse-items-filter input{flex:1;border:0;background:transparent;color:var(--vs-text);font-size:12.5px;outline:none}\n.vs-studio .vse-items-scroll{flex:1;overflow-y:auto;padding-right:5px}\n.vs-studio .vse-items-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}\n.vs-studio .vse-item-btn{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;text-align:left;gap:8px;padding:13px;border:1px solid var(--vs-border);border-radius:13px;background:var(--vs-bg-deep);color:var(--vs-text);min-height:82px}\n.vs-studio .vse-item-btn:hover{border-color:var(--vs-accent);background:var(--vs-card);transform:translateY(-2px);box-shadow:0 8px 20px rgba(0,0,0,.2)}\n.vs-studio .vse-item-btn.active{border-color:var(--vs-accent);background:var(--vs-glow);box-shadow:inset 3px 0 0 var(--vs-accent)}\n.vs-studio .vse-item-btn.done{border-color:rgba(45,212,191,.5)}\n.vs-studio .vse-item-code{font:700 12px 'Cascadia Code',Consolas,monospace;color:var(--vs-accent);overflow-wrap:anywhere}\n.vs-studio .vse-item-short{font-size:11px;color:var(--vs-text-dim);line-height:1.45}\n.vs-studio .vse-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0}\n.vs-studio .vse-dot.easy{background:#2dd4bf}.vs-studio .vse-dot.medium{background:#fbbf24}.vs-studio .vse-dot.hard{background:#fb7185}\n\n/* ===== UNIFORM SLEEK BUTTONS ===== */\n.vs-studio .vs-btn{height:40px;padding:0 15px;border:1px solid var(--vs-border);border-radius:12px;background:var(--vs-panel);color:var(--vs-text);font-size:12px;font-weight:700;white-space:nowrap}\n.vs-studio .vs-btn:hover:not(:disabled){border-color:var(--vs-accent);background:var(--vs-card);transform:translateY(-1px)}\n.vs-studio .vs-btn-sm{height:32px;padding:0 11px;border-radius:9px;font-size:11px}\n.vs-studio .vs-primary{background:linear-gradient(115deg,#a972e6,#6372e5);color:#fff;border-color:transparent;box-shadow:0 6px 18px rgba(128,90,224,.34)}\n.vs-studio .vs-primary:hover:not(:disabled){background:linear-gradient(115deg,#b582f0,#7280ee);color:#fff;box-shadow:0 8px 24px rgba(128,90,224,.48)}\n\n/* ===== MAIN LESSON WORKBENCH ===== */\n.vs-studio .vse-body{padding:24px 28px 28px}\n.vs-studio .vse-lesson{border:1px solid var(--vs-border);border-radius:22px;background:var(--vs-panel);overflow:hidden;animation:vs-enter .34s cubic-bezier(.16,1,.3,1)}\n.vs-studio .vse-lesson-head{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:20px 24px;border-bottom:1px solid var(--vs-border);background:linear-gradient(115deg,var(--vs-glow),transparent 55%,rgba(45,212,191,.07))}\n.vs-studio .vse-lesson-id{display:flex;align-items:center;gap:14px}\n.vs-studio .vse-emblem{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font:800 16px Consolas,monospace;color:#fff;background:linear-gradient(135deg,#b578eb,#5f7ce6);box-shadow:0 8px 22px rgba(132,90,224,.35);flex-shrink:0}\n.vs-studio .vse-emblem.lang-html{background:linear-gradient(135deg,#f97316,#ea580c)}\n.vs-studio .vse-emblem.lang-css{background:linear-gradient(135deg,#38bdf8,#6366f1)}\n.vs-studio .vse-emblem.lang-js{background:linear-gradient(135deg,#eab308,#d97706)}\n.vs-studio .vse-lesson-title{font-size:clamp(22px,2.4vw,29px);font-weight:800;letter-spacing:-.8px;color:var(--vs-text);margin-top:4px}\n.vs-studio .vse-lesson-en{font-size:11.5px;color:var(--vs-text-dim);margin-top:2px;font-weight:600}\n.vs-studio .vse-badges{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.vs-studio .vse-badge{display:inline-flex;align-items:center;gap:5px;height:30px;padding:0 11px;border-radius:9px;font-size:11px;font-weight:800}\n.vs-studio .vse-badge.easy{background:rgba(45,212,191,.15);color:var(--vs-mint)}\n.vs-studio .vse-badge.medium{background:rgba(251,191,36,.15);color:var(--vs-amber)}\n.vs-studio .vse-badge.hard{background:rgba(251,113,133,.15);color:var(--vs-rose)}\n.vs-studio .vse-badge.xp{background:var(--vs-glow);color:var(--vs-accent)}\n.vs-studio .vse-mastery{display:inline-flex;align-items:center;gap:6px;font-size:11px;color:var(--vs-text-dim);padding:0 10px;height:30px;border-radius:9px;background:var(--vs-bg-deep);border:1px solid var(--vs-border)}\n.vs-studio .vse-mastery i{width:20px;height:6px;border-radius:4px;background:var(--vs-border);transition:background .3s}\n.vs-studio .vse-mastery i.on{background:var(--vs-mint);box-shadow:0 0 10px rgba(45,212,191,.5)}\n.vs-studio .vse-nav-mini{display:inline-flex;gap:5px;margin-left:4px}\n\n.vs-studio .vse-split{display:grid;grid-template-columns:minmax(310px,.88fr) minmax(0,1.12fr)}\n.vs-studio .vse-theory-col{padding:22px;background:linear-gradient(160deg,var(--vs-glow),transparent 55%),var(--vs-bg-deep);border-right:1px solid var(--vs-border);display:flex;flex-direction:column;gap:16px;min-width:0}\n.vs-studio .vse-sec-head{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.vs-studio .vse-sec-left{display:flex;align-items:center;gap:10px}\n.vs-studio .vse-sec-ic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:var(--vs-glow);color:var(--vs-accent);flex-shrink:0}\n.vs-studio .vse-sec-left b{display:block;font-size:14px;color:var(--vs-text)}\n.vs-studio .vse-sec-left small{display:block;font-size:11px;color:var(--vs-text-dim)}\n.vs-studio .vse-def-box{padding:16px 18px;border:1px solid var(--vs-border);border-radius:15px;background:var(--vs-panel);font-size:13.5px;line-height:1.78;color:var(--vs-text)}\n.vs-studio .vse-syntax-card{border:1px solid var(--vs-border);border-radius:15px;overflow:hidden;background:var(--vs-panel)}\n.vs-studio .vse-syntax-bar{display:flex;align-items:center;justify-content:space-between;padding:9px 13px;border-bottom:1px solid var(--vs-border);background:var(--vs-card);font-size:11px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:var(--vs-text-dim)}\n.vs-studio .vse-syntax-pre{margin:0;padding:15px;font:12.5px/1.7 'Cascadia Code',Consolas,monospace;overflow:auto;color:var(--vs-text);white-space:pre-wrap}\n.vs-studio .vse-params{display:flex;flex-direction:column;gap:8px}\n.vs-studio .vse-param-row{padding:11px 14px;border:1px solid var(--vs-border);border-radius:12px;background:var(--vs-panel);font-size:12.5px;line-height:1.55;transition:border-color .18s}\n.vs-studio .vse-param-row:hover{border-color:var(--vs-border-hi)}\n.vs-studio .vse-param-row code{display:block;font:700 12px 'Cascadia Code',Consolas,monospace;color:var(--vs-accent);margin-bottom:3px}\n.vs-studio .vse-param-row span{color:var(--vs-text-dim)}\n.vs-studio .vse-remember{padding:14px 16px;border-radius:14px;border:1px solid var(--vs-border-hi);border-left:4px solid var(--vs-accent);background:var(--vs-glow);font-size:12.5px;line-height:1.68;color:var(--vs-text)}\n\n/* Practice Column + Editor + Live Preview + Built-in JS Console */\n.vs-studio .vse-practice-col{padding:22px;background:var(--vs-panel);display:flex;flex-direction:column;gap:14px;min-width:0}\n.vs-studio .vse-task-box{padding:15px 17px;border:1px solid var(--vs-border);border-radius:15px;background:var(--vs-bg-deep);font-size:13.5px;line-height:1.72;color:var(--vs-text)}\n.vs-studio .vse-studio-box{border:1px solid var(--vs-border);border-radius:16px;overflow:hidden;background:var(--vs-bg-deep)}\n.vs-studio .vse-tabs-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 11px;border-bottom:1px solid var(--vs-border);background:var(--vs-panel);flex-wrap:wrap}\n.vs-studio .vse-file-tabs{display:inline-flex;gap:4px}\n.vs-studio .vse-file-tab{height:32px;padding:0 12px;border-radius:9px;font-size:11.5px;font-weight:700;color:var(--vs-text-dim)}\n.vs-studio .vse-file-tab:hover{color:var(--vs-text);background:var(--vs-bg-deep)}\n.vs-studio .vse-file-tab.active{background:var(--vs-card);color:var(--vs-text);box-shadow:inset 0 0 0 1px var(--vs-border-hi)}\n.vs-studio .vse-file-dot{width:7px;height:7px;border-radius:3px}\n.vs-studio .vse-ed-grid{display:grid;grid-template-columns:1fr 1fr;min-height:320px}\n.vs-studio .vse-ed-grid.view-code,.vs-studio .vse-ed-grid.view-preview{grid-template-columns:1fr}\n.vs-studio .vse-ed-wrap{position:relative;height:340px;background:var(--vs-bg-deep)}\n.vs-studio .vse-prev-wrap{height:340px;border-left:1px solid var(--vs-border);background:#0f0d1b;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center}\n.vs-studio .vse-ed-grid.view-preview .vse-prev-wrap{border-left:0}\n.vs-studio .vse-prev-wrap iframe{width:100%;height:100%;border:0;display:block;background:#fff;transition:width .28s ease}\n.vs-studio .vse-prev-wrap.mobile iframe{width:375px;max-width:100%;border-left:1px solid var(--vs-border);border-right:1px solid var(--vs-border);border-radius:8px}\n.vs-studio .vse-console{border-top:1px solid var(--vs-border);background:#0b0916;padding:8px 12px;font:11.5px/1.6 'Cascadia Code',Consolas,monospace;max-height:110px;overflow-y:auto}\n.vs-studio .vse-console-head{display:flex;align-items:center;justify-content:space-between;font-size:10px;font-weight:800;letter-spacing:.7px;text-transform:uppercase;color:#8778ad;margin-bottom:4px}\n.vs-studio .vse-console-line{color:#5eead4;padding:1px 0}\n.vs-studio .vse-console-line.err{color:#fb7185}\n.vs-studio .vse-console-line.warn{color:#fbbf24}\n\n.vs-studio .vse-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-top:4px}\n.vs-studio .vse-actions .vs-primary{margin-left:auto}\n.vs-studio .vse-hint-box{padding:14px 16px;border-radius:14px;border:1px solid rgba(251,191,36,.42);background:rgba(251,191,36,.08);font-size:12.5px;line-height:1.68;color:var(--vs-text);display:flex;flex-direction:column;gap:7px;animation:vs-drop .2s ease}\n.vs-studio .vse-result{padding:14px 16px;border-radius:14px;font-size:13px;line-height:1.6;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;animation:vs-drop .22s ease}\n.vs-studio .vse-result.ok{background:rgba(45,212,191,.14);border:1px solid rgba(45,212,191,.45);color:var(--vs-text)}\n.vs-studio .vse-result.bad{background:rgba(251,113,133,.13);border:1px solid rgba(251,113,133,.45);color:var(--vs-text)}\n\n.vs-studio .vse-skel{padding:32px;border:1px solid var(--vs-border);border-radius:22px;background:var(--vs-panel);display:flex;flex-direction:column;gap:14px;min-height:360px}\n.vs-studio .vse-skel-bar{height:16px;border-radius:9px;background:linear-gradient(90deg,var(--vs-card),var(--vs-bg-deep),var(--vs-card));background-size:200% 100%;animation:vse-shimmer 1.4s linear infinite}\n\n.vs-studio .cq-tok-comment{color:#8a99b5;font-style:italic}.vs-studio .cq-tok-string,.vs-studio .cq-tok-entity{color:#e6c48a}.vs-studio .cq-tok-tag{color:#8bc0f0}.vs-studio .cq-tok-attr,.vs-studio .cq-tok-property,.vs-studio .cq-tok-number{color:#8cd8c0}.vs-studio .cq-tok-punct,.vs-studio .cq-tok-operator{color:#b7c3db}.vs-studio .cq-tok-selector{color:#e6a3cb}.vs-studio .cq-tok-keyword{color:#c4a7f5}.vs-studio .cq-tok-func{color:#f0cf88}\n.vs-studio.theme-light .cq-tok-comment{color:#77859a}.vs-studio.theme-light .cq-tok-string,.vs-studio.theme-light .cq-tok-entity{color:#9a5d14}.vs-studio.theme-light .cq-tok-tag{color:#235fb0}.vs-studio.theme-light .cq-tok-attr,.vs-studio.theme-light .cq-tok-property,.vs-studio.theme-light .cq-tok-number{color:#0f766e}.vs-studio.theme-light .cq-tok-selector{color:#a83878}.vs-studio.theme-light .cq-tok-keyword{color:#6d43c4}.vs-studio.theme-light .cq-tok-func{color:#a16207}\n.vs-studio .vs-code-ta{-webkit-text-fill-color:transparent!important;tab-size:2}\n.vs-studio .vs-code-ta::selection{background:rgba(168,122,255,.35)}\n.vs-studio .vse-toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:1800;display:flex;align-items:center;gap:9px;padding:12px 18px;border:1px solid var(--vs-border-hi);border-radius:14px;background:var(--vs-panel);color:var(--vs-text);font-size:12.5px;font-weight:700;box-shadow:0 14px 36px rgba(0,0,0,.35);animation:vs-drop .22s ease}\n\n@keyframes vs-enter{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}\n@keyframes vs-drop{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}\n@keyframes vs-pulse{0%,100%{opacity:.5}50%{opacity:1}}\n@keyframes vse-shine{0%,68%{transform:translateX(-120%)}100%{transform:translateX(120%)}}\n@keyframes vse-shimmer{to{background-position:-200% 0}}\n@keyframes vse-sway{0%,100%{transform:perspective(1000px) rotateY(-4deg) rotateX(2deg)}50%{transform:perspective(1000px) rotateY(4deg) rotateX(-2deg)}}\n@keyframes vse-halo{0%,100%{opacity:.7;transform:scale(1)}50%{opacity:1;transform:scale(1.07)}}\n@keyframes vse-spin{to{transform:rotate(360deg)}}\n@keyframes vse-float-a{0%,100%{transform:translateY(4px) rotate(-4deg)}50%{transform:translateY(-9px) rotate(-1.5deg)}}\n@keyframes vse-float-b{0%,100%{transform:translateY(3px) rotate(2deg)}50%{transform:translateY(-8px) rotate(-.5deg)}}\n@keyframes vse-float-c{0%,100%{transform:translateY(2px)}50%{transform:translateY(-9px)}}\n@keyframes vse-pulse-bar{0%,100%{opacity:.75;width:58%}50%{opacity:1;width:78%}}\n@keyframes vse-line{0%{opacity:0;transform:translateY(6px)}2%,29%{opacity:1;transform:translateY(0)}33%,100%{opacity:0;transform:translateY(-6px)}}\n@keyframes vse-type{0%,2%{width:0}14%,100%{width:calc(var(--n,18) * 1ch)}}\n@keyframes vse-caret{50%{border-right-color:transparent}}\n\n@media(max-width:1100px){\n  .vs-studio .vse-split{grid-template-columns:1fr}\n  .vs-studio .vse-theory-col{border-right:0;border-bottom:1px solid var(--vs-border)}\n  .vs-studio .vse-items-grid{grid-template-columns:repeat(2,minmax(0,1fr))}\n}\n@media(max-width:820px){\n  .vs-studio .vse-hero-body{grid-template-columns:1fr;padding:22px}\n  .vs-studio .vse-scene{max-width:380px;height:215px;justify-self:center}\n  .vs-studio .vse-browser{grid-template-columns:1fr}\n  .vs-studio .vse-cats{flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--vs-border);max-height:none}\n  .vs-studio .vse-cat-btn{width:auto;min-width:170px}\n  .vs-studio .vse-ed-grid{grid-template-columns:1fr}\n  .vs-studio .vse-prev-wrap{border-left:0;border-top:1px solid var(--vs-border);height:260px}\n  .vs-studio .vse-prog-card{grid-template-columns:1fr}\n  .vs-studio .vse-brand,.vs-studio .vse-workbar,.vs-studio .vse-body,.vs-studio .vse-catalog{padding-left:16px;padding-right:16px}\n}\n@media(max-width:540px){\n  .vs-studio .vse-items-grid{grid-template-columns:1fr}\n  .vs-studio .vse-lib-count{display:none}\n  .vs-studio .vse-actions .vs-primary{width:100%;margin-left:0}\n}\n";

  // ===== FX LAYER: динамические анимации и эффекты (дополняет VS_STYLES) =====
  const VS_FX = (() => {
    let s = `
/* ===== ANIMATION FX LAYER ===== */
@keyframes vsfx-pop{from{opacity:0;transform:translateY(14px) scale(.94)}to{opacity:1;transform:none}}
@keyframes vsfx-slide{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:none}}
@keyframes vsfx-rise{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@keyframes vsfx-unfold{from{opacity:0;transform:translateY(-12px) scaleY(.94)}to{opacity:1;transform:none}}
@keyframes vsfx-ripple{from{opacity:.38;transform:scale(0)}to{opacity:0;transform:scale(1)}}
@keyframes vsfx-flow{to{background-position:300% 0}}
@keyframes vsfx-stripes{to{background-position:20px 0}}
@keyframes vsfx-shake{0%,100%{transform:translateX(0)}18%{transform:translateX(-9px)}36%{transform:translateX(8px)}54%{transform:translateX(-6px)}72%{transform:translateX(4px)}}
@keyframes vsfx-glow-ok{0%,100%{box-shadow:0 0 0 0 rgba(45,212,191,0)}50%{box-shadow:0 0 30px 3px rgba(45,212,191,.38)}}
@keyframes vsfx-glow-hint{0%,100%{box-shadow:0 0 0 0 rgba(251,191,36,0)}50%{box-shadow:0 0 24px 1px rgba(251,191,36,.26)}}
@keyframes vsfx-note{0%,100%{box-shadow:0 0 0 0 transparent}50%{box-shadow:-4px 0 22px -4px var(--vs-accent)}}
@keyframes vsfx-confetti{0%{opacity:1;transform:translate(0,0) rotate(0) scale(1)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--rot)) scale(.5)}}
@keyframes vsfx-aurora{0%{transform:translate(-7%,-5%) scale(1)}50%{transform:translate(7%,5%) scale(1.18)}100%{transform:translate(-3%,8%) scale(1.05)}}
@keyframes vsfx-scan{0%{transform:translateY(-110%)}60%,100%{transform:translateY(290%)}}
@keyframes vsfx-run{0%{transform:translateX(-100%)}60%,100%{transform:translateX(100%)}}
@keyframes vsfx-pip{0%{transform:scaleX(.2);opacity:.4}60%{transform:scaleX(1.35)}100%{transform:scaleX(1);opacity:1}}
@keyframes vsfx-ring{0%{opacity:.6;transform:scale(.92)}100%{opacity:0;transform:scale(1.32)}}
@keyframes vsfx-btn-glow{0%,100%{box-shadow:0 6px 18px rgba(128,90,224,.34)}50%{box-shadow:0 8px 30px rgba(150,110,255,.62)}}
@keyframes vsfx-toast{from{opacity:0;transform:translateX(-50%) translateY(26px) scale(.9)}to{opacity:1;transform:translateX(-50%) translateY(0) scale(1)}}
@keyframes vsfx-iframe{from{opacity:0;transform:scale(.97);filter:blur(5px)}to{opacity:1;transform:none;filter:none}}
@keyframes vsfx-blink{0%,100%{opacity:1}50%{opacity:.35}}

/* ---- ripple + spotlight ---- */
.vs-studio .vsfx-ripple{position:absolute;border-radius:50%;pointer-events:none;background:currentColor;transform:scale(0);animation:vsfx-ripple .7s ease-out forwards}
.vs-studio .vs-primary .vsfx-ripple,.vs-studio .vse-mode-btn.active .vsfx-ripple,.vs-studio .vse-pill.active .vsfx-ripple{background:#fff}
.vs-studio .vse-item-btn,.vs-studio .vse-cat-btn{position:relative;overflow:hidden}
.vs-studio .vse-item-btn::before,.vs-studio .vse-cat-btn::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(170px circle at var(--mx,50%) var(--my,50%),var(--vs-glow),transparent 72%)}
.vs-studio .vse-item-btn:hover::before,.vs-studio .vse-cat-btn:hover::before,.vs-studio .vse-item-btn.active::before{opacity:1}
.vs-studio .vse-item-btn{animation:vsfx-pop .5s cubic-bezier(.16,1,.3,1) backwards;transition:transform .22s cubic-bezier(.16,1,.3,1),border-color .2s,background .2s,box-shadow .25s}
.vs-studio .vse-item-btn:hover{transform:perspective(700px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateY(-4px);box-shadow:0 14px 30px rgba(0,0,0,.26),0 0 0 1px var(--vs-accent)}
.vs-studio .vse-item-btn.active{box-shadow:inset 3px 0 0 var(--vs-accent),0 0 22px -4px var(--vs-accent)}
.vs-studio .vse-dot{transition:transform .25s,box-shadow .25s}
.vs-studio .vse-item-btn:hover .vse-dot{transform:scale(1.5);box-shadow:0 0 10px currentColor}
.vs-studio .vse-dot.easy{box-shadow:0 0 8px rgba(45,212,191,.6)}.vs-studio .vse-dot.medium{box-shadow:0 0 8px rgba(251,191,36,.6)}.vs-studio .vse-dot.hard{box-shadow:0 0 8px rgba(251,113,133,.6)}

/* ---- categories list ---- */
.vs-studio .vse-cat-btn{animation:vsfx-slide .45s cubic-bezier(.16,1,.3,1) backwards;transition:transform .25s cubic-bezier(.16,1,.3,1),background .2s,border-color .2s,box-shadow .25s,color .2s}
.vs-studio .vse-cat-btn:hover{transform:translateX(4px)}
.vs-studio .vse-cat-btn.active{transform:translateX(6px);box-shadow:inset 3.5px 0 0 var(--cat-color),0 8px 22px -8px var(--cat-color)}
.vs-studio .vse-cat-prog i,.vs-studio .vse-lvl-track i{position:relative;overflow:hidden}
.vs-studio .vse-cat-prog i::after,.vs-studio .vse-lvl-track i::after{content:"";position:absolute;inset:0;background:linear-gradient(45deg,rgba(255,255,255,.28) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.28) 50%,rgba(255,255,255,.28) 75%,transparent 75%);background-size:20px 20px;animation:vsfx-stripes .9s linear infinite}
.vs-studio .vse-lvl-track i{box-shadow:0 0 14px rgba(45,212,191,.5)}

/* ---- panels ---- */
.vs-studio .vse-catalog,.vs-studio .vse-prog-panel{transform-origin:top;animation:vsfx-unfold .4s cubic-bezier(.16,1,.3,1)}
.vs-studio .vse-stat-box{transition:transform .25s cubic-bezier(.16,1,.3,1),border-color .2s,box-shadow .25s;animation:vsfx-pop .5s cubic-bezier(.16,1,.3,1) backwards}
.vs-studio .vse-stat-box:hover{transform:translateY(-4px);border-color:var(--vs-accent);box-shadow:0 10px 24px -8px var(--vs-accent)}
.vs-studio .vse-avatar{animation:vsfx-pop .6s cubic-bezier(.34,1.56,.64,1) backwards}
.vs-studio .vse-pill{transition:transform .2s cubic-bezier(.34,1.56,.64,1),background .2s,color .2s,border-color .2s,box-shadow .2s}
.vs-studio .vse-pill:hover{transform:translateY(-2px)}
.vs-studio .vse-pill.active{background-size:200% 100%;animation:vsfx-flow 5s linear infinite}
.vs-studio .vse-mode-btn{transition:transform .2s cubic-bezier(.34,1.56,.64,1),background .25s,color .2s,box-shadow .25s}
.vs-studio .vse-mode-btn:hover:not(:disabled){transform:translateY(-1px)}

/* ---- hero aurora ---- */
.vs-studio .vse-hero::after{content:"";position:absolute;inset:-30%;z-index:1;pointer-events:none;background:radial-gradient(circle at 28% 40%,rgba(168,85,247,.24),transparent 42%),radial-gradient(circle at 72% 62%,rgba(45,212,191,.17),transparent 40%),radial-gradient(circle at 55% 15%,rgba(99,102,241,.18),transparent 38%);filter:blur(34px);animation:vsfx-aurora 16s ease-in-out infinite alternate}
.vs-studio .vse-hero h2{animation:vsfx-rise .8s cubic-bezier(.16,1,.3,1) backwards}
.vs-studio .vse-hero p{animation:vsfx-rise .8s .12s cubic-bezier(.16,1,.3,1) backwards}
.vs-studio .vse-hero h2 em{background-size:250% 100%;animation:vsfx-flow 7s linear infinite}
.vs-studio .vse-eyebrow{animation:vsfx-pop .7s cubic-bezier(.16,1,.3,1) backwards}
.vs-studio .vse-brand{animation:vsfx-slide .6s cubic-bezier(.16,1,.3,1) backwards}

/* ---- search ---- */
.vs-studio .vse-gsearch input{transition:border-color .2s,box-shadow .3s,transform .25s}
.vs-studio .vse-gsearch:focus-within{transform:translateY(-1px)}
.vs-studio .vse-gsearch::after{content:"";position:absolute;left:14px;right:14px;bottom:-1px;height:2px;border-radius:2px;pointer-events:none;background:linear-gradient(90deg,transparent,var(--vs-accent),var(--vs-mint),var(--vs-accent),transparent);background-size:300% 100%;transform:scaleX(0);transition:transform .45s cubic-bezier(.16,1,.3,1)}
.vs-studio .vse-gsearch:focus-within::after{transform:scaleX(1);animation:vsfx-flow 3s linear infinite}
.vs-studio .vse-gsearch:focus-within .vse-gsearch-ic{color:var(--vs-accent);animation:vsfx-blink 1.6s ease-in-out infinite}
.vs-studio .vse-gsearch-drop{transform-origin:top center;animation:vsfx-unfold .3s cubic-bezier(.16,1,.3,1)}
.vs-studio .vse-gsearch-item{animation:vsfx-slide .32s cubic-bezier(.16,1,.3,1) backwards;transition:background .18s,transform .22s cubic-bezier(.16,1,.3,1),padding .22s}
.vs-studio .vse-gsearch-item:hover{transform:translateX(5px);padding-left:16px}
.vs-studio .vse-items-filter{transition:border-color .2s,box-shadow .3s}
.vs-studio .vse-items-filter:focus-within{box-shadow:0 0 0 3px var(--vs-glow),0 8px 22px -10px var(--vs-accent)}
.vs-studio .vse-ai-magic input{transition:border-color .2s,box-shadow .3s}

/* ---- buttons ---- */
.vs-studio .vs-btn,.vs-studio .vse-cat-toggle,.vs-studio .vse-prog-btn,.vs-studio .vse-lang-btn{position:relative;overflow:hidden;transition:transform .2s cubic-bezier(.34,1.56,.64,1),background .2s,border-color .2s,box-shadow .25s,color .2s}
.vs-studio .vs-btn::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(90px circle at var(--mx,50%) var(--my,50%),var(--vs-glow),transparent 75%)}
.vs-studio .vs-btn:hover::before{opacity:1}
.vs-studio .vs-primary{background-size:200% 100%;animation:vsfx-btn-glow 3.2s ease-in-out infinite;transition:transform .2s cubic-bezier(.34,1.56,.64,1),background-position .5s,box-shadow .25s}
.vs-studio .vs-primary:hover:not(:disabled){background-size:200% 100%;background-position:100% 0;transform:translateY(-2px) scale(1.03)}
.vs-studio .vs-btn svg,.vs-studio .vse-cat-toggle svg,.vs-studio .vse-prog-btn svg{transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
.vs-studio .vs-btn:hover:not(:disabled) svg{transform:scale(1.2) rotate(-6deg)}
.vs-studio .vse-cat-toggle.active svg:last-child{transform:rotate(180deg)}

/* ---- lesson ---- */
.vs-studio .vse-emblem{position:relative;animation:vsfx-pop .6s cubic-bezier(.34,1.56,.64,1) backwards}
.vs-studio .vse-emblem::after{content:"";position:absolute;inset:-5px;border-radius:20px;border:2px solid var(--vs-accent);pointer-events:none;opacity:0;animation:vsfx-ring 2.8s ease-out infinite}
.vs-studio .vse-lesson-title{animation:vsfx-slide .6s .08s cubic-bezier(.16,1,.3,1) backwards}
.vs-studio .vse-badge{animation:vsfx-pop .5s cubic-bezier(.34,1.56,.64,1) backwards;transition:transform .2s}
.vs-studio .vse-badge:hover{transform:translateY(-2px) scale(1.05)}
.vs-studio .vse-badge:nth-child(2){animation-delay:.08s}.vs-studio .vse-badge:nth-child(3){animation-delay:.16s}.vs-studio .vse-badge:nth-child(4){animation-delay:.24s}
.vs-studio .vse-mastery i.on{transform-origin:left;animation:vsfx-pip .55s cubic-bezier(.34,1.56,.64,1)}
.vs-studio .vse-theory-col>*,.vs-studio .vse-practice-col>*{animation:vsfx-rise .6s cubic-bezier(.16,1,.3,1) backwards}
.vs-studio .vse-def-box,.vs-studio .vse-task-box{transition:border-color .25s,box-shadow .3s,transform .25s}
.vs-studio .vse-def-box:hover,.vs-studio .vse-task-box:hover{border-color:var(--vs-border-hi);box-shadow:0 10px 28px -12px var(--vs-accent);transform:translateY(-2px)}
.vs-studio .vse-param-row{animation:vsfx-slide .45s cubic-bezier(.16,1,.3,1) backwards;transition:border-color .2s,transform .25s cubic-bezier(.16,1,.3,1),box-shadow .25s}
.vs-studio .vse-param-row:hover{transform:translateX(5px);box-shadow:-4px 0 0 var(--vs-accent),0 8px 22px -10px var(--vs-accent)}
.vs-studio .vse-remember{animation:vsfx-rise .6s cubic-bezier(.16,1,.3,1) backwards,vsfx-note 3.6s ease-in-out 1s infinite}
.vs-studio .vse-syntax-card{position:relative;transition:border-color .25s,box-shadow .3s}
.vs-studio .vse-syntax-card:hover{border-color:var(--vs-border-hi);box-shadow:0 12px 30px -14px var(--vs-accent)}
.vs-studio .vse-syntax-card::after{content:"";position:absolute;left:0;right:0;top:0;height:38%;pointer-events:none;background:linear-gradient(180deg,transparent,var(--vs-glow),transparent);animation:vsfx-scan 6s ease-in-out infinite}

/* ---- VS Code-style editor ---- */
.vs-studio .vse-studio-box{position:relative;counter-reset:vsln var(--ln,1) vscol var(--col,1);box-shadow:0 18px 50px -18px rgba(0,0,0,.45),0 0 0 1px var(--vs-border);transition:box-shadow .35s,border-color .3s}
.vs-studio .vse-studio-box:focus-within{border-color:var(--vs-accent);box-shadow:0 22px 64px -16px rgba(124,92,230,.5),0 0 0 3px var(--vs-glow)}
.vs-studio .vse-studio-box::before{content:"";position:absolute;top:0;left:0;right:0;height:2px;z-index:6;pointer-events:none;background:linear-gradient(90deg,#a974e8,#2dd4bf,#6372e5,#a974e8);background-size:300% 100%;animation:vsfx-flow 6s linear infinite}
.vs-studio .vse-studio-box::after{content:"Ln " counter(vsln) ", Col " counter(vscol) "      Пробелов: 2      UTF-8      LF";display:block;white-space:pre;padding:5px 14px;font:600 10.5px 'Cascadia Code',Consolas,monospace;letter-spacing:.2px;color:#fff;background:linear-gradient(90deg,#7c3aed,#5b6cf0 60%,#3b82f6);background-size:200% 100%;animation:vsfx-flow 14s linear infinite}
.vs-studio .vse-tabs-bar{background:linear-gradient(180deg,var(--vs-card),var(--vs-panel))}
.vs-studio .vse-file-tab{position:relative;transition:color .2s,background .2s,box-shadow .25s,transform .2s cubic-bezier(.34,1.56,.64,1)}
.vs-studio .vse-file-tab:hover{transform:translateY(-1px)}
.vs-studio .vse-file-tab::after{content:"";position:absolute;left:12px;right:12px;bottom:2px;height:2px;border-radius:2px;background:linear-gradient(90deg,var(--vs-accent),var(--vs-mint));transform:scaleX(0);transform-origin:left;transition:transform .35s cubic-bezier(.16,1,.3,1)}
.vs-studio .vse-file-tab:hover::after{transform:scaleX(.45)}
.vs-studio .vse-file-tab.active::after{transform:scaleX(1)}
.vs-studio .vse-file-tab.active .vse-file-dot{box-shadow:0 0 10px currentColor}
.vs-studio .vse-ed-wrap{overflow:hidden;transition:box-shadow .3s}
.vs-studio .vse-ed-wrap::before{content:"";position:absolute;left:0;right:0;z-index:3;pointer-events:none;height:21.45px;top:calc(14px + (var(--ln,1) - 1) * 21.45px - var(--st,0px));background:linear-gradient(90deg,transparent 0,var(--vs-glow) 42px,var(--vs-glow));border-top:1px solid var(--vs-border);border-bottom:1px solid var(--vs-border);opacity:0;transition:opacity .3s}
.vs-studio .vse-studio-box:focus-within .vse-ed-wrap::before{opacity:1}
.vs-studio .vse-ed-wrap.vsfx-typing{box-shadow:inset 0 0 0 1px var(--vs-accent),inset 0 0 46px var(--vs-glow)}
.vs-studio .vs-code-ta{caret-color:var(--vs-accent)!important}
.vs-studio .vsfx-cur{color:var(--vs-accent)!important;font-weight:700;text-shadow:0 0 10px var(--vs-accent)}
.vs-studio .vse-prev-wrap::before{content:"";position:absolute;top:0;left:0;width:100%;height:2px;z-index:4;pointer-events:none;background:linear-gradient(90deg,transparent,var(--vs-mint),transparent);animation:vsfx-run 3s ease-in-out infinite}
.vs-studio .vse-prev-wrap::after{content:"● LIVE";position:absolute;top:9px;right:10px;z-index:4;pointer-events:none;padding:3px 8px;border-radius:99px;font:800 9px Consolas,monospace;letter-spacing:.8px;color:#2dd4bf;background:rgba(11,9,22,.72);border:1px solid rgba(45,212,191,.4);animation:vsfx-blink 2.2s ease-in-out infinite}
.vs-studio .vse-prev-wrap iframe{animation:vsfx-iframe .6s cubic-bezier(.16,1,.3,1) backwards}
.vs-studio .vse-console-head span::before{content:"●";color:#2dd4bf;margin-right:7px;animation:vsfx-blink 1.8s ease-in-out infinite}
.vs-studio .vse-console-line{animation:vsfx-slide .3s ease backwards}
.vs-studio .vse-console-line.err{border-left:2px solid #fb7185;padding-left:8px;background:linear-gradient(90deg,rgba(251,113,133,.1),transparent)}

/* ---- results, hints, toast ---- */
.vs-studio .vse-result{position:relative}
.vs-studio .vse-result.ok{animation:vs-drop .25s ease,vsfx-glow-ok 2.4s ease-in-out .3s 2}
.vs-studio .vse-result.bad{animation:vsfx-shake .55s ease}
.vs-studio .vse-hint-box{animation:vsfx-rise .45s cubic-bezier(.16,1,.3,1) backwards,vsfx-glow-hint 3s ease-in-out .5s infinite}
.vs-studio .vse-hint-box>div{animation:vsfx-slide .4s cubic-bezier(.16,1,.3,1) backwards}
.vs-studio .vse-hint-box>div:nth-child(2){animation-delay:.1s}.vs-studio .vse-hint-box>div:nth-child(3){animation-delay:.2s}.vs-studio .vse-hint-box>div:nth-child(4){animation-delay:.3s}
.vs-studio .vsfx-confetti{position:absolute;width:7px;height:11px;border-radius:2px;pointer-events:none;z-index:20;animation:vsfx-confetti 1.1s cubic-bezier(.2,.8,.3,1) forwards}
.vs-studio .vse-toast{animation:vsfx-toast .5s cubic-bezier(.34,1.56,.64,1)}

@media (prefers-reduced-motion:reduce){
  .vs-studio *,.vs-studio *::before,.vs-studio *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
}
`;
    for (let i = 1; i <= 24; i++) {
      s += `.vs-studio .vse-items-grid>.vse-item-btn:nth-child(${i}){animation-delay:${i * 30}ms}\n`;
      s += `.vs-studio .vse-cats>.vse-cat-btn:nth-child(${i}){animation-delay:${i * 38}ms}\n`;
    }
    for (let i = 1; i <= 12; i++) {
      s += `.vs-studio .vse-theory-col>*:nth-child(${i}),.vs-studio .vse-practice-col>*:nth-child(${i}){animation-delay:${i * 70}ms}\n`;
      s += `.vs-studio .vse-params>.vse-param-row:nth-child(${i}){animation-delay:${i * 60}ms}\n`;
      s += `.vs-studio .vse-gsearch-drop>.vse-gsearch-item:nth-child(${i}){animation-delay:${i * 28}ms}\n`;
      s += `.vs-studio .vse-stats-3>.vse-stat-box:nth-child(${i}){animation-delay:${i * 80}ms}\n`;
    }
    return s;
  })();

  // JS-эффекты: ripple, подсветка/наклон карточек, текущая строка редактора, конфетти за успех
  function installStudioFx() {
    if (typeof document === 'undefined') return undefined;
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const RIPPLE = '.vs-btn,.vse-pill,.vse-mode-btn,.vse-cat-toggle,.vse-prog-btn,.vse-file-tab,.vse-item-btn,.vse-cat-btn,.vse-lang-btn,.vse-gsearch-item';
    const HOVER = '.vse-item-btn,.vse-cat-btn,.vs-btn';
    const own = el => !!(el && el.closest && el.closest('.vs-studio'));

    const onDown = e => {
      if (reduce || !e.target || !e.target.closest) return;
      const b = e.target.closest(RIPPLE);
      if (!b || !own(b) || b.disabled) return;
      const r = b.getBoundingClientRect();
      const d = Math.max(r.width, r.height) * 2;
      const s = document.createElement('span');
      s.className = 'vsfx-ripple';
      s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
      if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
      b.style.overflow = 'hidden';
      b.appendChild(s);
      setTimeout(() => { if (s.parentNode) s.parentNode.removeChild(s); }, 720);
    };

    const onMove = e => {
      if (!e.target || !e.target.closest) return;
      const c = e.target.closest(HOVER);
      if (!c || !own(c)) return;
      const r = c.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty('--mx', x + 'px');
      c.style.setProperty('--my', y + 'px');
      if (!reduce && c.classList.contains('vse-item-btn')) {
        c.style.setProperty('--rx', ((y / r.height - 0.5) * -8).toFixed(2) + 'deg');
        c.style.setProperty('--ry', ((x / r.width - 0.5) * 8).toFixed(2) + 'deg');
      }
    };
    const onOut = e => {
      if (!e.target || !e.target.closest) return;
      const c = e.target.closest('.vse-item-btn');
      if (c && !c.contains(e.relatedTarget)) {
        c.style.setProperty('--rx', '0deg');
        c.style.setProperty('--ry', '0deg');
      }
    };

    const syncEditor = ta => {
      if (!ta || !ta.classList || !ta.classList.contains('vs-code-ta')) return;
      const wrap = ta.closest('.vse-ed-wrap');
      if (!wrap) return;
      const box = ta.closest('.vse-studio-box');
      const pos = ta.selectionStart || 0;
      const before = ta.value.slice(0, pos);
      const ln = before.split('\n').length;
      const col = pos - before.lastIndexOf('\n');
      wrap.style.setProperty('--ln', String(ln));
      wrap.style.setProperty('--st', ta.scrollTop + 'px');
      if (box) {
        box.style.setProperty('--ln', String(ln));
        box.style.setProperty('--col', String(col));
      }
      const gut = ta.parentElement && ta.parentElement.previousElementSibling;
      if (gut) {
        const old = gut.querySelectorAll('.vsfx-cur');
        for (let i = 0; i < old.length; i++) old[i].classList.remove('vsfx-cur');
        const n = gut.children[ln - 1];
        if (n) n.classList.add('vsfx-cur');
      }
    };
    const onEdit = e => syncEditor(e.target);
    const onInput = e => {
      syncEditor(e.target);
      const wrap = e.target.closest && e.target.closest('.vse-ed-wrap');
      if (!wrap || reduce) return;
      wrap.classList.add('vsfx-typing');
      clearTimeout(wrap._vsfxT);
      wrap._vsfxT = setTimeout(() => wrap.classList.remove('vsfx-typing'), 380);
    };
    const onScroll = e => { if (e.target && e.target.classList && e.target.classList.contains('vs-code-ta')) syncEditor(e.target); };

    const burst = el => {
      if (reduce || el.getAttribute('data-vsfx-burst')) return;
      el.setAttribute('data-vsfx-burst', '1');
      const colors = ['#2dd4bf', '#a78bfa', '#fbbf24', '#fb7185', '#60a5fa'];
      for (let i = 0; i < 28; i++) {
        const p = document.createElement('i');
        p.className = 'vsfx-confetti';
        const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 130;
        p.style.cssText = 'left:50%;top:50%;background:' + colors[i % colors.length] +
          ';--dx:' + (Math.cos(a) * d).toFixed(0) + 'px;--dy:' + (Math.sin(a) * d - 30).toFixed(0) +
          'px;--rot:' + (Math.random() * 720 - 360).toFixed(0) + 'deg;animation-delay:' + (Math.random() * 0.12).toFixed(2) + 's';
        el.appendChild(p);
        setTimeout(() => { if (p.parentNode) p.parentNode.removeChild(p); }, 1400);
      }
    };
    const check = el => {
      if (!el || !el.classList || !el.classList.contains('vse-result')) return;
      if (el.classList.contains('ok')) burst(el); else el.removeAttribute('data-vsfx-burst');
    };

    const opts = true;
    document.addEventListener('pointerdown', onDown, opts);
    document.addEventListener('pointermove', onMove, opts);
    document.addEventListener('pointerout', onOut, opts);
    document.addEventListener('keyup', onEdit, opts);
    document.addEventListener('click', onEdit, opts);
    document.addEventListener('focusin', onEdit, opts);
    document.addEventListener('input', onInput, opts);
    document.addEventListener('scroll', onScroll, opts);

    let mo = null;
    const root = document.querySelector('.vs-studio');
    if (root && typeof MutationObserver !== 'undefined') {
      mo = new MutationObserver(muts => {
        for (let i = 0; i < muts.length; i++) {
          const m = muts[i];
          if (m.type === 'attributes') { check(m.target); continue; }
          for (let j = 0; j < m.addedNodes.length; j++) {
            const n = m.addedNodes[j];
            if (n.nodeType !== 1) continue;
            if (n.classList.contains('vse-result')) check(n);
            else if (n.querySelector) check(n.querySelector('.vse-result'));
          }
        }
      });
      mo.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    }

    return () => {
      document.removeEventListener('pointerdown', onDown, opts);
      document.removeEventListener('pointermove', onMove, opts);
      document.removeEventListener('pointerout', onOut, opts);
      document.removeEventListener('keyup', onEdit, opts);
      document.removeEventListener('click', onEdit, opts);
      document.removeEventListener('focusin', onEdit, opts);
      document.removeEventListener('input', onInput, opts);
      document.removeEventListener('scroll', onScroll, opts);
      if (mo) mo.disconnect();
    };
  }

  // ===== FX LAYER 2: hero-анимации, список категорий, квест-панель, уведомления =====
  const RAIN_SNIPPETS = ['<div class="card">', 'const app = () =>', 'display: grid;', 'await fetch(url)', '{ }', 'async / await', '</html>', 'flex-wrap: wrap', 'let i = 0;', '#main { }', 'return true;', 'import React', '.card:hover', 'items.map()', 'onClick()', '@media (max)', '<nav> </nav>', 'gap: 16px;', 'JSON.parse()', 'padding: 0;', 'document.query', 'z-index: 9;'];
  const HERO_CHIPS = [['{ }', '6%', '2%', '0s', '-5deg'], ['=>', '86%', '0%', '1.2s', '4deg'], ['</>', '0%', '50%', '2.1s', '-3deg'], ['#id', '92%', '46%', '.6s', '5deg'], [':hover', '10%', '90%', '1.8s', '-4deg'], ['async', '78%', '92%', '2.6s', '3deg']];
  const HeroFx = () => React.createElement(React.Fragment, null,
    React.createElement("div", { className: "vsx-orbit2" }),
    HERO_CHIPS.map(([t, l, tp, d, r], i) => React.createElement("span", { key: 'c' + i, className: "vsx-chip", style: { left: l, top: tp, '--d': d, '--r': r } }, t)),
    Array.from({ length: 12 }, (_, i) => React.createElement("i", { key: 's' + i, className: "vsx-spark", style: { left: (6 + i * 8) + '%', '--d': ((i * 0.83) % 5).toFixed(2) + 's', '--t': (4 + (i % 4) * 0.9).toFixed(1) + 's', '--x': ((i % 2 ? 1 : -1) * (8 + (i % 5) * 6)) + 'px' } }))
  );
  const HeroRain = () => React.createElement("div", { className: "vsx-rain", "aria-hidden": "true" },
    RAIN_SNIPPETS.map((t, i) => React.createElement("span", { key: i, style: { left: (2 + i * (96 / RAIN_SNIPPETS.length)) + '%', '--d': ((i * 1.37) % 7).toFixed(2) + 's', '--t': (8 + (i * 0.9) % 6).toFixed(1) + 's', '--o': (0.35 + (i % 4) * 0.15).toFixed(2) } }, t))
  );

  const VS_FX2 = `
@keyframes vsx-fall{from{transform:translateY(-110%)}to{transform:translateY(560px)}}
@keyframes vsx-bob{0%,100%{transform:translateY(0) rotate(var(--r,0deg))}50%{transform:translateY(-11px) rotate(calc(var(--r,0deg) * -1))}}
@keyframes vsx-spark{0%{opacity:0;transform:translate(0,0)}15%{opacity:.95}100%{opacity:0;transform:translate(var(--x,10px),-250px)}}
@keyframes vsx-tag{0%,34%,100%{transform:none;border-color:var(--vs-border);box-shadow:none}8%,24%{transform:translateY(-4px);border-color:var(--vs-accent);background:var(--vs-glow);box-shadow:0 10px 20px -8px var(--vs-accent)}}
@keyframes vsx-scanline{from{transform:translateY(-110%)}to{transform:translateY(300%)}}
@keyframes vsx-sweep{from{transform:translateX(-120%)}to{transform:translateX(320%)}}
@keyframes vsx-rev{to{transform:rotate(-360deg)}}
@keyframes vsx-pulse-glow{0%,100%{box-shadow:0 12px 28px rgba(0,0,0,.28),0 0 0 0 rgba(168,122,255,0)}50%{box-shadow:0 12px 28px rgba(0,0,0,.28),0 0 24px 2px rgba(168,122,255,.45)}}
@keyframes vsx-toast-in{from{opacity:0;transform:translateX(70px) scale(.92)}to{opacity:1;transform:none}}
@keyframes vsx-toast-out{to{opacity:0;transform:translateX(46px) scale(.95)}}
@keyframes vsx-bar{to{transform:scaleX(0)}}
@keyframes vsx-key{0%,70%,100%{transform:none;border-bottom-width:2px}78%,88%{transform:translateY(2px);border-bottom-width:1px;color:var(--vs-mint)}}
@keyframes vsx-term{0%{opacity:0;transform:translateX(-10px)}8%,100%{opacity:1;transform:none}}
@keyframes vsx-grid{to{background-position:0 28px}}

/* ---- hero: code rain, chips, sparks ---- */
.vs-studio .vsx-rain{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,rgba(0,0,0,.28),#000 58%);mask-image:linear-gradient(90deg,rgba(0,0,0,.28),#000 58%)}
.vs-studio .vsx-rain span{position:absolute;top:0;writing-mode:vertical-rl;text-orientation:upright;white-space:nowrap;font:700 11px Consolas,monospace;letter-spacing:3px;background:linear-gradient(180deg,transparent,var(--vs-accent) 68%,var(--vs-mint));-webkit-background-clip:text;background-clip:text;color:transparent;opacity:var(--o,.5);transform:translateY(-110%);animation:vsx-fall var(--t,9s) linear var(--d,0s) infinite}
.vs-studio .vsx-chip{position:absolute;z-index:4;padding:5px 10px;border-radius:10px;font:800 11px Consolas,monospace;color:var(--vs-accent);background:var(--vs-panel);border:1px solid var(--vs-border-hi);box-shadow:0 8px 20px rgba(0,0,0,.28),0 0 16px -4px var(--vs-accent);animation:vsx-bob 6s ease-in-out var(--d,0s) infinite}
.vs-studio .vsx-spark{position:absolute;bottom:-6px;z-index:3;width:4px;height:4px;border-radius:50%;background:var(--vs-mint);box-shadow:0 0 10px var(--vs-mint);opacity:0;animation:vsx-spark var(--t,5s) ease-in var(--d,0s) infinite}
.vs-studio .vsx-orbit2{position:absolute;width:300px;height:300px;left:18%;top:-22px;border:1px dotted var(--vs-border-hi);border-radius:50%;opacity:.7;animation:vsx-rev 40s linear infinite}
.vs-studio .vsx-orbit2::before{content:"";position:absolute;top:50%;right:-4px;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:#fbbf24;box-shadow:0 0 14px #fbbf24}
.vs-studio .vse-win-body{position:relative;overflow:hidden}
.vs-studio .vse-win-body::after{content:"";position:absolute;left:0;right:0;top:0;height:28px;pointer-events:none;background:linear-gradient(180deg,transparent,var(--vs-glow),transparent);animation:vsx-scanline 3.6s ease-in-out infinite}
.vs-studio .vse-demo-p{position:relative;overflow:hidden}
.vs-studio .vse-demo-p::after{content:"";position:absolute;top:0;bottom:0;width:30%;background:linear-gradient(90deg,transparent,var(--vs-accent),transparent);opacity:.6;animation:vsx-sweep 2.6s ease-in-out infinite}
.vs-studio .vse-demo-grid b{transition:none;animation:vsx-tag 4.8s ease-in-out infinite}
.vs-studio .vse-demo-grid b:nth-child(2){animation-delay:1.6s}.vs-studio .vse-demo-grid b:nth-child(3){animation-delay:3.2s}
.vs-studio .vse-code-pill{animation:vse-float-b 6s ease-in-out infinite,vsx-pulse-glow 3.4s ease-in-out infinite}
.vs-studio .vse-code-lines code{color:#efe6ff;text-shadow:0 0 14px rgba(184,140,255,.85)}
.vs-studio.theme-light .vse-code-lines code{color:#4c2fb3;text-shadow:none}
.vs-studio .vse-code-tag{animation:vsfx-btn-glow 2.6s ease-in-out infinite}
.vs-studio .vse-status-ic{position:relative}
.vs-studio .vse-status-ic::after{content:"";position:absolute;inset:-4px;border-radius:13px;border:2px solid var(--vs-mint);opacity:0;animation:vsfx-ring 2.4s ease-out infinite}
.vs-studio .vse-mini-badge{box-shadow:0 0 18px -4px var(--vs-accent)}

/* ---- categories list: roomy rows with language chip ---- */
.vs-studio .vse-browser{grid-template-columns:300px minmax(0,1fr)}
.vs-studio .vse-cats{gap:9px;padding:14px 12px;max-height:540px}
.vs-studio .vse-items-pane{max-height:540px}
.vs-studio .vse-cat-btn{flex-direction:row;align-items:center;gap:12px;padding:12px 14px;border-radius:15px;border:1px solid var(--vs-border);background:var(--vs-bg-deep);color:var(--vs-text)}
.vs-studio .vse-cat-btn:hover{transform:translateX(3px);background:var(--vs-panel);border-color:var(--vs-border-hi)}
.vs-studio .vse-cat-btn.active{transform:none;border-color:var(--cat-color);background:linear-gradient(100deg,color-mix(in srgb,var(--cat-color) 16%,var(--vs-panel)),var(--vs-panel));box-shadow:0 10px 26px -12px var(--cat-color)}
.vs-studio .vsx-cat-ic{position:relative;flex-shrink:0;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;font:800 10.5px Consolas,monospace;letter-spacing:.4px;color:var(--cat-color);background:color-mix(in srgb,var(--cat-color) 15%,transparent);border:1px solid color-mix(in srgb,var(--cat-color) 40%,transparent);transition:transform .3s cubic-bezier(.34,1.56,.64,1),box-shadow .3s}
.vs-studio .vse-cat-btn:hover .vsx-cat-ic,.vs-studio .vse-cat-btn.active .vsx-cat-ic{transform:scale(1.08) rotate(-4deg);box-shadow:0 0 18px -2px var(--cat-color)}
.vs-studio .vsx-cat-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:7px}
.vs-studio .vsx-cat-name{font-size:12.5px;font-weight:700;line-height:1.35;color:var(--vs-text);white-space:normal}
.vs-studio .vsx-cat-sub{font-size:10.5px;font-weight:600;color:var(--vs-text-dim)}
.vs-studio .vse-cat-btn b{padding:4px 9px;border-radius:9px;font-size:10.5px;background:var(--vs-panel);border:1px solid var(--vs-border)}
.vs-studio .vse-cat-btn b.full{color:var(--vs-mint);border-color:rgba(45,212,191,.5);background:rgba(45,212,191,.12)}
.vs-studio .vse-cat-prog{height:4px}

/* ---- practice column: lesson quest panel ---- */
.vs-studio .vsx-quest{position:relative;overflow:hidden;flex:1 1 auto;min-height:210px;display:flex;flex-direction:column;gap:14px;padding:16px 18px;border:1px solid var(--vs-border);border-radius:16px;background:linear-gradient(165deg,var(--vs-glow),transparent 65%),var(--vs-bg-deep)}
.vs-studio .vsx-quest::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;background-image:linear-gradient(var(--vs-border) 1px,transparent 1px),linear-gradient(90deg,var(--vs-border) 1px,transparent 1px);background-size:28px 28px;-webkit-mask-image:linear-gradient(180deg,transparent,#000 85%);mask-image:linear-gradient(180deg,transparent,#000 85%);animation:vsx-grid 3s linear infinite}
.vs-studio .vsx-quest>*{position:relative;z-index:1}
.vs-studio .vsx-quest-head{display:flex;align-items:center;justify-content:space-between;gap:10px}
.vs-studio .vsx-quest-title{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;font-weight:800;color:var(--vs-text)}
.vs-studio .vsx-quest-title svg{color:var(--vs-accent)}
.vs-studio .vsx-xp{display:inline-flex;align-items:center;gap:5px;padding:4px 11px;border-radius:99px;font-size:11px;font-weight:800;color:#fbbf24;background:rgba(251,191,36,.12);border:1px solid rgba(251,191,36,.42);animation:vsfx-glow-hint 3s ease-in-out infinite}
.vs-studio .vsx-steps{display:flex;flex-direction:column;gap:6px}
.vs-studio .vsx-step{display:flex;align-items:center;gap:11px;padding:8px 11px;border-radius:11px;font-size:12.5px;color:var(--vs-text-dim);border:1px solid transparent;background:var(--vs-panel);transition:color .3s,border-color .3s,background .3s;animation:vsfx-slide .5s cubic-bezier(.16,1,.3,1) backwards;animation-delay:calc(var(--i,0) * 100ms)}
.vs-studio .vsx-step-dot{flex-shrink:0;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font:800 10px Consolas,monospace;border:1.5px solid var(--vs-border-hi);color:var(--vs-text-dim);transition:background .3s,border-color .3s,color .3s}
.vs-studio .vsx-step.done{color:var(--vs-text);border-color:rgba(45,212,191,.35);background:rgba(45,212,191,.08)}
.vs-studio .vsx-step.done .vsx-step-dot{background:var(--vs-mint);border-color:var(--vs-mint);color:#07261f;animation:vsfx-pip .5s cubic-bezier(.34,1.56,.64,1)}
.vs-studio .vsx-keys{display:flex;flex-wrap:wrap;gap:8px 16px;font-size:11.5px;color:var(--vs-text-dim)}
.vs-studio .vsx-keys span{display:inline-flex;align-items:center;gap:5px}
.vs-studio .vsx-keys kbd{font:700 10.5px Consolas,monospace;padding:3px 7px;border-radius:6px;border:1px solid var(--vs-border-hi);border-bottom-width:2px;background:var(--vs-panel);color:var(--vs-accent);animation:vsx-key 4.5s ease-in-out infinite}
.vs-studio .vsx-keys span:nth-child(2) kbd{animation-delay:1.5s}.vs-studio .vsx-keys span:nth-child(3) kbd{animation-delay:3s}
.vs-studio .vsx-master{display:flex;align-items:center;gap:10px;font-size:11.5px;font-weight:700;color:var(--vs-text-dim)}
.vs-studio .vsx-master div{flex:1;display:flex;gap:5px}
.vs-studio .vsx-master i{flex:1;height:6px;border-radius:4px;background:var(--vs-border);transition:background .3s}
.vs-studio .vsx-master i.on{background:linear-gradient(90deg,var(--vs-mint),var(--vs-accent));box-shadow:0 0 10px rgba(45,212,191,.5)}

/* ---- toast: top-right glass card with countdown ---- */
.vs-studio .vse-toast{top:22px;right:22px;bottom:auto;left:auto;transform:none;min-width:230px;max-width:340px;padding:12px 18px 15px 12px;gap:12px;border-radius:16px;overflow:hidden;pointer-events:none;background:linear-gradient(135deg,var(--vs-panel),var(--vs-card));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 20px 48px rgba(0,0,0,.42),0 0 0 1px var(--vs-border-hi);animation:vsx-toast-in .55s cubic-bezier(.34,1.4,.64,1) both,vsx-toast-out .4s cubic-bezier(.5,0,.75,0) 2.1s forwards}
.vs-studio .vse-toast-ic{flex-shrink:0;width:34px;height:34px;border-radius:11px;display:grid;place-items:center;color:var(--vs-mint);background:rgba(45,212,191,.16);animation:vsfx-pip .6s .15s cubic-bezier(.34,1.56,.64,1) backwards}
.vs-studio .vse-toast.xp .vse-toast-ic{color:#fbbf24;background:rgba(251,191,36,.18)}
.vs-studio .vse-toast-body small{display:block;font-size:9.5px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--vs-text-dim)}
.vs-studio .vse-toast-body b{display:block;font-size:13.5px;font-weight:800;color:var(--vs-text);line-height:1.3}
.vs-studio .vse-toast-bar{position:absolute;left:0;bottom:0;width:100%;height:3px;transform-origin:left;background:linear-gradient(90deg,var(--vs-mint),var(--vs-accent));animation:vsx-bar 2.5s linear forwards}
.vs-studio .vse-toast.xp .vse-toast-bar{background:linear-gradient(90deg,#fbbf24,#fb7185)}
@media(max-width:540px){.vs-studio .vse-toast{top:12px;left:12px;right:12px;max-width:none}}
@media(max-width:820px){.vs-studio .vse-browser{grid-template-columns:1fr}.vs-studio .vse-cat-btn{min-width:230px}.vs-studio .vse-cats{max-height:none}}
@media (prefers-reduced-motion:reduce){.vs-studio .vsx-rain,.vs-studio .vsx-spark{display:none}}
`;

  // ===== FX LAYER 3: блок теории урока (конспект, синтаксис-редактор, параметры, заметка) =====
  const VSX_PALETTE = ['#8bc0f0', '#5eead4', '#fbbf24', '#c4a1ff', '#fb7185', '#60a5fa'];

  function vsxRich(text) {
    const s = String(text || '');
    const re = /(`[^`]+`|<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s[^<>]*)?>(?:[–-]<\/?[a-zA-Z][a-zA-Z0-9-]*>)?|\b[a-zA-Z_$][\w$]*\(\))/g;
    const out = [];
    let last = 0, m, k = 0;
    while ((m = re.exec(s))) {
      if (m.index > last) out.push(s.slice(last, m.index));
      out.push(React.createElement('code', { key: 'k' + k++, className: 'vsx-ic' }, m[0].replace(/^`|`$/g, '')));
      last = m.index + m[0].length;
    }
    if (last < s.length) out.push(s.slice(last));
    return out;
  }

  const TheoryDef = ({ text }) => {
    const h = React.createElement;
    const sentences = String(text || '').split(/(?<=[.!?])\s+/).filter(Boolean);
    const lead = sentences[0] || '';
    const rest = [];
    for (let i = 1; i < sentences.length; i += 2) rest.push(sentences.slice(i, i + 2).join(' '));
    return h('div', { className: 'vsx-def' },
      lead && h('p', { className: 'vsx-lead' }, vsxRich(lead)),
      rest.map((p, i) => h('p', { key: i, className: 'vsx-p' }, vsxRich(p)))
    );
  };

  const SyntaxCard = ({ lesson, ui, tab, setTab, copied, onCopy, onCopyLine }) => {
    const h = React.createElement;
    const lang = lesson.lang || 'html';
    const code = String(lesson.syntax || '').replace(/\s+$/, '');
    const rows = code.split('\n');
    const canRun = lang === 'html' && /<[a-z]/i.test(code);
    const cur = canRun && tab === 'result' ? 'result' : 'code';
    const fc = lang === 'css' ? '#38bdf8' : lang === 'js' ? '#eab308' : '#f97316';
    const file = lang === 'css' ? 'style.css' : lang === 'js' ? 'script.js' : 'index.html';
    const srcDoc = '<!doctype html><meta charset="utf-8"><body style="margin:14px;font-family:Segoe UI,sans-serif;color:#201836;background:#ffffff;line-height:1.5">' + code + '</body>';
    return h('div', { className: 'vsx-code-card', 'data-vsx': 'syn', style: { '--fc': fc } },
      h('div', { className: 'vsx-code-top' },
        h('span', { className: 'vsx-dots' }, h('i', null), h('i', null), h('i', null)),
        h('span', { className: 'vsx-file' }, file),
        canRun && h('div', { className: 'vsx-code-tabs' },
          h('button', { type: 'button', className: 'vsx-tab ' + (cur === 'code' ? 'active' : ''), onClick: () => setTab('code') }, ui('Код', 'Code', 'Код')),
          h('button', { type: 'button', className: 'vsx-tab ' + (cur === 'result' ? 'active' : ''), onClick: () => setTab('result') }, ui('Результат', 'Result', 'Натижа'))
        ),
        h('button', { type: 'button', className: 'vs-btn vs-btn-sm vsx-copy', onClick: onCopy },
          h(SIcon, { name: copied ? 'check' : 'copy', size: 12 }), copied ? ui('Готово', 'Copied', 'Тайёр') : ui('Копировать', 'Copy', 'Нусха'))
      ),
      cur === 'code'
        ? h('div', { className: 'vsx-code' },
            rows.map((r, i) => h('div', { key: i, className: 'vsx-row', style: { '--i': i }, title: ui('Клик — скопировать строку', 'Click to copy the line', 'Босинг — қаторни нусхалаш'), onClick: () => onCopyLine(r) },
              h('span', { className: 'vsx-ln' }, i + 1),
              h('span', { className: 'vsx-lc', dangerouslySetInnerHTML: { __html: tokenizeCode(r, lang) || '&nbsp;' } })
            )))
        : h('div', { className: 'vsx-result' }, h('iframe', { title: 'result', sandbox: '', srcDoc })),
      h('div', { className: 'vsx-code-foot' },
        h('span', null, `${rows.length} ${ui('строк', 'lines', 'қатор')}`),
        h('span', null, 'UTF-8'),
        h('span', { className: 'vsx-hint' }, cur === 'code' ? ui('клик по строке — копировать', 'click a line to copy', 'қаторни босинг — нусха') : ui('так код выглядит в браузере', 'how it looks in a browser', 'браузерда шундай кўринади'))
      )
    );
  };

  const ParamsList = ({ params, ui }) => {
    const h = React.createElement;
    return h('div', { className: 'vsx-params', 'data-vsx': 'par' },
      h('div', { className: 'vsx-label', style: { '--lc': '#fbbf24', '--lc-bg': 'rgba(251,191,36,.14)' } },
        h('span', null, h(SIcon, { name: 'target', size: 13 })), ui('Параметры и значения', 'Parameters & values', 'Параметрлар ва қийматлар'),
        h('em', { className: 'vsx-count' }, params.length)),
      params.map(([k, desc], i) => h('div', { key: i, className: 'vsx-param', style: { '--pc': VSX_PALETTE[i % VSX_PALETTE.length], '--i': i } },
        h('span', { className: 'vsx-pn' }, String(i + 1).padStart(2, '0')),
        h('div', null,
          h('code', { className: 'vsx-pk' }, k),
          h('div', { className: 'vsx-pd' }, vsxRich(desc))
        )
      ))
    );
  };

  const NoteCard = ({ text, ui }) => {
    const h = React.createElement;
    return h('div', { className: 'vsx-note', 'data-vsx': 'rem' },
      h('span', { className: 'vsx-note-ic' }, h(SIcon, { name: 'bulb', size: 17 })),
      h('div', { className: 'vsx-note-t' }, ui('Важно запомнить', 'Remember this', 'Муҳим қоида')),
      h('div', { className: 'vsx-note-b' }, vsxRich(text))
    );
  };

  const VS_FX3 = `
/* ---- lesson header ---- */
.vs-studio .vse-lesson-head{position:relative;overflow:hidden;padding:22px 26px;gap:18px}
.vs-studio .vse-lesson-head::before{content:"";position:absolute;right:-70px;top:-90px;width:280px;height:280px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,var(--vs-glow),transparent 68%);filter:blur(8px);animation:vsfx-aurora 14s ease-in-out infinite alternate}
.vs-studio .vse-lesson-head>*{position:relative}
.vs-studio .vse-emblem{width:66px;height:66px;border-radius:20px;font-size:17px;letter-spacing:.5px;box-shadow:0 14px 32px -8px rgba(132,90,224,.6),inset 0 1px 0 rgba(255,255,255,.35)}
.vs-studio .vse-lesson-title{font-family:'Cascadia Code',Consolas,'Segoe UI',monospace;background:linear-gradient(100deg,var(--vs-text) 25%,var(--vs-accent) 52%,var(--vs-text) 80%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:vsfx-slide .6s .08s cubic-bezier(.16,1,.3,1) backwards,vsfx-flow 9s linear infinite}
.vs-studio .vse-lesson-en{display:inline-flex;align-items:center;gap:8px;margin-top:7px;font-size:11.5px;font-weight:600}
.vs-studio .vse-lesson-en::before{content:"EN";padding:2px 6px;border-radius:6px;font:800 9px Consolas,monospace;letter-spacing:.8px;color:var(--vs-accent);background:var(--vs-glow);border:1px solid var(--vs-border-hi)}
.vs-studio .vse-badge.pos{background:var(--vs-bg-deep);border:1px solid var(--vs-border);color:var(--vs-text-dim)}

/* ---- theory column ---- */
.vs-studio .vse-theory-col{padding:24px;gap:18px}
.vs-studio .vse-sec-head{align-items:flex-start;flex-wrap:wrap}
.vs-studio .vse-sec-left{align-items:flex-start;flex:1;min-width:0}
.vs-studio .vse-sec-left>div{min-width:0}
.vs-studio .vse-sec-left b{font-size:15px;letter-spacing:-.2px}
.vs-studio .vsx-pills{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}
.vs-studio .vsx-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:99px;border:1px solid var(--vs-border);background:var(--vs-panel);font-size:10.5px;font-weight:700;color:var(--vs-text-dim);transition:transform .2s cubic-bezier(.34,1.56,.64,1),color .2s,border-color .2s,box-shadow .2s}
.vs-studio .vsx-pill i{width:6px;height:6px;border-radius:50%;background:var(--pc);box-shadow:0 0 8px var(--pc)}
.vs-studio .vsx-pill:hover{transform:translateY(-2px);color:var(--vs-text);border-color:var(--pc);box-shadow:0 8px 18px -10px var(--pc)}
.vs-studio .vsx-label{display:flex;align-items:center;gap:9px;font-size:10.5px;font-weight:800;letter-spacing:1.3px;text-transform:uppercase;color:var(--vs-text-dim)}
.vs-studio .vsx-label>span{display:grid;place-items:center;width:24px;height:24px;border-radius:8px;color:var(--lc,var(--vs-accent));background:var(--lc-bg,var(--vs-glow))}
.vs-studio .vsx-label::after{content:"";flex:1;order:2;height:1px;background:linear-gradient(90deg,var(--vs-border-hi),transparent)}
.vs-studio .vsx-count{order:3;font-style:normal;padding:2px 8px;border-radius:99px;font-size:10px;color:var(--lc);background:var(--lc-bg)}

/* definition */
.vs-studio .vsx-def{position:relative;overflow:hidden;padding:18px 20px 18px 24px;border:1px solid var(--vs-border);border-radius:16px;background:linear-gradient(150deg,var(--vs-glow),transparent 62%),var(--vs-panel);transition:border-color .25s,box-shadow .3s}
.vs-studio .vsx-def:hover{border-color:var(--vs-border-hi);box-shadow:0 14px 34px -16px var(--vs-accent)}
.vs-studio .vsx-def::before{content:"";position:absolute;left:0;top:16px;bottom:16px;width:3px;border-radius:3px;background:linear-gradient(180deg,var(--vs-accent),var(--vs-mint))}
.vs-studio .vsx-lead{margin:0 0 11px;font-size:15px;font-weight:700;line-height:1.55;color:var(--vs-text)}
.vs-studio .vsx-p{margin:0 0 9px;font-size:13px;line-height:1.82;color:var(--vs-text-dim)}
.vs-studio .vsx-def>p:last-child{margin-bottom:0}
.vs-studio .vsx-ic{display:inline-block;font:700 .88em 'Cascadia Code',Consolas,monospace;padding:1px 7px;border-radius:7px;color:var(--vs-accent);background:var(--vs-glow);border:1px solid var(--vs-border);white-space:nowrap;vertical-align:baseline}

/* syntax editor card */
.vs-studio .vsx-code-card{position:relative;overflow:hidden;border:1px solid var(--vs-border);border-radius:16px;background:var(--vs-bg-deep);box-shadow:0 16px 38px -20px rgba(0,0,0,.7);transition:border-color .25s,box-shadow .3s}
.vs-studio .vsx-code-card:hover{border-color:var(--vs-border-hi);box-shadow:0 18px 44px -18px var(--vs-accent)}
.vs-studio .vsx-code-card::before{content:"";position:absolute;top:0;left:0;right:0;height:2px;z-index:2;background:linear-gradient(90deg,var(--fc),var(--vs-accent),var(--vs-mint),var(--fc));background-size:300% 100%;animation:vsfx-flow 6s linear infinite}
.vs-studio .vsx-code-top{display:flex;align-items:center;gap:10px;height:44px;padding:0 10px 0 14px;background:var(--vs-card);border-bottom:1px solid var(--vs-border)}
.vs-studio .vsx-dots{display:flex;gap:6px}
.vs-studio .vsx-dots i{width:10px;height:10px;border-radius:50%;background:#fb7185}
.vs-studio .vsx-dots i:nth-child(2){background:#fbbf24}.vs-studio .vsx-dots i:nth-child(3){background:#34d399}
.vs-studio .vsx-file{display:inline-flex;align-items:center;gap:7px;height:100%;margin-left:6px;padding:0 12px;font:700 11.5px 'Cascadia Code',Consolas,monospace;color:var(--vs-text);border-bottom:2px solid var(--fc)}
.vs-studio .vsx-file::before{content:"";width:8px;height:8px;border-radius:2px;background:var(--fc);box-shadow:0 0 10px var(--fc)}
.vs-studio .vsx-code-tabs{display:inline-flex;gap:2px;margin-left:auto;padding:3px;border-radius:10px;background:var(--vs-bg-deep)}
.vs-studio .vsx-tab{padding:4px 11px;border-radius:7px;font-size:10.5px;font-weight:800;color:var(--vs-text-dim);transition:background .25s,color .25s}
.vs-studio .vsx-tab.active{background:linear-gradient(135deg,#b578eb,#5f7ce6);color:#fff;box-shadow:0 4px 12px -4px rgba(132,90,224,.7)}
.vs-studio .vsx-code-tabs+.vsx-copy,.vs-studio .vsx-file+.vsx-copy{margin-left:auto}
.vs-studio .vsx-code{padding:12px 0;font:12.5px/1.8 'Cascadia Code',Consolas,monospace;overflow-x:auto}
.vs-studio .vsx-row{display:flex;min-width:max-content;padding-right:16px;cursor:copy;transition:background .15s;animation:vsfx-slide .45s cubic-bezier(.16,1,.3,1) backwards;animation-delay:calc(var(--i,0) * 70ms)}
.vs-studio .vsx-row:hover{background:var(--vs-glow)}
.vs-studio .vsx-row:hover .vsx-ln{color:var(--vs-accent)}
.vs-studio .vsx-ln{flex:0 0 42px;padding-right:14px;text-align:right;color:var(--vs-text-dim);opacity:.55;user-select:none;transition:color .15s,opacity .15s}
.vs-studio .vsx-row:hover .vsx-ln{opacity:1}
.vs-studio .vsx-lc{white-space:pre;color:var(--vs-text)}
.vs-studio .vsx-result iframe{display:block;width:100%;height:170px;border:0;background:#fff;animation:vsfx-iframe .5s cubic-bezier(.16,1,.3,1) backwards}
.vs-studio .vsx-code-foot{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;padding:7px 14px;border-top:1px solid var(--vs-border);background:var(--vs-card);font-size:10.5px;font-weight:700;color:var(--vs-text-dim)}
.vs-studio .vsx-hint{margin-left:auto;color:var(--vs-accent)}

/* parameters */
.vs-studio .vsx-params{display:flex;flex-direction:column;gap:9px}
.vs-studio .vsx-param{display:grid;grid-template-columns:36px minmax(0,1fr);gap:13px;align-items:start;padding:12px 14px;border:1px solid var(--vs-border);border-radius:14px;background:var(--vs-panel);transition:transform .25s cubic-bezier(.16,1,.3,1),border-color .2s,box-shadow .25s;animation:vsfx-slide .45s cubic-bezier(.16,1,.3,1) backwards;animation-delay:calc(var(--i,0) * 80ms)}
.vs-studio .vsx-param:hover{transform:translateX(4px);border-color:var(--pc);box-shadow:-3px 0 0 var(--pc),0 12px 26px -14px var(--pc)}
.vs-studio .vsx-pn{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;font:800 11px Consolas,monospace;color:var(--pc);background:rgba(255,255,255,.04);border:1px solid var(--pc)}
.vs-studio .vsx-pk{display:block;margin-bottom:4px;font:700 12.5px 'Cascadia Code',Consolas,monospace;color:var(--pc);word-break:break-word}
.vs-studio .vsx-pd{font-size:12.5px;line-height:1.62;color:var(--vs-text-dim)}

/* remember note */
.vs-studio .vsx-note{position:relative;padding:16px 18px 16px 66px;border-radius:16px;border:1px solid transparent;background:linear-gradient(var(--vs-panel),var(--vs-panel)) padding-box,linear-gradient(120deg,var(--vs-accent),var(--vs-mint),#fbbf24,var(--vs-accent)) border-box;background-size:auto,300% 100%;animation:vsfx-rise .6s cubic-bezier(.16,1,.3,1) backwards,vsfx-flow 9s linear infinite,vsfx-note 3.6s ease-in-out 1s infinite}
.vs-studio .vsx-note-ic{position:absolute;left:16px;top:16px;width:36px;height:36px;border-radius:12px;display:grid;place-items:center;color:#fbbf24;background:rgba(251,191,36,.16);box-shadow:0 0 20px -4px #fbbf24;animation:vsx-bob 4s ease-in-out infinite}
.vs-studio .vsx-note-t{margin-bottom:5px;font-size:10.5px;font-weight:800;letter-spacing:1.3px;text-transform:uppercase;color:#fbbf24}
.vs-studio .vsx-note-b{font-size:13px;line-height:1.72;color:var(--vs-text)}

@media(max-width:620px){
  .vs-studio .vse-lesson-head{padding:16px}
  .vs-studio .vse-lesson-id,.vs-studio .vse-badges{width:100%}
  .vs-studio .vse-theory-col{padding:16px}
  .vs-studio .vsx-note{padding-left:58px}
  .vs-studio .vsx-hint{margin-left:0}
}
`;

  // ===== FX LAYER 4: профиль-карточка, живой квест, терминал, светлая тема, фиксы списков =====
  const CountUp = ({ value, ms = 900 }) => {
    const [v, setV] = useState(0);
    const prev = useRef(0);
    useEffect(() => {
      const to = Number(value) || 0, from = prev.current;
      prev.current = to;
      const calm = typeof window === 'undefined' || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (from === to || calm || typeof requestAnimationFrame === 'undefined') { setV(to); return undefined; }
      let raf = 0;
      const t0 = performance.now();
      const tick = now => {
        const p = Math.min(1, (now - t0) / ms);
        setV(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, [value]);
    return React.createElement(React.Fragment, null, v);
  };

  const ProfileCard = ({ name, xp, lvl, lvlPct, completed, total, streak, ui }) => {
    const h = React.createElement;
    const [w, setW] = useState(0);
    useEffect(() => { const t = setTimeout(() => setW(lvlPct), 140); return () => clearTimeout(t); }, [lvlPct]);
    const left = 500 - (xp % 500);
    const mPct = Math.round((completed / Math.max(1, total)) * 100);
    const flame = h('svg', { viewBox: '0 0 24 24', width: 20, height: 20, className: 'vsx-flame', 'aria-hidden': 'true' },
      h('path', { d: 'M12 2s5 4.5 5 9.5a5 5 0 0 1-10 0c0-1.7.8-3 1.6-4C9 9 10 10 10.5 10 11 7 10 4.5 12 2z', fill: 'currentColor' }));
    const stat = (sc, icon, val, label, tag) => h('div', { className: 'vsx-stat', style: { '--sc': sc } },
      h('span', { className: 'vsx-stat-ic' }, icon),
      h('div', { className: 'vsx-stat-t' }, h('b', null, h(CountUp, { value: val })), h('span', null, label)),
      tag ? h('em', null, tag) : null);
    return h('div', { className: 'vsx-pc' },
      h('div', { className: 'vsx-pc-top' },
        h('div', { className: 'vsx-pc-user' },
          h('div', { className: 'vsx-av' },
            h('span', { className: 'vsx-av-in' }, (name || 'U')[0].toUpperCase()),
            h('span', { className: 'vsx-lvl' }, 'LVL ' + lvl)),
          h('div', { className: 'vsx-pc-name' },
            h('strong', null, name || ui('Ученик', 'Student', 'Ўқувчи')),
            h('span', null, `${ui('Уровень', 'Level', 'Даража')} ${lvl} · ${xp % 500} / 500 XP`))),
        h('div', { className: 'vsx-pc-next' }, h(SIcon, { name: 'bolt', size: 13 }), `${ui('До уровня', 'To level', 'Даражагача')} ${lvl + 1}: `, h('b', null, left + ' XP'))),
      h('div', { className: 'vsx-pc-stats' },
        stat('#fbbf24', h(SIcon, { name: 'bolt', size: 18 }), xp, ui('Всего XP', 'Total XP', 'Жами XP')),
        stat('#2dd4bf', h(SIcon, { name: 'check', size: 18 }), completed, `${ui('Освоено из', 'Mastered of', 'Ўзлаштирилди')} ${total}`, mPct + '%'),
        stat('#fb7185', flame, streak, ui('Серия', 'Streak', 'Серия'))),
      h('div', { className: 'vsx-pc-bar' },
        h('div', { className: 'vsx-pc-labels' }, h('span', null, ui('Ур. ', 'Lv ', 'Д. ') + lvl), h('span', null, ui('Ур. ', 'Lv ', 'Д. ') + (lvl + 1))),
        h('div', { className: 'vsx-pc-track' },
          h('div', { className: 'vsx-pc-fill', style: { width: w + '%' } },
            h('span', { className: 'vsx-pc-knob' }, h('em', { className: 'vsx-pc-pct' }, lvlPct + '%'))))));
  };

  const VS_FX4 = `
@keyframes vsx-wave{0%,100%{transform:scaleY(.22)}50%{transform:scaleY(1)}}
@keyframes vsx-spin{to{transform:rotate(360deg)}}
@keyframes vsx-flame{0%,100%{transform:scale(1) rotate(-3deg)}50%{transform:scale(1.1,1.22) rotate(3deg)}}
@keyframes vsx-knob{0%,100%{box-shadow:0 0 0 0 rgba(45,212,191,.55)}50%{box-shadow:0 0 0 9px rgba(45,212,191,0)}}
@keyframes vsx-draw{from{stroke-dashoffset:30}to{stroke-dashoffset:0}}
@keyframes vsx-attn{0%,100%{box-shadow:0 0 0 0 rgba(168,122,255,.75)}50%{box-shadow:0 0 0 14px rgba(168,122,255,0)}}
@keyframes vsx-win{from{opacity:0;transform:scale(.9) translateY(8px)}to{opacity:1;transform:none}}

/* ---- list fixes: rows never shrink, single check badge ---- */
.vs-studio .vse-cats{align-content:flex-start;scrollbar-width:thin;scrollbar-color:var(--vs-border-hi) transparent}
.vs-studio .vse-cat-btn{flex:0 0 auto}
.vs-studio .vse-items-grid>.vse-item-btn{flex:0 0 auto}
.vs-studio .vse-item-btn>div:first-child{align-items:center}
.vs-studio .vsx-done{flex-shrink:0;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;color:var(--vs-mint);background:rgba(45,212,191,.14);border:1px solid rgba(45,212,191,.55);box-shadow:0 0 12px -2px rgba(45,212,191,.6);animation:vsfx-pip .55s cubic-bezier(.34,1.56,.64,1)}
.vs-studio .vse-item-btn .vse-dot{flex-shrink:0;margin-right:6px}

/* ---- light theme: preview / terminal / badges ---- */
.vs-studio.theme-light .vse-prev-wrap{background:linear-gradient(180deg,#ffffff,#f3eeff)}
.vs-studio.theme-light .vse-prev-wrap::after{background:rgba(255,255,255,.92);color:#0d9488;border-color:rgba(13,148,136,.45)}
.vs-studio.theme-light .vse-studio-box{box-shadow:0 18px 44px -20px rgba(68,42,126,.28),0 0 0 1px var(--vs-border)}
.vs-studio.theme-light .vsx-quest{background:linear-gradient(165deg,var(--vs-glow),transparent 65%),var(--vs-panel)}

/* ---- quest steps are real navigation ---- */
.vs-studio .vsx-quest-head{flex-wrap:wrap}
.vs-studio .vsx-qbar{height:5px;border-radius:5px;background:var(--vs-border);overflow:hidden}
.vs-studio .vsx-qbar i{display:block;width:var(--w,0%);height:100%;border-radius:5px;background:linear-gradient(90deg,var(--vs-accent),var(--vs-mint));transition:width .7s cubic-bezier(.16,1,.3,1)}
.vs-studio .vsx-step{width:100%;text-align:left;cursor:pointer;border:1px solid transparent;justify-content:flex-start}
.vs-studio .vsx-step:hover{transform:translateX(3px);border-color:var(--vs-border-hi)}
.vs-studio .vsx-step.current{color:var(--vs-text);border-color:var(--vs-accent);background:var(--vs-glow);box-shadow:0 10px 22px -14px var(--vs-accent)}
.vs-studio .vsx-step.current .vsx-step-dot{border-color:var(--vs-accent);color:var(--vs-accent);animation:vsfx-btn-glow 2.4s ease-in-out infinite}
.vs-studio .vsx-step.bad{border-color:rgba(251,113,133,.55);background:rgba(251,113,133,.08);color:var(--vs-text)}
.vs-studio .vsx-step.bad .vsx-step-dot{background:var(--vs-rose);border-color:var(--vs-rose);color:#fff}
.vs-studio .vsx-step-tag{margin-left:auto;flex-shrink:0;font-size:9.5px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:var(--vs-text-dim)}
.vs-studio .vsx-step.done .vsx-step-tag{color:var(--vs-mint)}
.vs-studio .vsx-step.current .vsx-step-tag{color:var(--vs-accent)}
.vs-studio .vsx-step.bad .vsx-step-tag{color:var(--vs-rose)}
.vs-studio .vsx-quest.complete{border-color:rgba(45,212,191,.6);box-shadow:0 0 36px -12px rgba(45,212,191,.55)}
.vs-studio .vsx-quest.complete .vsx-xp{color:#0d9488;background:rgba(45,212,191,.14);border-color:rgba(45,212,191,.5)}
.vs-studio .vsx-win{display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:14px;border:1px solid rgba(45,212,191,.45);background:rgba(45,212,191,.09);animation:vsx-win .55s cubic-bezier(.34,1.4,.64,1) backwards}
.vs-studio .vsx-win svg{flex-shrink:0;color:var(--vs-mint)}
.vs-studio .vsx-win svg circle{stroke-dasharray:70;stroke-dashoffset:70;animation:vsx-draw .8s .1s ease forwards}
.vs-studio .vsx-win svg path{stroke-dasharray:30;stroke-dashoffset:30;animation:vsx-draw .5s .6s ease forwards}
.vs-studio .vsx-win b{display:block;font-size:13px;color:var(--vs-text)}
.vs-studio .vsx-win span{font-size:11.5px;color:var(--vs-text-dim)}
.vs-studio .vsx-attn{animation:vsx-attn .8s ease-in-out 2!important}

/* ---- terminal (theme-aware, one-shot lines + equalizer) ---- */
.vs-studio .vsx-term{flex:1;min-height:92px;display:flex;flex-direction:column;gap:3px;padding:12px 14px;border-radius:13px;border:1px solid var(--vs-border);background:var(--vs-bg-deep);font:11.5px/1.6 'Cascadia Code',Consolas,monospace;color:var(--vs-text-dim);overflow:hidden}
.vs-studio .vsx-tl{animation:vsx-term .5s ease-out backwards;animation-delay:calc(var(--i,0) * .3s)}
.vs-studio .vsx-tl b{color:var(--vs-mint);font-weight:700}
.vs-studio .vsx-tl.ok{color:var(--vs-mint);font-weight:700}
.vs-studio .vsx-tl.bad{color:var(--vs-rose);font-weight:700}
.vs-studio .vsx-tl.last::after{content:"";display:inline-block;width:7px;height:13px;margin-left:5px;vertical-align:-2px;background:var(--vs-accent);animation:vsfx-blink 1s steps(1) infinite}
.vs-studio .vsx-wave{margin-top:auto;display:flex;align-items:flex-end;gap:3px;height:34px;padding-top:10px}
.vs-studio .vsx-wave i{flex:1;max-width:9px;height:100%;border-radius:3px;background:linear-gradient(180deg,var(--vs-accent),var(--vs-mint));opacity:.6;transform-origin:bottom;animation:vsx-wave 1.7s ease-in-out infinite;animation-delay:calc(var(--i,0) * 70ms)}

/* ---- profile card ---- */
.vs-studio .vsx-pc{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:18px;padding:22px 24px;border:1px solid var(--vs-border);border-radius:20px;background:linear-gradient(135deg,var(--vs-glow),transparent 55%),var(--vs-panel);box-shadow:0 20px 50px -28px var(--vs-accent)}
.vs-studio .vsx-pc::before{content:"";position:absolute;right:-60px;top:-80px;width:240px;height:240px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(45,212,191,.2),transparent 66%);animation:vsfx-aurora 12s ease-in-out infinite alternate}
.vs-studio .vsx-pc>*{position:relative}
.vs-studio .vsx-pc-top{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
.vs-studio .vsx-pc-user{display:flex;align-items:center;gap:16px;min-width:0}
.vs-studio .vsx-av{position:relative;flex-shrink:0;width:56px;height:56px}
.vs-studio .vsx-av::before{content:"";position:absolute;inset:-9px;border-radius:50%;background:conic-gradient(from 0deg,var(--vs-accent),var(--vs-mint),#fbbf24,var(--vs-accent));filter:blur(7px);opacity:.75;animation:vsx-spin 6s linear infinite}
.vs-studio .vsx-av-in{position:relative;width:100%;height:100%;border-radius:17px;display:grid;place-items:center;font-size:22px;font-weight:800;color:#fff;background:linear-gradient(135deg,#b578eb,#5f7ce6);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 8px 20px rgba(128,90,224,.4)}
.vs-studio .vsx-lvl{position:absolute;right:-9px;bottom:-9px;padding:2px 8px;border-radius:99px;font:800 9.5px Consolas,monospace;letter-spacing:.5px;color:#3a2600;background:#fbbf24;border:2px solid var(--vs-panel);animation:vsfx-pip .6s .3s cubic-bezier(.34,1.56,.64,1) backwards}
.vs-studio .vsx-pc-name{display:flex;flex-direction:column;gap:3px;min-width:0}
.vs-studio .vsx-pc-name strong{font-size:16px;font-weight:800;color:var(--vs-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vs-studio .vsx-pc-name span{font-size:12px;font-weight:600;color:var(--vs-text-dim)}
.vs-studio .vsx-pc-next{display:inline-flex;align-items:center;gap:6px;padding:7px 13px;border-radius:99px;font-size:11.5px;font-weight:700;color:var(--vs-text-dim);background:var(--vs-bg-deep);border:1px solid var(--vs-border)}
.vs-studio .vsx-pc-next svg{color:#fbbf24}
.vs-studio .vsx-pc-next b{color:var(--vs-text)}
.vs-studio .vsx-pc-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.vs-studio .vsx-stat{position:relative;display:flex;align-items:center;gap:12px;padding:14px;border-radius:16px;border:1px solid var(--vs-border);background:var(--vs-bg-deep);transition:transform .25s cubic-bezier(.16,1,.3,1),border-color .2s,box-shadow .25s;animation:vsfx-pop .55s cubic-bezier(.16,1,.3,1) backwards}
.vs-studio .vsx-stat:nth-child(2){animation-delay:.08s}.vs-studio .vsx-stat:nth-child(3){animation-delay:.16s}
.vs-studio .vsx-stat:hover{transform:translateY(-4px);border-color:var(--sc);box-shadow:0 14px 28px -16px var(--sc)}
.vs-studio .vsx-stat-ic{flex-shrink:0;width:40px;height:40px;border-radius:13px;display:grid;place-items:center;color:var(--sc);background:rgba(255,255,255,.05);border:1px solid var(--sc);box-shadow:0 0 18px -6px var(--sc)}
.vs-studio .vsx-flame{animation:vsx-flame 1.4s ease-in-out infinite;transform-origin:50% 90%}
.vs-studio .vsx-stat-t{min-width:0;display:flex;flex-direction:column}
.vs-studio .vsx-stat-t b{font-size:22px;font-weight:800;line-height:1.1;color:var(--vs-text);font-variant-numeric:tabular-nums}
.vs-studio .vsx-stat-t span{margin-top:3px;font-size:10.5px;font-weight:600;color:var(--vs-text-dim)}
.vs-studio .vsx-stat em{position:absolute;top:9px;right:10px;font-style:normal;font-size:10px;font-weight:800;color:var(--sc);padding:2px 7px;border-radius:99px;background:rgba(255,255,255,.06)}
.vs-studio .vsx-pc-bar{display:flex;flex-direction:column;gap:12px;padding:6px 0 34px}
.vs-studio .vsx-pc-labels{display:flex;justify-content:space-between;padding:0 4px;font-size:10.5px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:var(--vs-text-dim)}
.vs-studio .vsx-pc-track{position:relative;margin:0 12px;height:12px;border-radius:99px;background:var(--vs-card);box-shadow:inset 0 1px 3px rgba(0,0,0,.2)}
.vs-studio .vsx-pc-track::after{content:"";position:absolute;inset:0;border-radius:99px;pointer-events:none;opacity:.55;background:repeating-linear-gradient(90deg,transparent 0 calc(25% - 1px),var(--vs-border-hi) calc(25% - 1px) 25%)}
.vs-studio .vsx-pc-fill{position:relative;height:100%;min-width:12px;border-radius:99px;background:linear-gradient(90deg,#b88cff,#6372e5 55%,#2dd4bf);box-shadow:0 0 18px rgba(99,114,229,.55);transition:width 1.2s cubic-bezier(.16,1,.3,1)}
.vs-studio .vsx-pc-fill::before{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(45deg,rgba(255,255,255,.26) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.26) 50%,rgba(255,255,255,.26) 75%,transparent 75%);background-size:20px 20px;animation:vsfx-stripes .9s linear infinite}
.vs-studio .vsx-pc-knob{position:absolute;right:-8px;top:50%;width:18px;height:18px;margin-top:-9px;border-radius:50%;background:#fff;border:4px solid var(--vs-mint);animation:vsx-knob 2s ease-out infinite}
.vs-studio .vsx-pc-pct{position:absolute;left:50%;top:calc(100% + 15px);transform:translateX(-50%);padding:2px 9px;border-radius:8px;font:800 10.5px Consolas,monospace;font-style:normal;color:#fff;background:var(--vs-accent);white-space:nowrap;box-shadow:0 6px 14px -6px var(--vs-accent)}
.vs-studio .vsx-pc-pct::after{content:"";position:absolute;left:50%;bottom:100%;margin-left:-4px;border:4px solid transparent;border-bottom-color:var(--vs-accent)}
@media(max-width:620px){
  .vs-studio .vsx-pc{padding:16px}
  .vs-studio .vsx-stat{flex-direction:column;text-align:center;gap:8px;padding:12px 6px}
  .vs-studio .vsx-stat-t{align-items:center}
  .vs-studio .vsx-stat-t b{font-size:19px}
  .vs-studio .vsx-stat em{top:6px;right:6px}
}
`;

  // ===== FX LAYER 5: карточка задания, честный учёт «написал код» =====
  function vsxStrip(s) {
    return String(s || '').replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1').replace(/\s+/g, '');
  }

  const TaskBox = ({ text, ui, xp }) => {
    const h = React.createElement;
    const s = String(text || '');
    const tags = Array.from(new Set((s.match(/<\/?[a-zA-Z][a-zA-Z0-9-]*>/g) || []).map(t => t.replace('/', '')))).slice(0, 8);
    const body = s.split(/(«[^»]+»)/g).filter(Boolean).map((p, i) => /^«/.test(p)
      ? h('span', { key: i, className: 'vsx-q' }, p)
      : h(React.Fragment, { key: i }, vsxRich(p)));
    return h('div', { className: 'vsx-task' },
      h('div', { className: 'vsx-task-head' },
        h('span', { className: 'vsx-task-ic' }, h(SIcon, { name: 'target', size: 14 })),
        h('b', null, ui('Задание', 'Your task', 'Топшириқ')),
        xp ? h('span', { className: 'vsx-task-xp' }, h(SIcon, { name: 'bolt', size: 11 }), `+${xp} XP`) : null),
      h('p', { className: 'vsx-task-text' }, body),
      tags.length > 0 ? h('div', { className: 'vsx-task-tags' },
        h('span', null, ui('Используй:', 'Use:', 'Ишлатинг:')),
        tags.map((t, i) => h('code', { key: t, className: 'vsx-ic', style: { animationDelay: (i * 70) + 'ms' } }, t))) : null);
  };

  const VS_FX5 = `
.vs-studio .vsx-task{position:relative;overflow:hidden;padding:18px 20px 18px 24px;border:1px solid var(--vs-border);border-radius:16px;background:linear-gradient(140deg,var(--vs-glow),transparent 62%),var(--vs-panel);transition:border-color .25s,box-shadow .3s}
.vs-studio .vsx-task:hover{border-color:var(--vs-border-hi);box-shadow:0 14px 34px -16px var(--vs-accent)}
.vs-studio .vsx-task::before{content:"";position:absolute;left:0;top:16px;bottom:16px;width:3px;border-radius:3px;background:linear-gradient(180deg,var(--vs-mint),var(--vs-accent))}
.vs-studio .vsx-task-head{display:flex;align-items:center;gap:10px;margin-bottom:11px}
.vs-studio .vsx-task-ic{width:28px;height:28px;border-radius:9px;display:grid;place-items:center;color:var(--vs-mint);background:rgba(45,212,191,.14)}
.vs-studio .vsx-task-head b{font-size:10.5px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:var(--vs-mint)}
.vs-studio .vsx-task-xp{margin-left:auto;display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:99px;font-size:10.5px;font-weight:800;color:#d97706;background:rgba(251,191,36,.13);border:1px solid rgba(251,191,36,.42)}
.vs-studio .vsx-task-text{margin:0;font-size:14.5px;line-height:1.9;color:var(--vs-text)}
.vs-studio .vsx-q{padding:1px 8px;border-radius:7px;font-weight:700;color:#b7791f;background:rgba(251,191,36,.13);border:1px solid rgba(251,191,36,.38);-webkit-box-decoration-break:clone;box-decoration-break:clone}
.vs-studio:not(.theme-light) .vsx-q{color:#f3cf8a}
.vs-studio .vsx-task-text .vsx-ic{font-size:.86em}
.vs-studio .vsx-task-tags{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:14px;padding-top:13px;border-top:1px dashed var(--vs-border-hi)}
.vs-studio .vsx-task-tags>span{margin-right:2px;font-size:10.5px;font-weight:800;letter-spacing:.9px;text-transform:uppercase;color:var(--vs-text-dim)}
.vs-studio .vsx-task-tags code{animation:vsfx-pop .45s cubic-bezier(.34,1.56,.64,1) backwards}

/* ---- console follows the theme ---- */
.vs-studio .vse-console{scrollbar-width:thin;scrollbar-color:var(--vs-border-hi) transparent;transition:background .3s,border-color .3s}
.vs-studio.theme-light .vse-console{background:linear-gradient(180deg,#faf8ff,#f0eaff);box-shadow:inset 0 1px 0 rgba(255,255,255,.9)}
.vs-studio.theme-light .vse-console-head{color:#6b5f8f}
.vs-studio.theme-light .vse-console-head button{color:var(--vs-accent)!important;font-weight:800}
.vs-studio.theme-light .vse-console-line{color:#0f766e}
.vs-studio.theme-light .vse-console-line.err{color:#be123c;background:linear-gradient(90deg,rgba(225,29,72,.09),transparent)}
.vs-studio.theme-light .vse-console-line.warn{color:#b45309}
`;

  function detectTheme() {
    const roots = [document.documentElement, document.body].filter(Boolean);
    if (roots.some(el => el.classList.contains('dark') || el.classList.contains('theme-dark') || el.dataset.theme === 'dark')) return 'dark';
    return 'light';
  }
  function useStudioTheme(prop) {
    const [theme, setTheme] = useState(detectTheme);
    useEffect(() => {
      const sync = () => setTheme(detectTheme());
      sync();
      const ob = new MutationObserver(sync);
      [document.documentElement, document.body].filter(Boolean).forEach(el => ob.observe(el, { attributes: true, attributeFilter: ['class', 'data-theme'] }));
      return () => ob.disconnect();
    }, []);
    return prop === 'light' || prop === 'dark' ? prop : theme;
  }


  const VS_STAGE_CSS = `
.vs-studio .vse-roadmap{display:flex;flex-direction:column;gap:12px;padding:14px 16px;margin-bottom:16px;border-radius:16px;background:var(--vs-panel);border:1px solid var(--vs-border)}
.vs-studio .vse-rm-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.vs-studio .vse-rm-stages{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.vs-studio .vse-rm-stage{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:12px;border:1px solid var(--vs-border);background:var(--vs-card);color:var(--vs-text);font-size:12px;font-weight:700;cursor:pointer;transition:all .2s}
.vs-studio .vse-rm-stage.active{border-color:var(--st-c,#b88cff);box-shadow:0 0 0 1px var(--st-c,#b88cff) inset;background:rgba(184,140,255,.1)}
.vs-studio .vse-rm-stage.done{border-color:rgba(45,212,191,.45)}
.vs-studio .vse-rm-stage.locked{opacity:.55;cursor:not-allowed}
.vs-studio .vse-rm-dot{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:800;background:rgba(255,255,255,.08);color:var(--st-c,#b88cff)}
.vs-studio .vse-rm-stage.done .vse-rm-dot{background:rgba(45,212,191,.2);color:#2dd4bf}
.vs-studio .vse-rm-meta{display:flex;flex-direction:column;align-items:flex-start;line-height:1.2}
.vs-studio .vse-rm-meta small{font-size:10px;font-weight:600;color:var(--vs-text-dim)}
.vs-studio .vse-rm-steps{display:flex;align-items:center;gap:6px;overflow-x:auto;padding-bottom:2px}
.vs-studio .vse-rm-step{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:9px;border:1px solid var(--vs-border);background:var(--vs-bg-deep);color:var(--vs-text-dim);font-family:Consolas,monospace;font-size:11.5px;font-weight:700;white-space:nowrap;cursor:pointer;transition:all .18s}
.vs-studio .vse-rm-step:hover:not(.locked){border-color:var(--vs-accent);color:var(--vs-text)}
.vs-studio .vse-rm-step.active{border-color:var(--vs-accent);background:rgba(184,140,255,.18);color:var(--vs-text)}
.vs-studio .vse-rm-step.done{border-color:rgba(45,212,191,.4);color:#5eead4}
.vs-studio .vse-rm-step.locked{opacity:.42;cursor:not-allowed}
.vs-studio .vse-item-btn.locked,.vs-studio .vse-cat-btn.locked,.vs-studio .vse-gsearch-item.locked{opacity:.48;cursor:not-allowed}
.vs-studio .vse-theory-ready-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:12px;background:rgba(184,140,255,.1);border:1px solid rgba(184,140,255,.32);margin-top:4px;flex-wrap:wrap}
.vs-studio .vse-theory-ready-bar span{font-size:12.5px;color:var(--vs-text);font-weight:600}
.vs-studio .vse-practice-lock{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px 18px;border-radius:14px;background:var(--vs-card);border:1px dashed rgba(184,140,255,.4);text-align:center}
.vs-studio .vse-practice-lock p{margin:0;font-size:13px;color:var(--vs-text-dim);max-width:360px;line-height:1.5}
.vs-studio .vse-stage-pill-info{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;background:rgba(251,146,60,.14);color:#fb923c;border:1px solid rgba(251,146,60,.3)}
`;

  const CodePlayground = ({ theme: themeProp }) => {
    const theme = useStudioTheme(themeProp);
    useEffect(() => installStudioFx(), []);
    const categories = Object.keys(WEB_DATABASE);
    const [lang, setLang] = useState('ru');
    const ui = (ru, en, uz) => lang === 'en' ? en : lang === 'uz' ? uz : ru;

    const [mode, setMode] = useState('learn');
    const [catalogOpen, setCatalogOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [selectedCat, setSelectedCat] = useState(categories[0]);
    const [catLangFilter, setCatLangFilter] = useState('all');
    const [catStatusFilter, setCatStatusFilter] = useState('all');
    const [catQuery, setCatQuery] = useState('');
    const [globalQ, setGlobalQ] = useState('');
    const [globalOpen, setGlobalOpen] = useState(false);
    const [customCmd, setCustomCmd] = useState('');

    const [activeItem, setActiveItem] = useState(ALL_ITEMS[0]);
    const [lesson, setLesson] = useState(SEED_LESSONS[ALL_ITEMS[0].name] || null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [genError, setGenError] = useState('');
    const lessonCacheRef = useRef({ ...SEED_LESSONS });
    const reqIdRef = useRef(0);
    const abortRef = useRef(null);

    const [code, setCode] = useState(() => SEED_LESSONS[ALL_ITEMS[0].name].starter);
    const codeRef = useRef(code);
    const sandboxRef = useRef({ ...DEFAULT_CODE });
    const [activeTab, setActiveTab] = useState('html');
    const [edView, setEdView] = useState('split');
    const [autoRun, setAutoRun] = useState(true);
    const [mobilePreview, setMobilePreview] = useState(false);
    const [srcDoc, setSrcDoc] = useState(() => siteDocument(SEED_LESSONS[ALL_ITEMS[0].name].starter, true));
    const [runVer, setRunVer] = useState(0);
    const [consoleLogs, setConsoleLogs] = useState([]);

    const [hintLvl, setHintLvl] = useState(0);
    const [hintsEnabled, setHintsEnabled] = useState(true);
    const [checkRes, setCheckRes] = useState(null);
    const [isChecking, setIsChecking] = useState(false);
    const [masteryCount, setMasteryCount] = useState(0);
    const [copied, setCopied] = useState(false);
    const [toast, setToast] = useState('');
    const toastSeq = useRef(0);
    const [synTab, setSynTab] = useState({ name: '', tab: 'code' });
    const [quest, setQuest] = useState({ read: false, ranCode: '' });
    useEffect(() => {
      if (!lesson || mode !== 'learn') return undefined;
      const col = document.querySelector('.vs-studio .vse-theory-col');
      if (!col) return undefined;
      const mark = () => setQuest(q => (q.read ? q : { ...q, read: true }));
      let io = null, timer = 0;
      const last = col.lastElementChild;
      if (last && typeof IntersectionObserver !== 'undefined') {
        io = new IntersectionObserver(es => {
          clearTimeout(timer);
          if (es.some(x => x.isIntersecting)) timer = setTimeout(mark, 2500);
        }, { threshold: 0.5 });
        io.observe(last);
      }
      col.addEventListener('pointerdown', mark);
      return () => { clearTimeout(timer); if (io) io.disconnect(); col.removeEventListener('pointerdown', mark); };
    }, [lesson, mode]);
    const toastTimer = useRef(null);
    const autoRunTimer = useRef(null);

    const [activeUid, setActiveUid] = useState(() => window.auth?.currentUser?.uid || null);
    const [userInfo, setUserInfo] = useState({ email: window.auth?.currentUser?.email || '', name: window.auth?.currentUser?.displayName || '' });
    const [progress, setProgress] = useState(() => loadLocalProgress());
    const stageState = useMemo(() => computeStageState(progress.completed), [progress.completed]);
    const [practiceUnlocked, setPracticeUnlocked] = useState(false);
    const cloudReadyRef = useRef(false);

    const taRefs = useRef({}), preRefs = useRef({}), gutterRefs = useRef({}), iframeRef = useRef(null);

    const showToast = useCallback(txt => {
      clearTimeout(toastTimer.current);
      toastSeq.current += 1;
      setToast(txt);
      toastTimer.current = setTimeout(() => setToast(''), 2500);
    }, []);

    useEffect(() => {
      const unsubAuth = window.auth?.onAuthStateChanged?.(u => {
        setActiveUid(u?.uid || null);
        setUserInfo({ email: u?.email || '', name: u?.displayName || '' });
      });
      const onMsg = e => {
        if (e.source !== iframeRef.current?.contentWindow || e.data?.__vsStudioLog !== true) return;
        setConsoleLogs(prev => [...prev.slice(-18), { id: Date.now() + Math.random(), kind: e.data.kind || 'log', text: String(e.data.text || '').slice(0, 400) }]);
      };
      window.addEventListener('message', onMsg);
      return () => {
        unsubAuth?.();
        abortRef.current?.abort();
        clearTimeout(toastTimer.current);
        clearTimeout(autoRunTimer.current);
        window.removeEventListener('message', onMsg);
      };
    }, []);

    useEffect(() => {
      cloudReadyRef.current = false;
      if (!activeUid || !window.db) {
        setProgress(loadLocalProgress());
        setHintsEnabled(true);
        cloudReadyRef.current = true;
        return;
      }
      const ref = window.db.collection('users').doc(activeUid);
      const apply = d => {
        if (d?.nickname) setUserInfo(prev => ({ ...prev, name: d.nickname }));
        const allowHints = d?.codeHintsEnabled !== false;
        setHintsEnabled(allowHints);
        if (!allowHints) setHintLvl(0);
        const cp = d?.codeProgress || {};
        setProgress({
          xp: Math.max(0, Number(cp.xp) || 0),
          completed: Array.isArray(cp.completed) ? cp.completed : [],
          streak: Math.max(0, Number(cp.streak) || 0)
        });
        cloudReadyRef.current = true;
      };
      if (typeof ref.onSnapshot === 'function') {
        return ref.onSnapshot(doc => apply(doc.exists ? doc.data() : null), () => { cloudReadyRef.current = true; });
      }
      ref.get().then(doc => apply(doc.exists ? doc.data() : null)).catch(() => { cloudReadyRef.current = true; });
    }, [activeUid]);

    function saveCloud(next) {
      saveLocalProgress(next);
      const u = window.auth?.currentUser;
      if (!u || !window.db || !cloudReadyRef.current || u.uid !== activeUid) return;
      window.db.collection('users').doc(u.uid).set({
        codeProgress: { ...next, totalCommands: ALL_ITEMS.length, updatedAt: Date.now() }
      }, { merge: true }).catch(() => {});
    }

    function applyCode(nextCode, focusLang = 'html') {
      const c = { html: nextCode.html || '', css: nextCode.css || '', js: nextCode.js || '' };
      codeRef.current = c;
      setCode(c);
      setConsoleLogs([]);
      setSrcDoc(siteDocument(c, true));
      setRunVer(v => v + 1);
      setActiveTab(focusLang);
    }

    function updateEditor(l, val) {
      const next = { ...codeRef.current, [l]: val };
      codeRef.current = next;
      if (mode === 'sandbox') sandboxRef.current = next;
      setCode(next);
      if (autoRun) {
        clearTimeout(autoRunTimer.current);
        autoRunTimer.current = setTimeout(() => {
          setConsoleLogs([]);
          setSrcDoc(siteDocument(codeRef.current, true));
          setRunVer(v => v + 1);
          setQuest(q => ({ ...q, ranCode: JSON.stringify(codeRef.current) }));
        }, 450);
      }
    }

    function runPreview() {
      clearTimeout(autoRunTimer.current);
      setConsoleLogs([]);
      setSrcDoc(siteDocument(codeRef.current, true));
      setRunVer(v => v + 1);
      setQuest(q => ({ ...q, ranCode: JSON.stringify(codeRef.current) }));
    }

    async function loadLessonFor(item, forceNew = false, bypassLock = false) {
      if (!item) return;
      if (!bypassLock) {
        const lockMsg = stageState.getItemLockReason(item, ui);
        if (lockMsg) {
          showToast('🔒 ' + lockMsg);
          return;
        }
      }
      setMode('learn');
      setCatalogOpen(false);
      setGlobalOpen(false);
      setActiveItem(item);
      if (item.category && WEB_DATABASE[item.category]) setSelectedCat(item.category);
      setHintLvl(0);
      setCheckRes(null);
      const alreadyDone = progress.completed.includes(item.name);
      setPracticeUnlocked(alreadyDone);
      setQuest({ read: alreadyDone, ranCode: '' });
      setGenError('');
      if (!forceNew) setMasteryCount(0);

      if (!forceNew && lessonCacheRef.current[item.name]) {
        const cached = sanitizeLessonForStage(lessonCacheRef.current[item.name], stageState);
        setLesson(cached);
        applyCode(cached.starter, cached.lang || 'html');
        return;
      }

      abortRef.current?.abort();
      const rid = ++reqIdRef.current;
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      setIsGenerating(true);
      setLesson(null);

      const allowCss = stageState.unlockedLangs.includes('css');
      const allowJs = stageState.unlockedLangs.includes('js');
      const allowClasses = allowCss && (stageState.doneSet.has('class / id') || item.name === 'class / id' || stageState.cssDone);
      const masteredList = progress.completed.length ? progress.completed.join(', ') : 'пока нет (ученик только начинает)';
      const strictRules = !allowCss
        ? `СТРОГИЕ ПРАВИЛА ЭТАПА 1 (ТОЛЬКО HTML):
- Ученик изучает ТОЛЬКО чистый HTML. Он ЕЩЁ НЕ ИЗУЧАЛ CSS и JavaScript!
- КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО использовать CSS-классы, атрибут class="...", атрибут style="...", тег <style>, тег <script>, JavaScript и любые CSS-свойства в starter, solution, syntax, taskDesc и hints.
- Поля "starter.css" и "starter.js" ОБЯЗАНЫ быть пустыми строками "".
- Задание должно тренировать ИСКЛЮЧИТЕЛЬНО HTML-теги, используя только текущую тему и уже изученные HTML-теги.`
        : !allowJs
        ? `СТРОГИЕ ПРАВИЛА ЭТАПА 2 (HTML + CSS, БЕЗ JAVASCRIPT):
- Ученик освоил базовый HTML и сейчас изучает CSS. Он ЕЩЁ НЕ ИЗУЧАЛ JavaScript!
- КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО использовать JavaScript, <script>, onclick и любые JS-обработчики. Поле "starter.js" ОБЯЗАНО быть "".
${!allowClasses ? '- Ученик ещё НЕ изучал атрибут class! Используй в HTML и CSS ТОЛЬКО селекторы по тегам (h1, p, div, button) БЕЗ атрибута class="..."!' : '- Можно использовать базовые классы class="..." и простые CSS-правила.'}`
        : `ПРАВИЛА ЭТАПА 3 (HTML + CSS + JAVASCRIPT):
- Ученик освоил HTML и CSS и изучает JavaScript. Не добавляй сложные фреймворки или непояснённый синтаксис — опирайся на уже изученные темы.`;

      const prompt = `Ты — терпеливый преподаватель поэтапного обучения программированию в VS School (Ultimate LMS).
Текущий этап ученика: ${stageState.activeStageObj.title.ru}.
Уже изученные темы ученика: ${masteredList}.
Новая тема урока: ${JSON.stringify(item.name)} (язык: ${item.lang || 'html'}, категория: ${item.category || 'Основы'}).

${strictRules}

Принцип обучения:
1. Сначала объясни новую тему максимально простым языком (что это и зачем нужно).
2. Покажи 2–3 чистых примера ТОЛЬКО с уже изученными конструкциями.
3. Дай посильное практическое задание строго по этой теме.

Верни ТОЛЬКО чистый валидный JSON без markdown-обёрток:
{
  "name": "${item.name.replace(/"/g, '\\"')}",
  "enName": "Полное английское название и смысл",
  "lang": "${allowCss ? (item.lang || 'html') : 'html'}",
  "difficulty": "${item.diff || 'easy'}",
  "xp": ${XP_BY_DIFF[item.diff] || 60},
  "def": {
    "ru": "Простое и понятное объяснение (3–5 предложений): что это, зачем нужно и как работает.",
    "en": "Simple beginner-friendly explanation (3-4 sentences).",
    "uz": "Содда ва тушунарли тушунтириш (3-4 гап)."
  },
  "syntax": "2–3 чистых примера синтаксиса БЕЗ незнакомых конструкций (строки через \\n)",
  "params": [
    ["элемент / атрибут 1", "простое объяснение"],
    ["элемент / атрибут 2", "простое объяснение"]
  ],
  "remember": {
    "ru": "Главное правило и частая ошибка новичков.",
    "en": "Key rule to remember.",
    "uz": "Муҳим қоида."
  },
  "taskDesc": {
    "ru": "Чёткое практическое задание (2–3 предложения) строго по изученным темам во вкладке ${(allowCss ? (item.lang || 'html') : 'html').toUpperCase()}.",
    "en": "Clear practical coding task using only learned concepts.",
    "uz": "Ўрганилган мавзулар бўйича амалий вазифа."
  },
  "hints": {
    "ru": ["Подсказка 1", "Подсказка 2", "Подсказка 3 (почти готовый шаблон)"],
    "en": ["Hint 1", "Hint 2", "Hint 3"],
    "uz": ["Ёрдам 1", "Ёрдам 2", "Ёрдам 3"]
  },
  "starter": {
    "html": "Стартовый HTML (без решения и без запрещённых атрибутов)",
    "css": "${allowCss ? 'Простой стартовый CSS' : ''}",
    "js": "${allowJs ? 'Стартовый JS' : ''}"
  },
  "solution": {
    "html": "Эталонный HTML (если lang=html)"${allowCss ? ',\n    "css": "Эталонный CSS (если lang=css)"' : ''}${allowJs ? ',\n    "js": "Эталонный JS (если lang=js)"' : ''}
  }
}`;

      try {
        const res = await fetch('https://gemini-proxy-lms.msleaderindustry.workers.dev', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: ctrl.signal,
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        const raw = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
        const parsed = JSON.parse(raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, ''));
        if (!parsed?.def?.ru || !parsed?.starter) throw new Error('Неполный ответ ИИ');
        if (rid !== reqIdRef.current) return;
        const normalized = sanitizeLessonForStage({
          ...parsed,
          lang: LANGS.includes(parsed.lang) ? parsed.lang : (item.lang || 'html'),
          xp: XP_BY_DIFF[parsed.difficulty] || XP_BY_DIFF[item.diff] || 60
        }, stageState);
        lessonCacheRef.current[item.name] = normalized;
        setLesson(normalized);
        applyCode(normalized.starter, normalized.lang);
        showToast(ui('Урок готов!', 'Lesson ready!', 'Дарс тайёр!'));
      } catch (e) {
        if (rid === reqIdRef.current && e.name !== 'AbortError') {
          setGenError(ui('Не удалось сгенерировать урок. Проверь интернет и нажми «Повторить».', 'Could not generate lesson. Try again.', 'Дарсни яратиб бўлмади. Қайта уриниб кўринг.'));
        }
      } finally {
        if (rid === reqIdRef.current) setIsGenerating(false);
      }
    }

    async function checkPractice() {
      if (!lesson || isChecking) return;
      runPreview();
      if (Array.isArray(lesson.checks) && lesson.checks.length) {
        for (const [lKey, reStr, errMsg] of lesson.checks) {
          const clean = String(codeRef.current[lKey] || '').replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
          if (!new RegExp(reStr, 'i').test(clean)) {
            setCheckRes({ ok: false, msg: errMsg });
            return;
          }
        }
        onLessonSolved();
        return;
      }

      setIsChecking(true);
      setCheckRes(null);
      try {
        const cur = codeRef.current;
        const allowCss = stageState.unlockedLangs.includes('css');
        const allowJs = stageState.unlockedLangs.includes('js');
        const verifyPrompt = `Ты проверяешь практическое задание ученика в VS School.
Текущий этап ученика: ${stageState.activeStageObj.title.ru}.
Изучаемая тема: ${lesson.name} (${lesson.lang}).
Условие: ${lesson.taskDesc?.ru}
Стартовый код: ${JSON.stringify(lesson.starter?.[lesson.lang] || '')}
${!allowCss ? 'ВАЖНО: Ученик изучает ТОЛЬКО HTML. НИКОГДА не требуй CSS, классы class="..." или JavaScript!' : ''}
Код ученика:
HTML:\n${cur.html}${allowCss ? `\nCSS:\n${cur.css}` : ''}${allowJs ? `\nJS:\n${cur.js}` : ''}
Верни ТОЛЬКО JSON: {"ok": true/false, "msg": "Краткий доброжелательный ответ на русском (1-2 предложения)."}`;
        const res = await fetch('https://gemini-proxy-lms.msleaderindustry.workers.dev', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: verifyPrompt }] }] })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        const raw = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
        const parsed = JSON.parse(raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, ''));
        if (parsed?.ok === true) onLessonSolved(parsed.msg);
        else setCheckRes({ ok: false, msg: parsed?.msg || 'Пока не совсем верно — проверь код и попробуй ещё раз.' });
      } catch (e) {
        setCheckRes({ ok: false, msg: 'Не удалось проверить решение. Попробуй ещё раз.' });
      } finally {
        setIsChecking(false);
      }
    }

    function onLessonSolved(customMsg) {
      const gained = lesson.xp || 60;
      setMasteryCount(m => m + 1);
      const already = progress.completed.includes(lesson.name);
      const nextCompleted = already ? progress.completed : [...progress.completed, lesson.name];
      const next = {
        xp: progress.xp + gained,
        completed: nextCompleted,
        streak: progress.streak + 1
      };
      const prevStage = computeStageState(progress.completed);
      const nextStage = computeStageState(nextCompleted);
      let unlockBanner = '';
      if (!prevStage.htmlDone && nextStage.htmlDone) {
        unlockBanner = ui(' 🎉 Этап 1 (HTML) пройден — открыт Этап 2: CSS!', ' 🎉 Stage 1 (HTML) complete — Stage 2: CSS unlocked!', ' 🎉 1-босқич (HTML) тугади — CSS очилди!');
      } else if (!prevStage.cssDone && nextStage.cssDone) {
        unlockBanner = ui(' 🎉 Этап 2 (CSS) пройден — открыт Этап 3: JavaScript!', ' 🎉 Stage 2 (CSS) complete — Stage 3: JavaScript unlocked!', ' 🎉 2-босқич (CSS) тугади — JavaScript очилди!');
      }
      setCheckRes({ ok: true, msg: (customMsg || ui(`Отлично! Тема освоена (+${gained} XP).`, `Great job! (+${gained} XP)`, `Ажойиб! (+${gained} XP)`)) + unlockBanner });
      setProgress(next);
      saveCloud(next);
      showToast(unlockBanner ? unlockBanner.trim() : `+${gained} XP`);
    }

    function stepCommand(delta) {
      const coreIdx = CORE_TOPIC_ORDER.indexOf(activeItem?.name);
      if (coreIdx >= 0) {
        const targetIdx = coreIdx + delta;
        if (targetIdx >= 0 && targetIdx < CORE_TOPIC_ORDER.length) {
          const targetItem = ITEM_MAP[CORE_TOPIC_ORDER[targetIdx].toLowerCase()];
          if (targetItem) {
            loadLessonFor(targetItem, false);
            return;
          }
        }
      }
      const unlockedPool = ALL_ITEMS.filter(x => stageState.isItemUnlocked(x));
      if (!unlockedPool.length) return;
      const idx = unlockedPool.findIndex(x => x.name === activeItem?.name);
      const nextIdx = idx < 0 ? 0 : (idx + delta + unlockedPool.length) % unlockedPool.length;
      loadLessonFor(unlockedPool[nextIdx], false);
    }

    function randomCommand() {
      const unlockedPool = ALL_ITEMS.filter(x => stageState.isItemUnlocked(x));
      if (!unlockedPool.length) return;
      const pick = unlockedPool[Math.floor(Math.random() * unlockedPool.length)];
      loadLessonFor(pick, false);
    }

    function handleCustomGenerate(e, explicitQ) {
      e?.preventDefault();
      const q = (explicitQ !== undefined ? explicitQ : customCmd).trim();
      if (!q || isGenerating) return;
      const found = ITEM_MAP[q.toLowerCase()] || ALL_ITEMS.find(x => x.name.toLowerCase().includes(q.toLowerCase()));
      if (found) {
        loadLessonFor(found, false);
      } else {
        const guessLang = q.startsWith('<') ? 'html' : (q.includes(':') || q.includes('-')) && !q.includes('(') ? 'css' : 'js';
        if (!stageState.unlockedLangs.includes(guessLang)) {
          showToast('🔒 ' + ui(
            `Тема относится к ${guessLang.toUpperCase()}. Сначала заверши текущий этап (${stageState.activeStageObj.title.ru})!`,
            `This belongs to ${guessLang.toUpperCase()}. Complete your current stage first!`,
            `Бу мавзу ${guessLang.toUpperCase()} га тегишли. Аввал жорий босқични тугатинг!`
          ));
          return;
        }
        loadLessonFor({ name: q, lang: guessLang, diff: 'easy', short: 'Урок ИИ', category: 'Магия ИИ' }, true, true);
      }
      setCustomCmd('');
      setGlobalQ('');
    }

    function switchMode(nextMode) {
      if (nextMode === mode) return;
      if (nextMode === 'sandbox') {
        setMode('sandbox');
        applyCode(sandboxRef.current, 'html');
      } else {
        sandboxRef.current = { ...codeRef.current };
        setMode('learn');
        if (lesson) applyCode(lesson.starter, lesson.lang || 'html');
      }
    }

    function downloadHtml() {
      const url = URL.createObjectURL(new Blob([siteDocument(codeRef.current)], { type: 'text/html;charset=utf-8' }));
      const a = document.createElement('a');
      a.href = url; a.download = 'vs-school-project.html';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(ui('HTML-файл скачан', 'HTML file downloaded', 'HTML-файл юкланди'));
    }

    const handleScrollSync = l => {
      const ta = taRefs.current[l], pre = preRefs.current[l], gut = gutterRefs.current[l];
      if (!ta) return;
      if (pre) { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; }
      if (gut) gut.scrollTop = ta.scrollTop;
    };

    const handleKeyDown = (e, l) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runPreview(); return; }
      const ta = e.target, val = ta.value, s = ta.selectionStart, en = ta.selectionEnd;
      if (e.key === 'Tab') {
        e.preventDefault();
        updateEditor(l, val.slice(0, s) + '  ' + val.slice(en));
        requestAnimationFrame(() => { ta.selectionStart = ta.selectionEnd = s + 2; });
        return;
      }
      if (CLOSERS.includes(e.key) && s === en && val[s] === e.key) {
        e.preventDefault();
        requestAnimationFrame(() => { ta.selectionStart = ta.selectionEnd = s + 1; });
        return;
      }
      if (PAIR_MAP[e.key] && s === en) {
        e.preventDefault();
        updateEditor(l, val.slice(0, s) + e.key + PAIR_MAP[e.key] + val.slice(en));
        requestAnimationFrame(() => { ta.selectionStart = ta.selectionEnd = s + 1; });
      }
    };

    const visibleCategories = useMemo(() => {
      if (catLangFilter === 'all') return categories;
      return categories.filter(c => CATEGORY_META[c]?.lang === catLangFilter);
    }, [categories, catLangFilter]);

    useEffect(() => {
      if (!visibleCategories.includes(selectedCat) && visibleCategories.length) {
        setSelectedCat(visibleCategories[0]);
      }
    }, [visibleCategories, selectedCat]);

    const globalMatches = useMemo(() => {
      const q = globalQ.trim().toLowerCase();
      if (!q) return [];
      return ALL_ITEMS.filter(x => x.name.toLowerCase().includes(q) || x.short.toLowerCase().includes(q) || x.category.toLowerCase().includes(q)).slice(0, 18);
    }, [globalQ]);

    const catItems = useMemo(() => {
      let list = (WEB_DATABASE[selectedCat] || []).map(([name, l, diff, short]) => ({ name, lang: l, diff, short, category: selectedCat }));
      if (catStatusFilter === 'done') list = list.filter(x => progress.completed.includes(x.name));
      else if (catStatusFilter === 'todo') list = list.filter(x => !progress.completed.includes(x.name));
      const q = catQuery.trim().toLowerCase();
      return q ? list.filter(x => x.name.toLowerCase().includes(q) || x.short.toLowerCase().includes(q)) : list;
    }, [selectedCat, catQuery, catStatusFilter, progress.completed]);

    const lvl = 1 + Math.floor(progress.xp / 500);
    const lvlPct = Math.min(100, Math.round((progress.xp % 500) / 5));
    const tText = obj => typeof obj === 'string' ? obj : (obj?.[lang] || obj?.ru || '');

    const copyNotebook = () => {
      if (!lesson) return;
      const paramsTxt = (lesson.params || []).map(([k, v]) => `- ${k}: ${v}`).join('\n');
      const full = `${lesson.name} (${lesson.enName || ''})\n\nОпределение:\n${tText(lesson.def)}\n\nСинтаксис:\n${lesson.syntax || ''}\n\nПараметры:\n${paramsTxt}\n\nПравило: ${tText(lesson.remember)}`;
      navigator.clipboard?.writeText(full);
      showToast(ui('Весь конспект скопирован для тетради', 'Full guide copied', 'Бутун конспект нусха олинди'));
    };

    return React.createElement("section", { className: `vs-studio theme-${theme}`, "aria-label": "VS School Encyclopedia" },
      React.createElement("style", null, VS_STYLES + VS_FX + VS_FX2 + VS_FX3 + VS_FX4 + VS_FX5 + VS_STAGE_CSS),

      /* HERO HEADER */
      React.createElement("header", { className: "vse-hero" },
        React.createElement(HeroRain, null),
        React.createElement("div", { className: "vse-brand" },
          React.createElement("span", { className: "vse-brand-logo" }, React.createElement(SIcon, { name: "code", size: 20 })),
          React.createElement("span", { className: "vse-brand-name" }, "VS ", React.createElement("b", null, "SCHOOL")),
          React.createElement("span", { className: "vse-brand-sep" }),
          React.createElement("span", { className: "vse-brand-cap" }, ui('Полная энциклопедия HTML5 · CSS3 · JS · Full-Stack', 'Full HTML5 · CSS3 · JS · Full-Stack Encyclopedia', 'Тўлиқ HTML5 · CSS3 · JS · Full-Stack энциклопедияси')),
          React.createElement("div", { className: "vse-brand-right" },
            React.createElement("div", { className: "vse-mode-switch" },
              React.createElement("button", { type: "button", className: `vse-mode-btn ${mode === 'learn' ? 'active' : ''}`, onClick: () => switchMode('learn') },
                React.createElement(SIcon, { name: "book", size: 14 }), ui('Энциклопедия и практика', 'Encyclopedia & Practice', 'Энциклопедия')),
              React.createElement("button", { type: "button", className: `vse-mode-btn ${mode === 'sandbox' ? 'active' : ''}`, onClick: () => switchMode('sandbox') },
                React.createElement(SIcon, { name: "code", size: 14 }), ui('Песочница', 'Sandbox', 'Қумдон'))
            ),
            React.createElement("button", {
              type: "button", className: "vse-lang-btn",
              onClick: () => setLang(l => l === 'ru' ? 'en' : l === 'en' ? 'uz' : 'ru')
            }, React.createElement(SIcon, { name: "globe", size: 14 }), lang.toUpperCase())
          )
        ),
        React.createElement("div", { className: "vse-hero-body" },
          React.createElement("div", null,
            React.createElement("span", { className: "vse-eyebrow" }, React.createElement("i", null), ui('Умная энциклопедия веб-разработчика с ИИ', 'Smart AI Web Developer Encyclopedia', 'ИИ билан веб-дастурчи энциклопедияси')),
            React.createElement("h2", null, ui('От первого тега —', 'From first tag'), React.createElement("br", null), React.createElement("em", null, ui('до Full-Stack.', 'to Full-Stack.', 'Full-Stack гача.'))),
            React.createElement("p", null, ui('Выбери любой из 215 тегов HTML, свойств CSS и команд JavaScript — получи подробный конспект в тетрадь, синтаксис, консоль и живую практику с ИИ-проверкой.', 'Pick any of 215 HTML tags, CSS properties, and JS commands for a full notebook guide and live coding practice.', '215 та HTML, CSS ва JavaScript буйруқларидан бирини танланг — батафсил конспект ва жонли амалиёт олинг.'))
          ),
          React.createElement("div", { className: "vse-scene", "aria-hidden": "true" },
            React.createElement("div", { className: "vse-halo" }),
            React.createElement(HeroFx, null),
            React.createElement("div", { className: "vse-orbit" }),
            React.createElement("div", { className: "vse-browser-win" },
              React.createElement("div", { className: "vse-win-bar" },
                React.createElement("i", null), React.createElement("i", null), React.createElement("i", null),
                React.createElement("span", null, "LIVE STUDIO")
              ),
              React.createElement("div", { className: "vse-win-body" },
                React.createElement("div", { className: "vse-demo-h" }),
                React.createElement("div", { className: "vse-demo-p" }),
                React.createElement("div", { className: "vse-demo-grid" },
                  React.createElement("b", null, "HTML5"),
                  React.createElement("b", null, "CSS3"),
                  React.createElement("b", null, "JS / API")
                )
              )
            ),
            React.createElement("div", { className: "vse-code-pill" },
              React.createElement("span", { className: "vse-code-tag" }, "</>"),
              React.createElement("div", { className: "vse-code-lines" },
                React.createElement("code", null, "<h1>Full-Stack</h1>"),
                React.createElement("code", null, "display: grid; gap: 16px"),
                React.createElement("code", null, "await fetch('/api/data')")
              )
            ),
            React.createElement("div", { className: "vse-status-card" },
              React.createElement("span", { className: "vse-status-ic" }, React.createElement(SIcon, { name: "check", size: 16 })),
              React.createElement("div", null,
                React.createElement("small", null, ui('В каталоге', 'Library', 'Каталогда')),
                React.createElement("b", null, `${ALL_ITEMS.length} `, ui('команд', 'commands', 'буйруқ'))
              )
            ),
            React.createElement("div", { className: "vse-mini-badge" }, "HTML · CSS · JS")
          )
        )
      ),

      /* WORKBAR */
      React.createElement("div", { className: "vse-workbar" },
        React.createElement("button", {
          type: "button", className: `vse-cat-toggle ${catalogOpen ? 'active' : ''}`,
          onClick: () => setCatalogOpen(v => !v)
        },
          React.createElement(SIcon, { name: "layers", size: 16, style: { color: 'var(--vs-accent)' } }),
          React.createElement("span", null, ui('Каталог всех команд', 'All commands catalog', 'Барча буйруқлар каталоги')),
          React.createElement(SIcon, { name: "chevronDown", size: 16, style: { transform: catalogOpen ? 'rotate(180deg)' : 'none', transition: 'transform .22s' } })
        ),
        React.createElement("div", { className: "vse-gsearch", onBlur: e => { if (!e.currentTarget.contains(e.relatedTarget)) setGlobalOpen(false); } },
          React.createElement("span", { className: "vse-gsearch-ic" }, React.createElement(SIcon, { name: "search", size: 15 })),
          React.createElement("input", {
            value: globalQ,
            placeholder: ui('Поиск среди 215 команд (flex, fetch, table, map)…', 'Search 215 commands (flex, fetch, map)…', '215 буйруқ ичидан қидириш…'),
            onChange: e => { setGlobalQ(e.target.value); setGlobalOpen(true); },
            onFocus: () => setGlobalOpen(true),
            onKeyDown: e => {
              if (e.key === 'Enter' && globalQ.trim()) {
                e.preventDefault();
                if (globalMatches.length) { loadLessonFor(globalMatches[0], false); setGlobalQ(''); }
                else handleCustomGenerate(null, globalQ);
              }
            }
          }),
          globalQ && React.createElement("button", { type: "button", className: "vse-gsearch-clear", onClick: () => setGlobalQ('') },
            React.createElement(SIcon, { name: "x", size: 14 })),
          globalOpen && globalQ.trim() && React.createElement("div", { className: "vse-gsearch-drop" },
            globalMatches.length ? globalMatches.map(m => {
              const locked = !stageState.isItemUnlocked(m);
              return React.createElement("button", {
                key: m.name, type: "button", className: `vse-gsearch-item ${locked ? 'locked' : ''}`,
                onMouseDown: () => { loadLessonFor(m, false); if (!locked) setGlobalQ(''); }
              },
                React.createElement("span", { style: { display: 'flex', alignItems: 'center', gap: 8 } },
                  locked ? React.createElement(SIcon, { name: "lock", size: 12, style: { color: 'var(--vs-text-dim2)' } }) : React.createElement("span", { className: `vse-dot ${m.diff}` }),
                  React.createElement("b", { style: { fontFamily: 'Consolas,monospace', color: 'var(--vs-accent)' } }, m.name),
                  React.createElement("span", { style: { color: 'var(--vs-text-dim)' } }, m.short)
                ),
                React.createElement("span", { style: { fontSize: 10, fontWeight: 800, color: 'var(--vs-text-dim2)' } }, m.lang.toUpperCase())
              );
            }) : React.createElement("button", {
              type: "button", className: "vse-gsearch-item",
              onMouseDown: () => handleCustomGenerate(null, globalQ)
            }, React.createElement(SIcon, { name: "sparkles", size: 14, style: { color: 'var(--vs-accent)' } }), ui(`Создать ИИ-урок по «${globalQ}»`, `Generate AI lesson for "${globalQ}"`, `«${globalQ}» учун ИИ-дарс яратиш`))
          )
        ),
        React.createElement("span", { className: "vse-lib-count" }, `${progress.completed.length} / ${ALL_ITEMS.length} `, ui('освоено', 'mastered', 'ўзлаштирилди')),
        React.createElement("button", {
          type: "button", className: `vse-prog-btn ${profileOpen ? 'active' : ''}`,
          onClick: () => setProfileOpen(v => !v)
        },
          React.createElement(SIcon, { name: "chart", size: 15, style: { color: 'var(--vs-accent)' } }),
          React.createElement("span", null, `${progress.xp} XP · `, ui('Прогресс', 'Progress', 'Натижа'))
        )
      ),

      /* EXPANDABLE PROGRESS PANEL */
      profileOpen && React.createElement("div", { className: "vse-prog-panel" },
        React.createElement(ProfileCard, { name: userInfo.name || userInfo.email, xp: progress.xp, lvl, lvlPct, completed: progress.completed.length, total: ALL_ITEMS.length, streak: progress.streak, ui })
      ),

      /* EXPANDABLE 215-COMMAND CATALOG WITH FILTER PILLS & CATEGORY PROGRESS */
      catalogOpen && React.createElement("div", { className: "vse-catalog" },
        React.createElement("form", { className: "vse-ai-magic", onSubmit: handleCustomGenerate },
          React.createElement("span", { className: "vse-ai-magic-title" }, React.createElement(SIcon, { name: "sparkles", size: 15 }), ui('Магия ИИ:', 'AI Magic:', 'ИИ Сеҳри:')),
          React.createElement("input", {
            value: customCmd,
            onChange: e => setCustomCmd(e.target.value),
            placeholder: ui('Введи ЛЮБОЙ тег HTML, свойство CSS или метод JS (напр. backdrop-filter, Promise.all)…', 'Type ANY HTML tag, CSS property or JS method…', 'Исталган HTML, CSS ёки JS буйруғини киритинг…')
          }),
          React.createElement("button", { type: "submit", className: "vs-btn vs-primary", disabled: isGenerating || !customCmd.trim() },
            React.createElement(SIcon, { name: "sparkles", size: 14 }), ui('Сгенерировать урок', 'Generate lesson', 'Дарс яратиш')
          )
        ),
        React.createElement("div", { className: "vse-cat-filters" },
          React.createElement("div", { className: "vse-pill-row" },
            [['all', ui(`Все (${ALL_ITEMS.length})`, `All (${ALL_ITEMS.length})`, `Барчаси (${ALL_ITEMS.length})`)], ['html', 'HTML5'], ['css', 'CSS3'], ['js', 'JavaScript']].map(([id, lbl]) =>
              React.createElement("button", { key: id, type: "button", className: `vse-pill ${catLangFilter === id ? 'active' : ''}`, onClick: () => setCatLangFilter(id) }, lbl)
            )
          ),
          React.createElement("div", { className: "vse-pill-row" },
            [['all', ui('Все статусы', 'All', 'Барчаси')], ['todo', ui('Не изучено', 'To learn', 'Ўрганилмаган')], ['done', ui('Освоено', 'Mastered', 'Ўзлаштирилган')]].map(([id, lbl]) =>
              React.createElement("button", { key: id, type: "button", className: `vse-pill ${catStatusFilter === id ? 'active' : ''}`, onClick: () => setCatStatusFilter(id) }, lbl)
            )
          )
        ),
        React.createElement("div", { className: "vse-browser" },
          React.createElement("nav", { className: "vse-cats" },
            visibleCategories.map(cat => {
              const total = WEB_DATABASE[cat].length;
              const doneCnt = WEB_DATABASE[cat].filter(([n]) => progress.completed.includes(n)).length;
              const pct = Math.round((doneCnt / Math.max(1, total)) * 100);
              return React.createElement("button", {
                key: cat, type: "button",
                className: `vse-cat-btn ${selectedCat === cat ? 'active' : ''}`,
                style: { '--cat-color': CATEGORY_META[cat]?.color || '#b88cff' },
                onClick: () => { setSelectedCat(cat); setCatQuery(''); }
              },
                React.createElement("span", { className: "vsx-cat-ic" }, cat.split(' · ')[0]),
                React.createElement("div", { className: "vsx-cat-main" },
                  React.createElement("span", { className: "vsx-cat-name" }, cat.includes(' · ') ? cat.split(' · ').slice(1).join(' · ') : cat),
                  React.createElement("div", { className: "vse-cat-prog" }, React.createElement("i", { style: { width: `${pct}%` } })),
                  React.createElement("span", { className: "vsx-cat-sub" }, `${total} ${ui('команд', 'commands', 'буйруқ')} · ${pct}%`)
                ),
                React.createElement("b", { className: doneCnt >= total ? 'full' : '' }, `${doneCnt}/${total}`)
              );
            })
          ),
          React.createElement("div", { className: "vse-items-pane" },
            React.createElement("div", { className: "vse-items-head" },
              React.createElement("h3", null, selectedCat),
              React.createElement("span", { style: { fontSize: 11.5, fontWeight: 700, color: 'var(--vs-text-dim)' } }, `${catItems.length} / ${(WEB_DATABASE[selectedCat] || []).length}`)
            ),
            React.createElement("div", { className: "vse-items-filter" },
              React.createElement(SIcon, { name: "search", size: 14 }),
              React.createElement("input", { value: catQuery, onChange: e => setCatQuery(e.target.value), placeholder: ui('Фильтр внутри категории…', 'Filter in category…', 'Тоифа ичида қидириш…') })
            ),
            React.createElement("div", { className: "vse-items-scroll" },
              React.createElement("div", { className: "vse-items-grid" },
                catItems.map(item => {
                  const isDone = progress.completed.includes(item.name);
                  const isAct = activeItem?.name === item.name;
                  const lockReason = stageState.getItemLockReason(item, ui);
                  const isLocked = !!lockReason;
                  return React.createElement("button", {
                    key: item.name, type: "button",
                    title: lockReason || item.short,
                    className: `vse-item-btn ${isAct ? 'active' : ''} ${isDone ? 'done' : ''} ${isLocked ? 'locked' : ''}`,
                    onClick: () => loadLessonFor(item, false)
                  },
                    React.createElement("div", { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: 6 } },
                      React.createElement("span", { className: "vse-item-code" }, item.name),
                      isDone
                        ? React.createElement("span", { className: "vsx-done" }, React.createElement(SIcon, { name: "check", size: 12 }))
                        : isLocked
                          ? React.createElement(SIcon, { name: "lock", size: 12, style: { color: 'var(--vs-text-dim2)' } })
                          : React.createElement("span", { className: `vse-dot ${item.diff}` })
                    ),
                    React.createElement("span", { className: "vse-item-short" }, item.short)
                  );
                })
              )
            )
          )
        )
      ),

      /* MAIN CONTENT AREA */
      React.createElement("div", { className: "vse-body" },
        mode === 'learn' && React.createElement("div", { className: "vse-roadmap" },
          React.createElement("div", { className: "vse-rm-top" },
            React.createElement("div", { className: "vse-rm-stages" },
              stageState.stages.map(st => {
                const unlocked = stageState.isStageUnlocked(st.id);
                const isCur = stageState.currentStage === st.id;
                return React.createElement("button", {
                  key: st.id, type: "button",
                  className: `vse-rm-stage ${isCur ? 'active' : ''} ${st.completed ? 'done' : ''} ${!unlocked ? 'locked' : ''}`,
                  style: { '--st-c': st.accent },
                  onClick: () => {
                    if (!unlocked) {
                      const prev = stageState.stages[st.num - 2];
                      showToast('🔒 ' + ui(
                        `Сначала заверши ${prev.title.ru} (${prev.doneCount}/${prev.total})`,
                        `Finish ${prev.title.en} (${prev.doneCount}/${prev.total}) first`,
                        `Аввал ${prev.title.uz} (${prev.doneCount}/${prev.total}) ни тугатинг`
                      ));
                      return;
                    }
                    const nextT = st.topics.find(t => !stageState.doneSet.has(t)) || st.topics[0];
                    const it = ITEM_MAP[nextT.toLowerCase()];
                    if (it) loadLessonFor(it, false);
                  }
                },
                  React.createElement("span", { className: "vse-rm-dot" },
                    st.completed ? React.createElement(SIcon, { name: "check", size: 12 })
                      : !unlocked ? React.createElement(SIcon, { name: "lock", size: 11 })
                        : st.num
                  ),
                  React.createElement("span", { className: "vse-rm-meta" },
                    React.createElement("span", null, st.title[lang] || st.title.ru),
                    React.createElement("small", null, `${st.doneCount}/${st.total} · ${st.subtitle[lang] || st.subtitle.ru}`)
                  )
                );
              })
            ),
            React.createElement("button", {
              type: "button", className: "vs-btn vs-btn-sm vs-primary",
              onClick: () => loadLessonFor(stageState.nextCoreItem, false)
            }, React.createElement(SIcon, { name: "play", size: 12 }), ui(`Следующий шаг: ${stageState.nextCoreItem?.name}`, `Next step: ${stageState.nextCoreItem?.name}`, `Кейинги қадам: ${stageState.nextCoreItem?.name}`))
          ),
          React.createElement("div", { className: "vse-rm-steps" },
            stageState.activeStageObj.topics.map((tName, idx) => {
              const it = ITEM_MAP[tName.toLowerCase()];
              const done = stageState.doneSet.has(tName);
              const act = activeItem?.name === tName;
              const unlocked = it ? stageState.isItemUnlocked(it) : false;
              return React.createElement("button", {
                key: tName, type: "button",
                className: `vse-rm-step ${act ? 'active' : ''} ${done ? 'done' : ''} ${!unlocked ? 'locked' : ''}`,
                onClick: () => it && loadLessonFor(it, false)
              },
                done ? React.createElement(SIcon, { name: "check", size: 11 })
                  : !unlocked ? React.createElement(SIcon, { name: "lock", size: 10 })
                    : React.createElement("span", null, `${idx + 1}.`),
                React.createElement("span", null, tName)
              );
            })
          )
        ),
        mode === 'learn' ? (
          isGenerating ? React.createElement("div", { className: "vse-skel" },
            React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 10, color: 'var(--vs-accent)', fontWeight: 700, fontSize: 14 } },
              React.createElement(SIcon, { name: "sparkles", size: 18 }),
              ui(`ИИ готовит подробный конспект и практику для ${activeItem?.name}…`, `AI is building full guide & practice for ${activeItem?.name}…`, `ИИ ${activeItem?.name} учун батафсил дарс тайёрламоқда…`)
            ),
            React.createElement("div", { className: "vse-skel-bar", style: { width: '42%', height: 26 } }),
            React.createElement("div", { className: "vse-skel-bar", style: { width: '92%' } }),
            React.createElement("div", { className: "vse-skel-bar", style: { width: '80%' } }),
            React.createElement("div", { className: "vse-skel-bar", style: { width: '100%', height: 150, marginTop: 10 } })
          ) : genError ? React.createElement("div", { className: "vse-skel", style: { alignItems: 'center', justifyContent: 'center', textAlign: 'center' } },
            React.createElement(SIcon, { name: "alert", size: 32, style: { color: 'var(--vs-rose)' } }),
            React.createElement("strong", null, genError),
            React.createElement("button", { type: "button", className: "vs-btn vs-primary", onClick: () => loadLessonFor(activeItem, true) }, ui('Повторить', 'Retry', 'Қайта уриниш'))
          ) : lesson && React.createElement("div", { className: "vse-lesson" },
            React.createElement("div", { className: "vse-lesson-head" },
              React.createElement("div", { className: "vse-lesson-id" },
                React.createElement("span", { className: `vse-emblem lang-${lesson.lang}` }, (lesson.lang || 'web').toUpperCase()),
                React.createElement("div", null,
                  React.createElement("span", { className: "vse-eyebrow" }, activeItem?.category || ui('Урок VS School', 'VS School Lesson', 'VS School дарси')),
                  React.createElement("h1", { className: "vse-lesson-title" }, lesson.name),
                  React.createElement("div", { className: "vse-lesson-en" }, lesson.enName || '')
                )
              ),
              React.createElement("div", { className: "vse-badges" },
                (() => { const arr = WEB_DATABASE[activeItem?.category] || []; const ix = arr.findIndex(r => r[0] === activeItem?.name); return ix >= 0 ? React.createElement("span", { className: "vse-badge pos" }, `№ ${ix + 1} / ${arr.length}`) : null; })(),
                React.createElement("span", { className: `vse-badge ${lesson.difficulty || 'medium'}` },
                  lesson.difficulty === 'easy' ? ui('Легко', 'Easy', 'Осон') : lesson.difficulty === 'hard' ? ui('Сложно', 'Hard', 'Мураккаб') : ui('Средне', 'Medium', 'Ўртача')),
                React.createElement("span", { className: "vse-badge xp" }, React.createElement(SIcon, { name: "bolt", size: 13 }), `+${lesson.xp} XP`),
                React.createElement("div", { className: "vse-mastery" },
                  React.createElement("span", null, ui('Освоение:', 'Mastery:', 'Ўзлаштириш:')),
                  React.createElement("i", { className: masteryCount > 0 ? 'on' : '' }),
                  React.createElement("i", { className: masteryCount > 1 ? 'on' : '' }),
                  React.createElement("b", null, `${Math.min(masteryCount, REQUIRED_MASTERY)}/${REQUIRED_MASTERY}`)
                ),
                React.createElement("div", { className: "vse-nav-mini" },
                  React.createElement("button", { type: "button", className: "vs-btn vs-btn-sm", title: ui('Предыдущая команда', 'Previous', 'Олдинги'), onClick: () => stepCommand(-1) }, React.createElement(SIcon, { name: "arrowLeft", size: 13 })),
                  React.createElement("button", { type: "button", className: "vs-btn vs-btn-sm", title: ui('Случайная команда', 'Random', 'Тасодифий'), onClick: randomCommand }, React.createElement(SIcon, { name: "shuffle", size: 13 })),
                  React.createElement("button", { type: "button", className: "vs-btn vs-btn-sm", title: ui('Следующая команда', 'Next', 'Кейинги'), onClick: () => stepCommand(1) }, React.createElement(SIcon, { name: "arrowRight", size: 13 }))
                )
              )
            ),

            React.createElement("div", { className: "vse-split" },
              /* LEFT: FULL NOTEBOOK THEORY */
              React.createElement("div", { className: "vse-theory-col" },
                React.createElement("div", { className: "vse-sec-head" },
                  React.createElement("div", { className: "vse-sec-left" },
                    React.createElement("span", { className: "vse-sec-ic" }, React.createElement(SIcon, { name: "book", size: 16 })),
                    React.createElement("div", null,
                      React.createElement("b", null, ui('Полный конспект для тетради', 'Full Notebook Guide', 'Дафтар учун тўлиқ конспект')),
                      React.createElement("div", { className: "vsx-pills" },
                        [
                          ['def', ui('Определение', 'Definition', 'Таъриф'), '#8bc0f0'],
                          ['syn', ui('Синтаксис', 'Syntax', 'Синтаксис'), '#5eead4'],
                          Array.isArray(lesson.params) && lesson.params.length > 0 ? ['par', ui('Параметры', 'Parameters', 'Параметрлар'), '#fbbf24'] : null,
                          lesson.remember ? ['rem', ui('Запомнить', 'Remember', 'Эслаб қолинг'), '#c4a1ff'] : null
                        ].filter(Boolean).map(([id, lbl, c]) => React.createElement("button", {
                          key: id, type: "button", className: "vsx-pill", style: { '--pc': c },
                          onClick: ev => { const col = ev.currentTarget.closest('.vse-theory-col'); const t = col && col.querySelector('[data-vsx="' + id + '"]'); if (t && t.scrollIntoView) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
                        }, React.createElement("i", null), lbl))
                      )
                    )
                  ),
                  React.createElement("button", { type: "button", className: "vs-btn vs-btn-sm", onClick: copyNotebook },
                    React.createElement(SIcon, { name: "copy", size: 12 }), ui('Конспект', 'Copy all', 'Нусха'))
                ),
                React.createElement("div", { "data-vsx": "def", style: { display: 'flex', flexDirection: 'column', gap: 10 } },
                  React.createElement("div", { className: "vsx-label", style: { '--lc': '#8bc0f0', '--lc-bg': 'rgba(139,192,240,.14)' } },
                    React.createElement("span", null, React.createElement(SIcon, { name: "book", size: 13 })), ui('Определение', 'Definition', 'Таъриф')),
                  React.createElement(TheoryDef, { text: tText(lesson.def) })
                ),
                React.createElement(SyntaxCard, {
                  lesson, ui, copied,
                  tab: synTab.name === lesson.name ? synTab.tab : 'code',
                  setTab: t => setSynTab({ name: lesson.name, tab: t }),
                  onCopy: () => {
                    navigator.clipboard?.writeText(lesson.syntax || '');
                    setCopied(true); showToast(ui('Синтаксис скопирован', 'Copied', 'Нусха олинди'));
                    setTimeout(() => setCopied(false), 1500);
                  },
                  onCopyLine: line => { navigator.clipboard?.writeText(line); showToast(ui('Строка скопирована', 'Line copied', 'Қатор нусхаланди')); }
                }),
                Array.isArray(lesson.params) && lesson.params.length > 0 && React.createElement(ParamsList, { params: lesson.params, ui }),
                lesson.remember && React.createElement(NoteCard, { text: tText(lesson.remember), ui }),
                !practiceUnlocked && React.createElement("div", { className: "vse-theory-ready-bar" },
                  React.createElement("span", null, ui('Шаг 1 из 2: прочитал объяснение и разобрал пример?', 'Step 1 of 2: read the explanation & example?', '1/2-қадам: тушунтириш ва мисолни ўқидингизми?')),
                  React.createElement("button", {
                    type: "button", className: "vs-btn vs-btn-sm vs-primary",
                    onClick: () => {
                      setPracticeUnlocked(true);
                      setQuest(q => ({ ...q, read: true }));
                      setTimeout(() => {
                        const ta = Array.from(document.querySelectorAll('.vs-studio .vs-code-ta')).find(t => t.offsetParent !== null);
                        if (ta) { ta.focus(); if (ta.scrollIntoView) ta.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
                      }, 60);
                    }
                  }, ui('Понятно — перейти к практике', 'Got it — start practice', 'Тушунарли — амалиётга ўтиш'), React.createElement(SIcon, { name: "arrowRight", size: 13 }))
                )
              ),

              /* RIGHT: LIVE CODE PRACTICE + PREVIEW + CONSOLE */
              React.createElement("div", { className: "vse-practice-col" },
                React.createElement("div", { className: "vse-sec-head" },
                  React.createElement("div", { className: "vse-sec-left" },
                    React.createElement("span", { className: "vse-sec-ic", style: { color: 'var(--vs-mint)', background: 'rgba(45,212,191,.14)' } }, React.createElement(SIcon, { name: "target", size: 16 })),
                    React.createElement("div", null,
                      React.createElement("b", null, ui('Твоя практика', 'Your Practice', 'Сизнинг амалиётингиз')),
                      React.createElement("small", null, ui('Пиши код — предпросмотр и консоль обновляются вживую', 'Write code — live preview & console update automatically', 'Код ёзинг — натижа жонли янгиланади'))
                    )
                  ),
                  React.createElement("button", {
                    type: "button", className: `vs-btn vs-btn-sm ${autoRun ? 'vs-primary' : ''}`,
                    onClick: () => setAutoRun(a => !a)
                  }, autoRun ? ui('Авто: ВКЛ', 'Auto: ON', 'Авто: ЁҚ') : ui('Авто: ВЫКЛ', 'Auto: OFF', 'Авто: ЎЧ'))
                ),
                React.createElement(TaskBox, { text: tText(lesson.taskDesc), ui, xp: lesson.xp }),

                !practiceUnlocked ? React.createElement("div", { className: "vse-practice-lock" },
                  React.createElement(SIcon, { name: "book", size: 28, style: { color: 'var(--vs-accent)' } }),
                  React.createElement("strong", null, ui('Сначала изучи теорию и пример слева', 'Read the explanation & example first', 'Аввал чапдаги назария ва мисолни ўқинг')),
                  React.createElement("p", null, ui('Мы изучаем код шаг за шагом: сначала разбери, как работает новая конструкция, а затем нажми кнопку ниже, чтобы открыть редактор.', 'We learn step by step: understand the new construct first, then open the code editor.', 'Қадамма-қадам ўрганамиз: аввал янги тегни тушуниб олинг, сўнг редакторни очинг.')),
                  React.createElement("button", {
                    type: "button", className: "vs-btn vs-primary",
                    onClick: () => { setPracticeUnlocked(true); setQuest(q => ({ ...q, read: true })); }
                  }, ui('Открыть редактор и выполнить задание', 'Open editor & start practice', 'Редакторни очиш'), React.createElement(SIcon, { name: "arrowRight", size: 14 }))
                ) : React.createElement("div", { className: "vse-studio-box" },
                  React.createElement("div", { className: "vse-tabs-bar" },
                    React.createElement("div", { className: "vse-file-tabs" },
                      stageState.unlockedLangs.map(l => React.createElement("button", {
                        key: l, type: "button",
                        className: `vse-file-tab ${activeTab === l ? 'active' : ''}`,
                        onClick: () => setActiveTab(l)
                      }, React.createElement("span", { className: "vse-file-dot", style: { background: LANG_META[l].accent } }), LANG_META[l].short)),
                      stageState.unlockedLangs.length < 3 && React.createElement("span", { className: "vse-stage-pill-info" },
                        React.createElement(SIcon, { name: "lock", size: 11 }),
                        stageState.unlockedLangs.length === 1
                          ? ui('Только HTML (CSS откроется на Этапе 2)', 'HTML only (CSS unlocks in Stage 2)', 'Фақат HTML (CSS 2-босқичда очилади)')
                          : ui('HTML + CSS (JS откроется на Этапе 3)', 'HTML + CSS (JS unlocks in Stage 3)', 'HTML + CSS (JS 3-босқичда очилади)')
                      )
                    ),
                    React.createElement("div", { style: { display: 'flex', gap: 5, alignItems: 'center' } },
                      [['code', 'Код'], ['split', 'Рядом'], ['preview', 'Сайт']].map(([vId, lbl]) => React.createElement("button", {
                        key: vId, type: "button", className: `vse-file-tab ${edView === vId ? 'active' : ''}`,
                        onClick: () => setEdView(vId)
                      }, lbl)),
                      React.createElement("button", { type: "button", className: "vs-btn vs-btn-sm", onClick: runPreview },
                        React.createElement(SIcon, { name: "play", size: 12 }), ui('Запуск', 'Run', 'Ишга тушириш'))
                    )
                  ),
                  React.createElement("div", { className: `vse-ed-grid view-${edView}` },
                    edView !== 'preview' && React.createElement("div", { className: "vse-ed-wrap" },
                      stageState.unlockedLangs.map(l => React.createElement(EditorPane, {
                        key: l, lang: l, value: code[l], isActive: activeTab === l,
                        onChange: v => updateEditor(l, v),
                        onKeyDown: e => handleKeyDown(e, l),
                        onScroll: () => handleScrollSync(l),
                        taRef: el => taRefs.current[l] = el,
                        preRef: el => preRefs.current[l] = el,
                        gutterRef: el => gutterRefs.current[l] = el
                      }))
                    ),
                    edView !== 'code' && React.createElement("div", { className: "vse-prev-wrap" },
                      React.createElement("iframe", {
                        key: runVer, ref: iframeRef, srcDoc, title: "VS School Preview",
                        sandbox: "allow-scripts allow-modals", referrerPolicy: "no-referrer"
                      })
                    )
                  ),
                  consoleLogs.length > 0 && React.createElement("div", { className: "vse-console" },
                    React.createElement("div", { className: "vse-console-head" },
                      React.createElement("span", null, ui('Консоль JS', 'JS Console', 'JS Консол')),
                      React.createElement("button", { type: "button", style: { fontSize: 10, color: '#a78bfa' }, onClick: () => setConsoleLogs([]) }, ui('Очистить', 'Clear', 'Тозалаш'))
                    ),
                    consoleLogs.map(c => React.createElement("div", { key: c.id, className: `vse-console-line ${c.kind}` }, `> ${c.text}`))
                  )
                ),

                hintsEnabled && hintLvl > 0 && React.createElement("div", { className: "vse-hint-box" },
                  (lesson.hints?.[lang] || lesson.hints?.ru || []).slice(0, hintLvl).map((h, i) => React.createElement("div", { key: i },
                    React.createElement("strong", null, `${ui('Подсказка', 'Hint', 'Ёрдам')} ${i + 1}: `), h
                  )),
                  hintLvl >= 3 && lesson.solution && React.createElement("div", { style: { marginTop: 4 } },
                    React.createElement("button", {
                      type: "button", className: "vs-btn vs-btn-sm",
                      onClick: () => { applyCode({ ...codeRef.current, ...lesson.solution }, lesson.lang); showToast(ui('Эталонное решение подставлено', 'Solution inserted', 'Ечим қўйилди')); }
                    }, React.createElement(SIcon, { name: "eye", size: 13 }), ui('Подставить решение в редактор', 'Insert solution', 'Ечимни редакторга қўйиш'))
                  )
                ),

                checkRes && React.createElement("div", { className: `vse-result ${checkRes.ok ? 'ok' : 'bad'}` },
                  React.createElement("span", null, checkRes.msg),
                  checkRes.ok && React.createElement("div", { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                    React.createElement("button", { type: "button", className: "vs-btn vs-btn-sm", onClick: () => loadLessonFor(activeItem, true) },
                      React.createElement(SIcon, { name: "refresh", size: 13 }), ui('Ещё задача', 'Another task', 'Яна вазифа')),
                    React.createElement("button", { type: "button", className: "vs-btn vs-btn-sm vs-primary", onClick: () => stepCommand(1) },
                      ui('Следующая команда', 'Next command', 'Кейинги буйруқ'), React.createElement(SIcon, { name: "arrowRight", size: 13 }))
                  )
                ),

                React.createElement("div", { className: "vse-actions" },
                  React.createElement("button", { type: "button", className: "vs-btn", onClick: () => loadLessonFor(activeItem, true) },
                    React.createElement(SIcon, { name: "refresh", size: 14 }), ui('Другая задача', 'New task', 'Бошқа вазифа')),
                  hintsEnabled && React.createElement("button", { type: "button", className: "vs-btn", disabled: hintLvl >= 3, onClick: () => setHintLvl(h => Math.min(3, h + 1)) },
                    React.createElement(SIcon, { name: "bulb", size: 14 }), `${ui('Подсказка', 'Hint', 'Ёрдам')} ${hintLvl > 0 ? `(${hintLvl}/3)` : ''}`),
                  React.createElement("button", { type: "button", className: "vs-btn vs-primary", disabled: isChecking, onClick: checkPractice },
                    React.createElement(SIcon, { name: "check", size: 15 }), isChecking ? ui('Проверяем…', 'Checking…', 'Текширилмоқда…') : ui('Проверить решение', 'Check solution', 'Текшириш'))
                ),
                (() => {
                  const ok = !!(checkRes && checkRes.ok);
                  const bad = !!(checkRes && !checkRes.ok);
                  const starter = lesson.starter || {};
                  const edited = ['html', 'css', 'js'].some(k => vsxStrip(code[k]) !== vsxStrip(starter[k]));
                  const ranNow = edited && quest.ranCode === JSON.stringify(code);
                  const flags = [ok || quest.read, ok || ranNow, ok];
                  const cur = flags.findIndex(x => !x);
                  const pct = Math.round((flags.filter(Boolean).length / 3) * 100);
                  const texts = [
                    ui('Изучи конспект слева', 'Read the guide', 'Конспектни ўқинг'),
                    ui('Напиши код и запусти его', 'Write code and run it', 'Код ёзинг ва ишга туширинг'),
                    bad ? ui('Решение не принято — поправь код и проверь снова', 'Not accepted — fix the code and check again', 'Қабул қилинмади — тузатинг ва қайта текширинг') : ui('Нажми «Проверить решение»', 'Press “Check solution”', '«Текшириш» тугмасини босинг')
                  ];
                  const goTo = n => {
                    if (n === 0) {
                      const c = document.querySelector('.vs-studio .vse-theory-col');
                      if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      setQuest(q => (q.read ? q : { ...q, read: true }));
                    } else if (n === 1) {
                      const ta = Array.from(document.querySelectorAll('.vs-studio .vs-code-ta')).find(t => t.offsetParent !== null);
                      if (ta) { ta.focus(); if (ta.scrollIntoView) ta.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
                    } else {
                      const b = document.querySelector('.vs-studio .vse-actions .vs-primary');
                      if (b) { if (b.scrollIntoView) b.scrollIntoView({ behavior: 'smooth', block: 'center' }); b.classList.add('vsx-attn'); setTimeout(() => b.classList.remove('vsx-attn'), 1700); }
                    }
                  };
                  const lastLine = ok ? [ui('решение верно — XP начислены', 'solution accepted — XP added', 'ечим тўғри — XP қўшилди'), 'ok']
                    : bad ? [ui('есть ошибки — исправь и проверь снова', 'issues found — fix and check again', 'хатолар бор — тузатинг'), 'bad']
                    : ranNow ? [ui('код запущен — жду проверку', 'code is running — waiting for check', 'код ишга тушди — текширувни кутяпман'), '']
                    : edited ? [ui('пишешь код… запусти его', 'typing… run it', 'код ёзилмоқда… ишга туширинг'), '']
                    : [ui('жду твой код', 'waiting for your code', 'кодингизни кутяпман'), ''];
                  return React.createElement("div", { className: `vsx-quest ${ok ? 'complete' : ''}` },
                    React.createElement("div", { className: "vsx-quest-head" },
                      React.createElement("span", { className: "vsx-quest-title" }, React.createElement(SIcon, { name: ok ? "check" : "target", size: 15 }), ok ? ui('Квест выполнен!', 'Quest complete!', 'Квест бажарилди!') : ui('Квест урока', 'Lesson quest', 'Дарс квести')),
                      React.createElement("span", { className: "vsx-xp" }, React.createElement(SIcon, { name: ok ? "check" : "bolt", size: 12 }), ok ? `+${lesson.xp || 100} XP ${ui('получено', 'earned', 'олинди')}` : `+${lesson.xp || 100} XP`)
                    ),
                    React.createElement("div", { className: "vsx-qbar" }, React.createElement("i", { style: { '--w': pct + '%' } })),
                    React.createElement("div", { className: "vsx-steps" },
                      flags.map((d, n) => React.createElement("button", {
                        key: n, type: "button", style: { '--i': n },
                        className: `vsx-step ${d ? 'done' : ''} ${n === cur ? 'current' : ''} ${n === 2 && bad ? 'bad' : ''}`,
                        onClick: () => goTo(n)
                      },
                        React.createElement("span", { className: "vsx-step-dot" }, d ? React.createElement(SIcon, { name: "check", size: 12 }) : n + 1),
                        React.createElement("span", null, texts[n]),
                        React.createElement("span", { className: "vsx-step-tag" }, d ? ui('готово', 'done', 'тайёр') : (n === 2 && bad) ? ui('ещё раз', 'retry', 'яна') : n === cur ? ui('сейчас', 'now', 'ҳозир') : '')
                      ))
                    ),
                    ok && React.createElement("div", { className: "vsx-win" },
                      React.createElement("svg", { viewBox: "0 0 24 24", width: 38, height: 38, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" },
                        React.createElement("circle", { cx: 12, cy: 12, r: 10.5 }), React.createElement("path", { d: "M7.5 12.5l3 3 6-6.5" })),
                      React.createElement("div", null,
                        React.createElement("b", null, ui('Команда освоена', 'Command mastered', 'Буйруқ ўзлаштирилди')),
                        React.createElement("span", null, ui('Жми «Следующая команда» или возьми ещё задачу — квест сбросится сам.', 'Hit “Next command” or take another task — the quest resets itself.', '«Кейинги буйруқ»ни босинг — квест ўзи янгиланади.')))
                    ),
                    React.createElement("div", { className: "vsx-keys" },
                      React.createElement("span", null, React.createElement("kbd", null, "Ctrl"), "+", React.createElement("kbd", null, "Enter"), ui('запуск', 'run', 'ишга тушириш')),
                      React.createElement("span", null, React.createElement("kbd", null, "Tab"), ui('отступ', 'indent', 'чекиниш')),
                      hintsEnabled && React.createElement("span", null, React.createElement("kbd", null, React.createElement(SIcon, { name: "bulb", size: 11 })), ui('3 подсказки', '3 hints', '3 та ёрдам'))
                    ),
                    React.createElement("div", { className: "vsx-master" },
                      React.createElement("span", null, ui('Освоение', 'Mastery', 'Ўзлаштириш')),
                      React.createElement("div", null, Array.from({ length: REQUIRED_MASTERY }, (_, n) => React.createElement("i", { key: n, className: masteryCount > n ? 'on' : '' }))),
                      React.createElement("span", null, `${Math.min(masteryCount, REQUIRED_MASTERY)}/${REQUIRED_MASTERY}`)
                    ),
                    React.createElement("div", { className: "vsx-term" },
                      React.createElement("div", { className: "vsx-tl", style: { '--i': 0 } }, React.createElement("b", null, "$ "), `${ui('урок загружен', 'lesson loaded', 'дарс юкланди')}: ${lesson.name}`),
                      React.createElement("div", { className: "vsx-tl", style: { '--i': 1 } }, React.createElement("b", null, "$ "), ui('предпросмотр готов', 'live preview ready', 'натижа тайёр')),
                      React.createElement("div", { key: lastLine[0], className: `vsx-tl last ${lastLine[1]}`, style: { '--i': 2 } }, React.createElement("b", null, "$ "), lastLine[0]),
                      React.createElement("div", { className: "vsx-wave", "aria-hidden": "true" }, Array.from({ length: 30 }, (_, n) => React.createElement("i", { key: n, style: { '--i': n } })))
                    )
                  );
                })()
              )
            )
          )
        ) : (
          /* FREE SANDBOX MODE ("Мой сайт") WITH DESKTOP / MOBILE PREVIEW + CONSOLE */
          React.createElement("div", { className: "vse-lesson" },
            React.createElement("div", { className: "vse-lesson-head" },
              React.createElement("div", { className: "vse-lesson-id" },
                React.createElement("span", { className: "vse-emblem" }, "</>"),
                React.createElement("div", null,
                  React.createElement("span", { className: "vse-eyebrow" }, ui('СВОБОДНАЯ СТУДИЯ', 'FREE STUDIO', 'ЭРКИН СТУДИЯ')),
                  React.createElement("h1", { className: "vse-lesson-title" }, ui('Мой сайт · Песочница', 'My Site · Sandbox', 'Менинг сайтим · Қумдон'))
                )
              ),
              React.createElement("div", { className: "vse-badges" },
                React.createElement("button", { type: "button", className: "vs-btn", onClick: () => { const blank = { html: '<h1>Чистый лист</h1>\n<p>Начни писать свой код.</p>', css: 'body { font-family: "Segoe UI", sans-serif; padding: 24px; background: #141122; color: #f5f0ff; }', js: '' }; sandboxRef.current = blank; applyCode(blank, 'html'); } },
                  React.createElement(SIcon, { name: "trash", size: 14 }), ui('Чистый лист', 'Blank page', 'Тозалаш')),
                React.createElement("button", { type: "button", className: "vs-btn", onClick: downloadHtml },
                  React.createElement(SIcon, { name: "download", size: 14 }), ui('Скачать .html', 'Download .html', '.html юклаш')),
                React.createElement("button", { type: "button", className: "vs-btn vs-primary", onClick: runPreview },
                  React.createElement(SIcon, { name: "play", size: 14 }), ui('Запустить', 'Run', 'Ишга тушириш'))
              )
            ),
            React.createElement("div", { className: "vse-tabs-bar" },
              React.createElement("div", { className: "vse-file-tabs" },
                LANGS.map(l => React.createElement("button", {
                  key: l, type: "button",
                  className: `vse-file-tab ${activeTab === l ? 'active' : ''}`,
                  onClick: () => setActiveTab(l)
                }, React.createElement("span", { className: "vse-file-dot", style: { background: LANG_META[l].accent } }), LANG_META[l].file))
              ),
              React.createElement("div", { style: { display: 'flex', gap: 5, alignItems: 'center' } },
                React.createElement("button", { type: "button", className: `vse-file-tab ${!mobilePreview ? 'active' : ''}`, title: 'ПК', onClick: () => setMobilePreview(false) }, React.createElement(SIcon, { name: "monitor", size: 14 })),
                React.createElement("button", { type: "button", className: `vse-file-tab ${mobilePreview ? 'active' : ''}`, title: 'Телефон (375px)', onClick: () => setMobilePreview(true) }, React.createElement(SIcon, { name: "phone", size: 14 })),
                [['code', 'Код'], ['split', 'Рядом'], ['preview', 'Сайт']].map(([vId, lbl]) => React.createElement("button", {
                  key: vId, type: "button", className: `vse-file-tab ${edView === vId ? 'active' : ''}`,
                  onClick: () => setEdView(vId)
                }, lbl))
              )
            ),
            React.createElement("div", { className: `vse-ed-grid view-${edView}`, style: { minHeight: 460 } },
              edView !== 'preview' && React.createElement("div", { className: "vse-ed-wrap", style: { height: 480 } },
                LANGS.map(l => React.createElement(EditorPane, {
                  key: l, lang: l, value: code[l], isActive: activeTab === l,
                  onChange: v => updateEditor(l, v),
                  onKeyDown: e => handleKeyDown(e, l),
                  onScroll: () => handleScrollSync(l),
                  taRef: el => taRefs.current[l] = el,
                  preRef: el => preRefs.current[l] = el,
                  gutterRef: el => gutterRefs.current[l] = el
                }))
              ),
              edView !== 'code' && React.createElement("div", { className: `vse-prev-wrap ${mobilePreview ? 'mobile' : ''}`, style: { height: 480 } },
                React.createElement("iframe", {
                  key: runVer, ref: iframeRef, srcDoc, title: "VS School Sandbox",
                  sandbox: "allow-scripts allow-modals", referrerPolicy: "no-referrer"
                })
              )
            ),
            consoleLogs.length > 0 && React.createElement("div", { className: "vse-console" },
              React.createElement("div", { className: "vse-console-head" },
                React.createElement("span", null, ui('Консоль JS', 'JS Console', 'JS Консол')),
                React.createElement("button", { type: "button", style: { fontSize: 10, color: '#a78bfa' }, onClick: () => setConsoleLogs([]) }, ui('Очистить', 'Clear', 'Тозалаш'))
              ),
              consoleLogs.map(c => React.createElement("div", { key: c.id, className: `vse-console-line ${c.kind}` }, `> ${c.text}`))
            )
          )
        )
      ),

      toast && React.createElement("div", { key: toastSeq.current, className: `vse-toast ${/XP/.test(toast) ? 'xp' : ''}`, role: "status" },
        React.createElement("span", { className: "vse-toast-ic" }, React.createElement(SIcon, { name: /XP/.test(toast) ? 'bolt' : 'check', size: 17 })),
        React.createElement("div", { className: "vse-toast-body" },
          React.createElement("small", null, /XP/.test(toast) ? ui('Награда', 'Reward', 'Мукофот') : ui('Готово', 'Done', 'Тайёр')),
          React.createElement("b", null, toast)
        ),
        React.createElement("i", { className: "vse-toast-bar" })
      )
    );
  };

  Object.assign(window, { CodePlayground });
})();