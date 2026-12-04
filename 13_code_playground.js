function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// VS School Encyclopedia & AI Studio — Ultimate LMS. Self-contained React 18 UMD module.
(function () {
  'use strict';

  const { useState, useEffect, useRef, useMemo, useCallback } = React;
  const REQUIRED_MASTERY = 2;

  /* =====================================================================
     1. ПОЛНАЯ ЭНЦИКЛОПЕДИЯ WEB-РАЗРАБОТКИ (215 КОМАНД HTML5 / CSS3 / JS / DOM / API)
     ===================================================================== */
  const WEB_DATABASE = {"HTML · Текст и заголовки": [["<h1>–<h6>", "html", "easy", "Заголовки 6 уровней"], ["<p>", "html", "easy", "Абзац текста"], ["<span>", "html", "easy", "Строчный контейнер"], ["<strong>", "html", "easy", "Важный жирный текст"], ["<em>", "html", "easy", "Логический курсив"], ["<mark>", "html", "easy", "Выделение маркером"], ["<small>", "html", "easy", "Мелкий примечательный текст"], ["<blockquote>", "html", "easy", "Блочная цитата"], ["<q>", "html", "easy", "Строчная цитата"], ["<code>", "html", "easy", "Фрагмент кода"], ["<pre>", "html", "easy", "Предформатированный текст"], ["<br>", "html", "easy", "Перенос строки"], ["<hr>", "html", "easy", "Горизонтальный разделитель"], ["<abbr>", "html", "medium", "Аббревиатура с title"], ["<time>", "html", "medium", "Машиночитаемая дата/время"], ["<sup>", "html", "easy", "Верхний индекс (степень)"], ["<sub>", "html", "easy", "Нижний индекс (формула)"], ["<del> / <ins>", "html", "medium", "Удалённый и добавленный текст"]], "HTML · Списки, ссылки и медиа": [["<ul>", "html", "easy", "Маркированный список"], ["<ol>", "html", "easy", "Нумерованный список"], ["<li>", "html", "easy", "Пункт списка"], ["<dl> / <dt> / <dd>", "html", "medium", "Список определений"], ["<a>", "html", "easy", "Гиперссылка и якорь"], ["<img>", "html", "easy", "Изображение (src, alt)"], ["<picture>", "html", "medium", "Адаптивные изображения"], ["<figure>", "html", "easy", "Контейнер иллюстрации"], ["<figcaption>", "html", "easy", "Подпись к figure"], ["<svg>", "html", "medium", "Векторная графика"], ["<audio>", "html", "medium", "Аудиоплеер HTML5"], ["<video>", "html", "medium", "Видеоплеер HTML5"], ["<source>", "html", "medium", "Источник медиафайла"], ["<iframe>", "html", "medium", "Встроенный фрейм"], ["<canvas>", "html", "hard", "Холст для 2D/3D графики"], ["<map> / <area>", "html", "hard", "Карта кликабельных областей"], ["<embed>", "html", "medium", "Встраивание внешнего контента"]], "HTML · Таблицы и формы": [["<table>", "html", "easy", "Таблица данных"], ["<thead>", "html", "easy", "Шапка таблицы"], ["<tbody>", "html", "easy", "Основное тело таблицы"], ["<tfoot>", "html", "medium", "Итоговая строка таблицы"], ["<tr>", "html", "easy", "Строка таблицы"], ["<th>", "html", "easy", "Ячейка-заголовок"], ["<td>", "html", "easy", "Ячейка данных"], ["<caption>", "html", "easy", "Название таблицы"], ["<form>", "html", "easy", "Форма отправки данных"], ["<label>", "html", "easy", "Подпись к полю формы"], ["<input>", "html", "easy", "Поле ввода (text/email/...)"], ["<textarea>", "html", "easy", "Многострочное текстовое поле"], ["<select>", "html", "easy", "Выпадающий список"], ["<option>", "html", "easy", "Пункт выпадающего списка"], ["<optgroup>", "html", "medium", "Группа пунктов в select"], ["<button>", "html", "easy", "Интерактивная кнопка"], ["<fieldset>", "html", "medium", "Группа полей формы"], ["<legend>", "html", "medium", "Заголовок fieldset"], ["<datalist>", "html", "medium", "Автодополнение для input"], ["<progress>", "html", "medium", "Индикатор выполнения"], ["<meter>", "html", "medium", "Шкала измерения значения"]], "HTML · Семантика и атрибуты": [["<header>", "html", "easy", "Шапка сайта или секции"], ["<nav>", "html", "easy", "Навигационное меню"], ["<main>", "html", "easy", "Главный контент страницы"], ["<section>", "html", "easy", "Тематический раздел"], ["<article>", "html", "easy", "Независимая карточка/статья"], ["<aside>", "html", "easy", "Боковая панель"], ["<footer>", "html", "easy", "Подвал страницы"], ["<div>", "html", "easy", "Универсальный блочный контейнер"], ["<details>", "html", "easy", "Раскрывающийся спойлер"], ["<summary>", "html", "easy", "Заголовок спойлера details"], ["<dialog>", "html", "medium", "Нативное модальное окно"], ["<template>", "html", "hard", "HTML-шаблон для JS"], ["class / id", "html", "easy", "Идентификация для CSS и JS"], ["data-*", "html", "medium", "Пользовательские атрибуты"], ["aria-label", "html", "medium", "Доступность для скринридеров"], ["<meta>", "html", "medium", "Метаданные и viewport"]], "CSS · Текст, шрифты и цвета": [["color", "css", "easy", "Цвет текста"], ["background", "css", "easy", "Фон элемента (цвет/градиент)"], ["background-color", "css", "easy", "Сплошной цвет фона"], ["background-image", "css", "medium", "Фоновая картинка или градиент"], ["background-size", "css", "medium", "Масштаб фона (cover/contain)"], ["linear-gradient()", "css", "medium", "Линейный градиент"], ["radial-gradient()", "css", "medium", "Радиальный градиент"], ["font-family", "css", "easy", "Семейство шрифтов"], ["font-size", "css", "easy", "Размер шрифта"], ["font-weight", "css", "easy", "Жирность начертания (100–900)"], ["font-style", "css", "easy", "Курсив / обычный стиль"], ["line-height", "css", "easy", "Межстрочный интервал"], ["letter-spacing", "css", "easy", "Межбуквенный интервал"], ["text-align", "css", "easy", "Выравнивание текста"], ["text-decoration", "css", "easy", "Подчёркивание и линии текста"], ["text-transform", "css", "easy", "Регистр букв (uppercase)"], ["text-overflow", "css", "medium", "Многоточие при обрезке"], ["opacity", "css", "easy", "Прозрачность элемента (0..1)"]], "CSS · Блочная модель и позиция": [["width / height", "css", "easy", "Ширина и высота блока"], ["min-width / max-width", "css", "easy", "Ограничения ширины"], ["padding", "css", "easy", "Внутренний отступ"], ["margin", "css", "easy", "Внешний отступ"], ["border", "css", "easy", "Рамка вокруг блока"], ["border-radius", "css", "easy", "Скругление углов"], ["outline", "css", "medium", "Внешняя обводка фокуса"], ["box-sizing", "css", "easy", "Расчёт ширины (border-box)"], ["display", "css", "easy", "Тип отображения блока"], ["position: relative", "css", "medium", "Относительное позиционирование"], ["position: absolute", "css", "medium", "Абсолютное позиционирование"], ["position: fixed", "css", "medium", "Фиксация к окну браузера"], ["position: sticky", "css", "medium", "Липкий блок при скролле"], ["top / right / bottom / left", "css", "medium", "Координаты смещения"], ["z-index", "css", "medium", "Порядок наложения слоёв"], ["overflow", "css", "easy", "Поведение переполнения (hidden/auto)"], ["aspect-ratio", "css", "medium", "Соотношение сторон блока"], ["object-fit", "css", "medium", "Вписывание фото (cover/contain)"]], "CSS · Flexbox и Grid": [["display: flex", "css", "easy", "Включение Flexbox-контейнера"], ["flex-direction", "css", "easy", "Направление оси (row/column)"], ["flex-wrap", "css", "easy", "Перенос элементов на строки"], ["justify-content", "css", "easy", "Выравнивание по главной оси"], ["align-items", "css", "easy", "Выравнивание по поперечной оси"], ["align-self", "css", "medium", "Личное выравнивание элемента"], ["flex", "css", "medium", "Сокращение grow / shrink / basis"], ["flex-grow", "css", "medium", "Растяжение свободного места"], ["order", "css", "medium", "Порядок элемента без правки HTML"], ["gap", "css", "easy", "Отступ между элементами сетки"], ["display: grid", "css", "medium", "Включение CSS Grid-сетки"], ["grid-template-columns", "css", "medium", "Колонки сетки (fr, repeat)"], ["grid-template-rows", "css", "medium", "Строки сетки"], ["grid-column", "css", "medium", "Объединение колонок (span)"], ["grid-row", "css", "medium", "Объединение строк"], ["grid-template-areas", "css", "hard", "Именованные зоны макета"], ["place-items", "css", "easy", "Центрирование в Grid одной строкой"], ["repeat() / minmax()", "css", "hard", "Автоадаптивные колонки Grid"]], "CSS · Эффекты, анимации и адаптив": [["box-shadow", "css", "easy", "Тень вокруг блока"], ["text-shadow", "css", "easy", "Тень текста"], ["filter", "css", "medium", "Фильтры (blur, brightness)"], ["backdrop-filter", "css", "medium", "Размытие фона (стекло)"], ["transform", "css", "medium", "Сдвиг, поворот, масштаб"], ["transition", "css", "easy", "Плавный переход стилей"], ["@keyframes", "css", "medium", "Ключевые кадры анимации"], ["animation", "css", "medium", "Запуск анимации keyframes"], [":hover", "css", "easy", "Стиль при наведении курсора"], [":focus", "css", "easy", "Стиль активного фокуса"], [":active", "css", "easy", "Стиль в момент нажатия"], [":nth-child()", "css", "medium", "Выбор элемента по номеру"], ["::before / ::after", "css", "medium", "Псевдоэлементы контента"], [":root / var()", "css", "medium", "CSS-переменные палитры"], ["@media", "css", "medium", "Медиазапросы для адаптива"], ["clamp()", "css", "hard", "Плавный адаптивный размер"], ["calc()", "css", "medium", "Математика внутри CSS"], ["cursor", "css", "easy", "Вид курсора (pointer)"]], "JS · Основы, условия и функции": [["const", "js", "easy", "Константа (неизменяемая ссылка)"], ["let", "js", "easy", "Изменяемая переменная"], ["typeof", "js", "easy", "Определение типа значения"], ["Шаблонные строки", "js", "easy", "Подстановка `${...}` в ``"], ["if / else", "js", "easy", "Условное ветвление"], ["Тернарный ? :", "js", "easy", "Короткое условие в строку"], ["switch / case", "js", "medium", "Выбор по точному совпадению"], ["&& / || / !", "js", "easy", "Логические И, ИЛИ, НЕ"], ["=== / !==", "js", "easy", "Строгое сравнение с типом"], ["?? (Nullish)", "js", "medium", "Значение по умолчанию для null"], ["?. (Optional Chaining)", "js", "medium", "Безопасный доступ к полям"], ["try / catch", "js", "medium", "Перехват и обработка ошибок"], ["throw new Error", "js", "medium", "Генерация собственной ошибки"], ["function", "js", "easy", "Объявление функции и return"], ["=> (Стрелочная)", "js", "easy", "Краткий синтаксис функции ES6"], ["Параметры по умолчанию", "js", "easy", "Значения аргументов по умолчанию"], ["...spread / ...rest", "js", "medium", "Распаковка и сбор аргументов"], ["Деструктуризация", "js", "medium", "Быстрое извлечение из {} и []"]], "JS · Циклы, массивы и объекты": [["for", "js", "easy", "Классический цикл со счётчиком"], ["for...of", "js", "easy", "Перебор значений массива"], ["for...in", "js", "medium", "Перебор ключей объекта"], ["while", "js", "easy", "Цикл с проверкой условия"], ["Array.push / pop", "js", "easy", "Добавить/удалить с конца"], ["Array.shift / unshift", "js", "easy", "Удалить/добавить в начало"], ["Array.splice()", "js", "medium", "Удаление/вставка по индексу"], ["Array.slice()", "js", "easy", "Копирование части массива"], ["Array.forEach()", "js", "easy", "Проход по каждому элементу"], ["Array.map()", "js", "medium", "Преобразование массива"], ["Array.filter()", "js", "medium", "Фильтрация по условию"], ["Array.reduce()", "js", "hard", "Свёртка массива в одно значение"], ["Array.find()", "js", "medium", "Поиск первого совпадения"], ["Array.some / every", "js", "medium", "Проверка хотя бы одного / всех"], ["Array.sort()", "js", "medium", "Сортировка массива"], ["Array.includes()", "js", "easy", "Проверка наличия элемента"], ["Object.keys / values / entries", "js", "medium", "Получение ключей и пар объекта"], ["Set / Map", "js", "hard", "Уникальные коллекции и словари"]], "JS · Строки, числа, даты и таймеры": [["String.trim()", "js", "easy", "Удаление пробелов по краям"], ["String.split()", "js", "easy", "Разбиение строки в массив"], ["Array.join()", "js", "easy", "Склейка массива в строку"], ["String.replace / replaceAll", "js", "easy", "Замена подстроки"], ["String.toUpperCase / Lower", "js", "easy", "Смена регистра символов"], ["String.includes / startsWith", "js", "easy", "Поиск подстроки в тексте"], ["String.slice()", "js", "easy", "Вырезание фрагмента строки"], ["Number / parseInt / parseFloat", "js", "easy", "Преобразование строки в число"], ["Number.toFixed()", "js", "easy", "Округление до N знаков"], ["Math.round / floor / ceil", "js", "easy", "Округление чисел"], ["Math.random()", "js", "easy", "Случайное число 0..1"], ["Math.max / min / abs", "js", "easy", "Максимум, минимум и модуль"], ["new Date()", "js", "medium", "Работа с датой и временем"], ["Date.now()", "js", "easy", "Текущее время в миллисекундах"], ["setTimeout()", "js", "medium", "Отложенный запуск функции"], ["setInterval()", "js", "medium", "Повторяющийся таймер"], ["JSON.stringify / parse", "js", "medium", "Упаковка и чтение JSON"]], "JS · DOM, события и Full-Stack API": [["document.getElementById()", "js", "easy", "Поиск элемента по id"], ["document.querySelector()", "js", "easy", "Поиск первого элемента по CSS"], ["document.querySelectorAll()", "js", "medium", "Поиск всех элементов по CSS"], ["element.textContent", "js", "easy", "Безопасная замена текста"], ["element.innerHTML", "js", "medium", "Вставка HTML-разметки"], ["element.style", "js", "easy", "Изменение inline-стилей"], ["element.classList", "js", "easy", "add / remove / toggle классов"], ["element.setAttribute()", "js", "medium", "Установка HTML-атрибута"], ["element.dataset", "js", "medium", "Чтение data-* атрибутов"], ["document.createElement()", "js", "medium", "Создание нового DOM-узла"], ["appendChild / remove", "js", "medium", "Вставка и удаление из DOM"], ["addEventListener()", "js", "easy", "Подписка на события UI"], ["e.preventDefault()", "js", "medium", "Отмена перезагрузки формы"], ["e.target.closest()", "js", "hard", "Делегирование событий"], ["new Promise()", "js", "hard", "Асинхронное обещание"], ["async / await", "js", "hard", "Современная асинхронность"], ["fetch() GET / POST", "js", "hard", "HTTP-запросы к Backend API"], ["localStorage", "js", "medium", "Локальное хранилище браузера"]]};
  const CATEGORY_META = {"HTML · Текст и заголовки": {"lang": "html", "color": "#f97316"}, "HTML · Списки, ссылки и медиа": {"lang": "html", "color": "#fb923c"}, "HTML · Таблицы и формы": {"lang": "html", "color": "#ea580c"}, "HTML · Семантика и атрибуты": {"lang": "html", "color": "#f59e0b"}, "CSS · Текст, шрифты и цвета": {"lang": "css", "color": "#38bdf8"}, "CSS · Блочная модель и позиция": {"lang": "css", "color": "#0ea5e9"}, "CSS · Flexbox и Grid": {"lang": "css", "color": "#6366f1"}, "CSS · Эффекты, анимации и адаптив": {"lang": "css", "color": "#8b5cf6"}, "JS · Основы, условия и функции": {"lang": "js", "color": "#eab308"}, "JS · Циклы, массивы и объекты": {"lang": "js", "color": "#d97706"}, "JS · Строки, числа, даты и таймеры": {"lang": "js", "color": "#10b981"}, "JS · DOM, события и Full-Stack API": {"lang": "js", "color": "#c084fc"}};
  const SEED_LESSONS = {"<h1>–<h6>": {"name": "<h1>–<h6>", "enName": "HTML Heading Elements (Level 1 to 6)", "lang": "html", "difficulty": "easy", "xp": 60, "def": {"ru": "Парные блочные теги <h1>–<h6> создают иерархию заголовков на веб-странице. Тег <h1> обозначает самую главную тему документа и по стандарту используется один раз на странице. Теги <h2> задают названия крупных разделов, а <h3>–<h6> — вложенные подзаголовки. Поисковые системы и программы чтения с экрана опираются именно на эту структуру, поэтому уровни заголовков нельзя выбирать просто ради размера шрифта — размер всегда настраивается в CSS.", "en": "Heading elements <h1> through <h6> define six levels of section headings. <h1> is the primary page title (used once per page), <h2> defines major sections, and <h3>–<h6> create nested subheadings. Search engines and screen readers rely on this hierarchy, so never pick heading levels just for visual size—style sizes with CSS.", "uz": "<h1>–<h6> жуфт блоклар саҳифадаги сарлавҳалар иерархиясини яратади. <h1> энг асосий сарлавҳа бўлиб, саҳифада бир марта ишлатилади. <h2> бўлимлар номини, <h3>–<h6> эса ички сарлавҳаларни белгилайди. Шрифт ўлчамини CSS орқали ўзгартириш керак."}, "syntax": "<h1>Главный заголовок сайта</h1>\n<h2>Название раздела</h2>\n<h3>Заголовок карточки</h3>", "params": [["<h1>...</h1>", "Главный заголовок страницы (уровень 1 — самый важный)"], ["<h2>...</h2>", "Заголовок крупного смыслового раздела (уровень 2)"], ["<h3>–<h6>", "Подзаголовки внутри разделов и карточек"]], "remember": {"ru": "Запиши в тетрадь: у каждого тега заголовка обязательна закрывающая пара (</h1>), а <h1> на странице должен быть один.", "en": "Note: every heading tag requires a closing tag (</h1>), and keep a single <h1> per page.", "uz": "Дафтарга ёзинг: ҳар бир сарлавҳа теги ёпилиши шарт (</h1>), саҳифада битта <h1> бўлиши керак."}, "taskDesc": {"ru": "Создай структуру мини-статьи во вкладке HTML: добавь главный заголовок <h1> с темой «Мой путь в Full-Stack», ниже подзаголовок <h2> «План обучения» и подзаголовок <h3> «Первый шаг».", "en": "Build a mini-article outline in HTML: add an <h1> main heading, an <h2> section heading, and an <h3> subheading.", "uz": "HTML бўлимида мини-мақола тузинг: асосий <h1> сарлавҳа, <h2> бўлим сарлавҳаси ва <h3> кичик сарлавҳа қўшинг."}, "hints": {"ru": ["Тебе понадобятся три парных тега: <h1>, <h2> и <h3>.", "Каждый тег открывается <h1...> и закрывается со слешем </h1>.", "Пример первой строки: <h1>Мой путь в Full-Stack</h1>"], "en": ["You need three paired tags: <h1>, <h2>, and <h3>.", "Close every tag with a slash, e.g. </h1>.", "First line example: <h1>My Full-Stack Path</h1>"], "uz": ["Сизга учта жуфт тег керак: <h1>, <h2> ва <h3>.", "Ҳар бир тегни слеш билан ёпинг: </h1>.", "Биринчи қатор мисоли: <h1>Full-Stack йўлим</h1>"]}, "starter": {"html": "<!-- Добавь <h1>, <h2> и <h3> ниже -->\n", "css": "body { font-family: 'Segoe UI', sans-serif; padding: 28px; background: #171528; color: #f5f0ff; }\nh1 { color: #c4a0ff; margin: 0 0 12px; }\nh2 { color: #7dd3fc; margin: 16px 0 8px; }\nh3 { color: #a7f3d0; margin: 12px 0 6px; }", "js": ""}, "solution": {"html": "<h1>Мой путь в Full-Stack</h1>\n<h2>План обучения</h2>\n<h3>Первый шаг: HTML5</h3>"}, "checks": [["html", "<h1\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</h1>", "Добавь непустой главный заголовок <h1>...</h1>."], ["html", "<h2\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</h2>", "Добавь подзаголовок раздела <h2>...</h2>."], ["html", "<h3\\b[^>]*>[\\s\\S]*?\\S[\\s\\S]*?</h3>", "Добавь подзаголовок <h3>...</h3>."]]}};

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

  const DEFAULT_CODE = {
    html: "<main class=\"page\">\n  <span class=\"tag\"><i></i> МОЯ ПЕРВАЯ ИДЕЯ В ИНТЕРНЕТЕ</span>\n  <h1>Большие идеи.<br><em>Первая строка кода.</em></h1>\n  <p class=\"intro\">Здесь начинается мой путь в веб-разработке.\nМеняй текст, добавляй цвета и создавай своё.</p>\n  <button onclick=\"createMagic()\">Добавить немного магии <span>↗</span></button>\n  <p id=\"message\" aria-live=\"polite\">Нажми на кнопку — и посмотри, что произойдёт.</p>\n  <section class=\"cards\">\n    <article><b>01 / HTML</b><h2>Придай форму</h2><p>Заголовки, тексты и смысл.</p></article>\n    <article><b>02 / CSS</b><h2>Добавь характер</h2><p>Цвет, движение и настроение.</p></article>\n    <article><b>03 / JS</b><h2>Оживи идею</h2><p>Действия, события и открытия.</p></article>\n  </section>\n  <footer>СОЗДАНО МНОЙ · VS SCHOOL</footer>\n</main>",
    css: "* { box-sizing: border-box; }\nbody {\n  margin: 0;\n  min-height: 100vh;\n  font-family: \"Segoe UI\", sans-serif;\n  color: #f3f0ff;\n  background: radial-gradient(ellipse at 20% 0%, #382464, transparent 65%), #121223;\n}\n.page { max-width: 960px; margin: auto; padding: 46px 32px 24px; }\n.tag { display: inline-flex; align-items: center; gap: 9px; font-size: 10px; letter-spacing: 2px; color: #bdb1e5; }\n.tag i { width: 6px; height: 6px; border-radius: 50%; background: #a6efdc; box-shadow: 0 0 14px #a6efdc; }\nh1 { font-size: clamp(32px, 5vw, 58px); line-height: 1.12; letter-spacing: -2px; margin: 24px 0 20px; }\nh1 em { font-style: normal; background: linear-gradient(100deg, #c3a4ff, #86d7ed); color: transparent; background-clip: text; }\n.intro { color: #bcb7d1; font-size: 15px; line-height: 1.8; max-width: 540px; }\nbutton { display: inline-flex; align-items: center; gap: 24px; margin-top: 15px; padding: 16px 22px; border: 0; border-radius: 15px; background: linear-gradient(120deg, #9470f6, #6168df); color: white; font-weight: 700; cursor: pointer; box-shadow: 0 10px 30px #9163ed35; transition: transform .25s, box-shadow .25s; }\nbutton:hover { transform: translateY(-3px); box-shadow: 0 14px 38px #9163ed65; }\n#message { min-height: 32px; font-size: 12px; color: #a9a1c2; margin: 15px 0 30px; }\n.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\narticle { padding: 21px 18px; border: 1px solid #ffffff18; border-radius: 18px; background: linear-gradient(140deg, #ffffff0e, #ffffff03); }\narticle b { font-size: 10px; letter-spacing: 1px; color: #ac9fdc; }\narticle h2 { font-size: 16px; margin: 18px 0 9px; }\narticle p { font-size: 12px; line-height: 1.6; color: #a9a1c2; margin: 0; }\nfooter { margin-top: 30px; font-size: 9px; letter-spacing: 2px; color: #88829e; }\n.spark { animation: glow .6s ease; }\n@keyframes glow { 50% { filter: brightness(1.35); transform: translateY(-4px); } }\n@media(max-width: 520px) { .page { padding: 32px 22px; } .cards { grid-template-columns: 1fr; } }\n",
    js: "let clicks = 0;\nconst ideas = [\n  \"Всё начинается с любопытства. Первый шаг уже сделан!\",\n  \"Попробуй изменить цвет кнопки во вкладке CSS.\",\n  \"А теперь придумай свой заголовок во вкладке HTML.\"\n];\n\nfunction createMagic() {\n  const message = document.getElementById(\"message\");\n  message.textContent = ideas[clicks % ideas.length];\n  clicks += 1;\n  const cards = document.querySelector(\".cards\");\n  cards.classList.remove(\"spark\");\n  void cards.offsetWidth;\n  cards.classList.add(\"spark\");\n}\n"
  };

  /* =====================================================================
     2. ПОДСВЕТКА СИНТАКСИСА + ГЕНЕРАЦИЯ IFRAME-ДОКУМЕНТА
     ===================================================================== */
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
  function siteDocument(code, bridge = false) {
    const css = JSON.stringify(code.css || '').replace(/</g, '\\u003c');
    const js = JSON.stringify(code.js || '').replace(/</g, '\\u003c');
    const catcher = bridge ? `window.addEventListener('error',e=>parent.postMessage({__vsStudio:true,message:e.message,line:e.lineno},'*'));window.addEventListener('unhandledrejection',e=>parent.postMessage({__vsStudio:true,message:String(e.reason?.message || e.reason)},'*'));` : '';
    return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>VS School</title><script>${catcher}const style=document.createElement('style');style.textContent=${css};document.head.appendChild(style);<\/script></head><body>${code.html || ''}<script>const script=document.createElement('script');script.textContent=${js};document.body.appendChild(script);<\/script></body></html>`;
  }

  /* =====================================================================
     3. ЛИНЕЙНЫЕ SVG-ИКОНКИ (НОЛЬ ЭМОДЗИ)
     ===================================================================== */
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
    arrowRight: 'M5 12h14m-6-6 6 6-6 6',
    download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m2-5 7 5 7-5m-7 5V3',
    monitor: 'M3 4h18v12H3ZM8 21h8m-4-5v5',
    phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2',
    globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM2 12h20M12 2c3 3.5 3 16.5 0 20-3-3.5-3-16.5 0-20Z',
    award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-3.2 0L7 22l5-2.5L17 22l-1.8-7',
    x: 'M18 6 6 18M6 6l12 12',
    info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 14v-4m0-4h.01',
    eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
    trash: 'M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14',
    split: 'M12 3v18M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z',
    alert: 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3ZM12 9v4m0 4h.01'
  };
  const SIcon = ({ name, size = 16, style, className }) => React.createElement("svg", {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className,
    style: { display: 'block', flexShrink: 0, ...style }, "aria-hidden": "true"
  }, React.createElement("path", { d: ICON_PATHS[name] || ICON_PATHS.code }));

  /* =====================================================================
     4. РЕДАКТОР КОДА С ПОДСВЕТКОЙ И НУМЕРАЦИЕЙ СТРОК
     ===================================================================== */
  const EditorPane = ({ lang, value, isActive, onChange, onKeyDown, onScroll, taRef, preRef, gutterRef }) => {
    const safeVal = String(value || '');
    const lineCount = safeVal.split('\n').length;
    const highlighted = useMemo(() => (safeVal.length <= 120000 ? tokenizeCode(safeVal, lang) : escapeHtml(safeVal)) + '\n', [safeVal, lang]);
    return React.createElement("div", {
      style: { position: 'absolute', inset: 0, display: isActive ? 'flex' : 'none' }
    },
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

  /* =====================================================================
     5. УНИКАЛЬНЫЙ ДИЗАЙН И АНИМАЦИИ VS SCHOOL (ЛАВАНДОВО-ФИОЛЕТОВЫЙ СТИЛЬ)
     ===================================================================== */
  const VS_STYLES = `
.vs-studio{box-sizing:border-box;--vs-bg:#141122;--vs-bg-deep:#19152c;--vs-panel:#211c37;--vs-card:#2a2346;--vs-border:#463a68;--vs-text:#f4f0ff;--vs-text-dim:#b6a9d6;--vs-text-dim2:#8778ad;--vs-accent:#b88cff;--vs-accent2:#6c86f5;--vs-mint:#2dd4bf;--vs-amber:#fbbf24;--vs-rose:#fb7185;--vs-glow:rgba(168,122,255,.16);width:100%;max-width:none;min-width:0;margin:0 auto;color:var(--vs-text);font-family:Montserrat,'Segoe UI',sans-serif;position:relative;isolation:isolate;background:var(--vs-bg);border:1px solid var(--vs-border);border-radius:28px;box-shadow:0 24px 68px rgba(7,5,18,.34);overflow:visible;animation:vs-enter .45s ease both;color-scheme:dark}
.vs-studio.theme-light{--vs-bg:#f5f2ff;--vs-bg-deep:#efeafd;--vs-panel:#ffffff;--vs-card:#f7f4ff;--vs-border:#ddd3f4;--vs-text:#231b3a;--vs-text-dim:#665a86;--vs-text-dim2:#8a7ead;--vs-accent:#754fd1;--vs-accent2:#4f6de0;--vs-mint:#0d9488;--vs-amber:#d97706;--vs-rose:#e11d48;--vs-glow:rgba(120,82,206,.11);box-shadow:0 18px 54px rgba(68,42,126,.09);color-scheme:light}
.vs-studio *,.vs-studio *::before,.vs-studio *::after{box-sizing:border-box}
.vs-studio button,.vs-studio input,.vs-studio textarea{font-family:inherit}
.vs-studio button{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:auto;height:auto;min-height:0;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;letter-spacing:normal;text-transform:none;background:transparent;color:inherit;cursor:pointer;line-height:1.35;transition:background .2s,color .2s,border-color .2s,transform .18s,box-shadow .2s}
.vs-studio button:disabled{opacity:.42;cursor:not-allowed;transform:none!important}
.vs-studio button:active:not(:disabled){transform:scale(.97)}
.vs-studio h1,.vs-studio h2,.vs-studio h3,.vs-studio h4,.vs-studio p{margin:0}

/* Top Brand Bar */
.vs-studio .vse-hero{position:relative;border-radius:28px 28px 0 0;overflow:hidden;background:radial-gradient(ellipse at 85% 25%,rgba(176,120,255,.24),transparent 55%),radial-gradient(ellipse at 10% 100%,rgba(104,132,245,.18),transparent 55%),var(--vs-panel)}
.vs-studio.theme-light .vse-hero{background:radial-gradient(ellipse at 88% 30%,rgba(182,140,255,.28),transparent 55%),radial-gradient(ellipse at 8% 100%,rgba(228,154,220,.2),transparent 55%),linear-gradient(120deg,#ffffff,#f2ecff)}
.vs-studio .vse-brand{display:flex;align-items:center;gap:12px;padding:18px 28px;border-bottom:1px solid var(--vs-border);flex-wrap:wrap}
.vs-studio .vse-brand-logo{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,#c986ec,#7b5ce6 55%,#5b7de8);color:#fff;box-shadow:0 6px 20px rgba(132,90,224,.35)}
.vs-studio .vse-brand-name{font-size:14px;font-weight:800;letter-spacing:1.6px}
.vs-studio .vse-brand-name b{color:var(--vs-accent)}
.vs-studio .vse-brand-sep{width:1px;height:18px;background:var(--vs-border)}
.vs-studio .vse-brand-cap{font-size:12px;color:var(--vs-text-dim);font-weight:500}
.vs-studio .vse-brand-right{margin-left:auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.vs-studio .vse-mode-switch{display:flex;gap:3px;padding:4px;border:1px solid var(--vs-border);border-radius:13px;background:var(--vs-bg-deep)}
.vs-studio .vse-mode-btn{padding:8px 13px;border-radius:9px;font-size:12px;font-weight:700;color:var(--vs-text-dim)}
.vs-studio .vse-mode-btn:hover:not(:disabled){color:var(--vs-text);background:var(--vs-card)}
.vs-studio .vse-mode-btn.active{color:#fff;background:linear-gradient(125deg,#a974e8,#6e65e4);box-shadow:0 4px 12px rgba(130,92,226,.34)}
.vs-studio .vse-lang-btn{height:38px;padding:0 12px;border:1px solid var(--vs-border);border-radius:12px;background:var(--vs-bg-deep);color:var(--vs-text);font-size:11px;font-weight:800;letter-spacing:.6px}
.vs-studio .vse-lang-btn:hover{border-color:var(--vs-accent);color:var(--vs-accent)}

/* Hero Split + Unique Animated 3D Web Scene */
.vs-studio .vse-hero-body{display:grid;grid-template-columns:1.1fr 1fr;align-items:center;gap:28px;padding:28px 34px 32px}
.vs-studio .vse-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:10px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;color:var(--vs-accent)}
.vs-studio .vse-eyebrow i{width:7px;height:7px;border-radius:50%;background:var(--vs-mint);box-shadow:0 0 12px var(--vs-mint);animation:vs-pulse 2.6s infinite}
.vs-studio .vse-hero h2{font-size:clamp(30px,3.3vw,46px);font-weight:800;line-height:1.12;letter-spacing:-1.4px;margin:14px 0 12px}
.vs-studio .vse-hero h2 em{font-style:normal;background:linear-gradient(100deg,#d39eff,#8a84ff 55%,#5eead4);-webkit-background-clip:text;background-clip:text;color:transparent}
.vs-studio.theme-light .vse-hero h2 em{background:linear-gradient(100deg,#8b4ae2,#5465e0 60%,#0d9488);-webkit-background-clip:text;background-clip:text;color:transparent}
.vs-studio .vse-hero p{font-size:13.5px;line-height:1.7;color:var(--vs-text-dim);max-width:470px}

/* Animated VS Scene (12s loop: HTML -> CSS -> JS typing + live preview card morph) */
.vs-studio .vse-scene{position:relative;width:100%;max-width:470px;height:248px;justify-self:end;isolation:isolate;pointer-events:none;user-select:none;animation:vse-sway 14s ease-in-out infinite}
.vs-studio .vse-halo{position:absolute;inset:0;background:radial-gradient(ellipse at 65% 40%,rgba(184,140,255,.32),transparent 62%),radial-gradient(ellipse at 20% 80%,rgba(45,212,191,.2),transparent 55%);filter:blur(12px);animation:vse-halo 9s ease-in-out infinite}
.vs-studio .vse-orbit{position:absolute;width:230px;height:230px;left:24%;top:6px;border:1px dashed var(--vs-border);border-radius:50%;animation:vse-spin 28s linear infinite}
.vs-studio .vse-orbit::before,.vs-studio .vse-orbit::after{content:"";position:absolute;border-radius:50%}
.vs-studio .vse-orbit::before{top:-4px;left:50%;width:8px;height:8px;margin-left:-4px;background:var(--vs-accent);box-shadow:0 0 14px var(--vs-accent)}
.vs-studio .vse-orbit::after{bottom:-3px;left:50%;width:6px;height:6px;margin-left:-3px;background:var(--vs-mint);box-shadow:0 0 12px var(--vs-mint)}
.vs-studio .vse-browser-win{position:absolute;top:28px;left:16%;width:68%;border:1px solid var(--vs-border);border-radius:16px;overflow:hidden;background:var(--vs-panel);box-shadow:0 18px 36px rgba(0,0,0,.25);transform:rotate(-4deg);animation:vse-float-a 7s ease-in-out infinite}
.vs-studio .vse-win-bar{display:flex;align-items:center;gap:6px;padding:10px 13px;border-bottom:1px solid var(--vs-border);background:var(--vs-card);font-size:9px;font-weight:800;letter-spacing:1px;color:var(--vs-text-dim)}
.vs-studio .vse-win-bar i{width:7px;height:7px;border-radius:50%;background:var(--vs-border)}
.vs-studio .vse-win-bar i:nth-child(1){background:#fb7185}.vs-studio .vse-win-bar i:nth-child(2){background:#fbbf24}.vs-studio .vse-win-bar i:nth-child(3){background:#2dd4bf}
.vs-studio .vse-win-bar span{margin-left:auto}
.vs-studio .vse-win-body{padding:15px;display:flex;flex-direction:column;gap:9px}
.vs-studio .vse-demo-h{height:12px;width:62%;border-radius:6px;background:linear-gradient(90deg,#c084fc,#6366f1);animation:vse-pulse-bar 4s ease-in-out infinite}
.vs-studio .vse-demo-p{height:7px;width:88%;border-radius:5px;background:var(--vs-border)}
.vs-studio .vse-demo-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:4px}
.vs-studio .vse-demo-grid b{height:34px;border-radius:9px;background:var(--vs-bg-deep);border:1px solid var(--vs-border);display:grid;place-items:center;font:700 9px Consolas,monospace;color:var(--vs-accent)}
.vs-studio .vse-code-pill{position:absolute;top:0;left:0;width:82%;height:48px;display:flex;align-items:center;gap:11px;padding:10px 14px;border:1px solid rgba(184,140,255,.5);border-radius:13px;background:var(--vs-bg-deep);box-shadow:0 10px 24px rgba(0,0,0,.25);transform:rotate(2deg);animation:vse-float-b 6s ease-in-out infinite}
.vs-studio .vse-code-tag{font:800 11px Consolas,monospace;padding:4px 8px;border-radius:7px;background:linear-gradient(120deg,#a974e8,#657ce2);color:#fff}
.vs-studio .vse-code-lines{position:relative;height:20px;flex:1;overflow:hidden}
.vs-studio .vse-code-lines code{position:absolute;left:0;top:0;height:20px;width:calc(var(--n,18) * 1ch);overflow:hidden;white-space:pre;border-right:2px solid var(--vs-accent);font:12px/20px Consolas,monospace;color:var(--vs-text);opacity:0;animation:vse-line 12s var(--d,0s) infinite,vse-type 12s var(--d,0s) steps(var(--n,18),end) infinite,vse-caret 1s steps(1) infinite}
.vs-studio .vse-code-lines code:nth-child(1){--n:21;--d:0s}.vs-studio .vse-code-lines code:nth-child(2){--n:24;--d:4s}.vs-studio .vse-code-lines code:nth-child(3){--n:23;--d:8s}
.vs-studio .vse-status-card{position:absolute;bottom:8px;right:0;display:flex;align-items:center;gap:10px;padding:11px 14px;border:1px solid rgba(45,212,191,.45);border-radius:14px;background:var(--vs-panel);box-shadow:0 12px 26px rgba(0,0,0,.22);animation:vse-float-c 5.5s ease-in-out infinite}
.vs-studio .vse-status-ic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:rgba(45,212,191,.14);color:var(--vs-mint)}
.vs-studio .vse-status-card small{display:block;font-size:9px;text-transform:uppercase;letter-spacing:.7px;color:var(--vs-text-dim)}
.vs-studio .vse-status-card b{display:block;font-size:13px;color:var(--vs-text)}
.vs-studio .vse-mini-badge{position:absolute;bottom:18px;left:4%;padding:8px 12px;border-radius:11px;border:1px solid var(--vs-border);background:var(--vs-panel);font:700 11px Consolas,monospace;color:var(--vs-accent);transform:rotate(-6deg);animation:vse-float-a 8s ease-in-out -3s infinite}

/* Workbar (Catalog Toggle + Global Search + Library Count + My Progress) */
.vs-studio .vse-workbar{display:flex;align-items:center;gap:12px;padding:16px 28px;border-top:1px solid var(--vs-border);border-bottom:1px solid var(--vs-border);background:var(--vs-bg);position:relative;z-index:60;flex-wrap:wrap}
.vs-studio .vse-cat-toggle{min-height:44px;padding:10px 15px;border:1px solid var(--vs-border);border-radius:12px;background:var(--vs-panel);color:var(--vs-text);font-size:13px;font-weight:700}
.vs-studio .vse-cat-toggle:hover,.vs-studio .vse-cat-toggle.active{border-color:var(--vs-accent);background:var(--vs-glow)}
.vs-studio .vse-gsearch{position:relative;flex:1;min-width:220px;max-width:440px}
.vs-studio .vse-gsearch input{width:100%;min-height:44px;padding:10px 14px 10px 38px;border:1px solid var(--vs-border);border-radius:12px;background:var(--vs-panel);color:var(--vs-text);font-size:13px;outline:none}
.vs-studio .vse-gsearch input:focus{border-color:var(--vs-accent);box-shadow:0 0 0 3px var(--vs-glow)}
.vs-studio .vse-gsearch-ic{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--vs-text-dim);pointer-events:none}
.vs-studio .vse-gsearch-drop{position:absolute;top:calc(100% + 7px);left:0;right:0;max-height:360px;overflow-y:auto;padding:6px;background:var(--vs-panel);border:1px solid var(--vs-border);border-radius:14px;box-shadow:0 16px 40px rgba(0,0,0,.3);z-index:200;animation:vs-enter .18s ease}
.vs-studio .vse-gsearch-item{width:100%;justify-content:space-between;text-align:left;padding:10px 12px;border-radius:9px;font-size:12px;color:var(--vs-text)}
.vs-studio .vse-gsearch-item:hover{background:var(--vs-glow)}
.vs-studio .vse-lib-count{margin-left:auto;font-size:11px;font-weight:600;color:var(--vs-text-dim);white-space:nowrap}
.vs-studio .vse-prog-btn{min-height:44px;padding:10px 14px;border:1px solid var(--vs-border);border-radius:12px;background:var(--vs-panel);color:var(--vs-text);font-size:12px;font-weight:700}
.vs-studio .vse-prog-btn:hover,.vs-studio .vse-prog-btn.active{border-color:var(--vs-accent);background:var(--vs-glow)}

/* Expandable Progress Card */
.vs-studio .vse-prog-panel{padding:18px 28px;border-bottom:1px solid var(--vs-border);background:var(--vs-bg-deep);animation:vs-enter .25s ease}
.vs-studio .vse-prog-card{display:grid;grid-template-columns:1fr 1fr;gap:14px 26px;padding:18px 22px;border:1px solid var(--vs-border);border-radius:18px;background:var(--vs-panel)}
.vs-studio .vse-user-row{display:flex;align-items:center;gap:12px}
.vs-studio .vse-avatar{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(135deg,#b578eb,#5f7ce6);color:#fff;font-size:18px;font-weight:800}
.vs-studio .vse-stats-3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;grid-row:span 2}
.vs-studio .vse-stat-box{padding:12px 8px;border:1px solid var(--vs-border);border-radius:12px;background:var(--vs-bg-deep);text-align:center}
.vs-studio .vse-stat-box b{display:block;font-size:18px;font-weight:800;color:var(--vs-text)}
.vs-studio .vse-stat-box span{display:block;font-size:10px;color:var(--vs-text-dim);margin-top:3px}
.vs-studio .vse-lvl-track{grid-column:1/-1;height:6px;border-radius:999px;background:var(--vs-border);overflow:hidden}
.vs-studio .vse-lvl-track i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#b88cff,#2dd4bf);transition:width .5s ease}

/* Expandable 215-Command Encyclopedia Catalog (Excel-inspired two-pane browser in VS School palette) */
.vs-studio .vse-catalog{padding:20px 28px;border-bottom:1px solid var(--vs-border);background:var(--vs-panel);animation:vs-enter .22s ease}
.vs-studio .vse-ai-magic{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 14px;margin-bottom:16px;border:1px solid var(--vs-border);border-radius:15px;background:radial-gradient(ellipse at 100% 0%,var(--vs-glow),transparent 65%),var(--vs-bg-deep)}
.vs-studio .vse-ai-magic-title{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:800;color:var(--vs-accent);white-space:nowrap}
.vs-studio .vse-ai-magic input{flex:1;min-width:200px;min-height:40px;padding:8px 12px;border:1px solid var(--vs-border);border-radius:10px;background:var(--vs-panel);color:var(--vs-text);font-size:12.5px;outline:none}
.vs-studio .vse-ai-magic input:focus{border-color:var(--vs-accent)}
.vs-studio .vse-browser{display:grid;grid-template-columns:250px minmax(0,1fr);border:1px solid var(--vs-border);border-radius:18px;background:var(--vs-bg-deep);overflow:hidden}
.vs-studio .vse-cats{display:flex;flex-direction:column;gap:4px;max-height:470px;overflow-y:auto;padding:10px;border-right:1px solid var(--vs-border)}
.vs-studio .vse-cat-btn{width:100%;justify-content:space-between;text-align:left;padding:10px 11px;border-radius:10px;border:1px solid transparent;font-size:11.5px;font-weight:700;color:var(--vs-text-dim)}
.vs-studio .vse-cat-btn:hover{background:var(--vs-panel);color:var(--vs-text)}
.vs-studio .vse-cat-btn.active{background:var(--vs-panel);border-color:var(--vs-border);color:var(--vs-text);box-shadow:inset 3px 0 0 var(--cat-color)}
.vs-studio .vse-cat-btn b{font-size:10px;padding:2px 6px;border-radius:6px;background:var(--vs-bg-deep);color:var(--vs-text-dim)}
.vs-studio .vse-items-pane{padding:18px;background:var(--vs-panel);display:flex;flex-direction:column;max-height:470px;min-width:0}
.vs-studio .vse-items-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.vs-studio .vse-items-head h3{font-size:17px;font-weight:800;color:var(--vs-text)}
.vs-studio .vse-items-filter{display:flex;align-items:center;gap:8px;padding:0 12px;border:1px solid var(--vs-border);border-radius:10px;background:var(--vs-bg-deep);margin-bottom:12px;color:var(--vs-text-dim)}
.vs-studio .vse-items-filter input{flex:1;border:0;background:transparent;padding:9px 0;color:var(--vs-text);font-size:12px;outline:none}
.vs-studio .vse-items-scroll{flex:1;overflow-y:auto;padding-right:4px}
.vs-studio .vse-items-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
.vs-studio .vse-item-btn{display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:5px;padding:12px;border:1px solid var(--vs-border);border-radius:12px;background:var(--vs-bg-deep);color:var(--vs-text);position:relative}
.vs-studio .vse-item-btn:hover{border-color:var(--vs-accent);background:var(--vs-card);transform:translateY(-1px)}
.vs-studio .vse-item-btn.active{border-color:var(--vs-accent);background:var(--vs-glow);box-shadow:inset 3px 0 0 var(--vs-accent)}
.vs-studio .vse-item-btn.done{border-color:rgba(45,212,191,.5)}
.vs-studio .vse-item-code{font:700 12px 'Cascadia Code',Consolas,monospace;color:var(--vs-accent);overflow-wrap:anywhere}
.vs-studio .vse-item-short{font-size:10.5px;color:var(--vs-text-dim);line-height:1.4}
.vs-studio .vse-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.vs-studio .vse-dot.easy{background:#2dd4bf}.vs-studio .vse-dot.medium{background:#fbbf24}.vs-studio .vse-dot.hard{background:#fb7185}

/* Buttons */
.vs-studio .vs-btn{min-height:40px;padding:9px 14px;border:1px solid var(--vs-border);border-radius:12px;background:var(--vs-panel);color:var(--vs-text);font-size:12px;font-weight:700;white-space:nowrap}
.vs-studio .vs-btn:hover:not(:disabled){border-color:var(--vs-accent);background:var(--vs-card);transform:translateY(-1px)}
.vs-studio .vs-primary{background:linear-gradient(115deg,#a972e6,#6876e5);color:#fff;border-color:transparent;box-shadow:0 6px 18px rgba(128,90,224,.32)}
.vs-studio .vs-primary:hover:not(:disabled){background:linear-gradient(115deg,#b480ef,#7684ef);color:#fff;box-shadow:0 8px 22px rgba(128,90,224,.45)}

/* Main Lesson Workbench (2-column: Full Notebook Theory Left + Live Editor/Preview Right) */
.vs-studio .vse-body{padding:24px 28px 28px}
.vs-studio .vse-lesson{border:1px solid var(--vs-border);border-radius:22px;background:var(--vs-panel);overflow:hidden;animation:vs-enter .35s ease}
.vs-studio .vse-lesson-head{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:20px 24px;border-bottom:1px solid var(--vs-border);background:linear-gradient(115deg,var(--vs-glow),transparent 55%,rgba(45,212,191,.07))}
.vs-studio .vse-lesson-id{display:flex;align-items:center;gap:14px}
.vs-studio .vse-emblem{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font:800 18px Consolas,monospace;color:#fff;background:linear-gradient(135deg,#b578eb,#5f7ce6);box-shadow:0 8px 22px rgba(132,90,224,.34);flex-shrink:0}
.vs-studio .vse-emblem.lang-html{background:linear-gradient(135deg,#f97316,#ea580c)}
.vs-studio .vse-emblem.lang-css{background:linear-gradient(135deg,#38bdf8,#6366f1)}
.vs-studio .vse-emblem.lang-js{background:linear-gradient(135deg,#eab308,#d97706)}
.vs-studio .vse-lesson-title{font-size:clamp(22px,2.4vw,30px);font-weight:800;letter-spacing:-.8px;color:var(--vs-text)}
.vs-studio .vse-lesson-en{font-size:11.5px;color:var(--vs-text-dim);margin-top:2px}
.vs-studio .vse-badges{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.vs-studio .vse-badge{display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:8px;font-size:11px;font-weight:800}
.vs-studio .vse-badge.easy{background:rgba(45,212,191,.15);color:var(--vs-mint)}
.vs-studio .vse-badge.medium{background:rgba(251,191,36,.15);color:var(--vs-amber)}
.vs-studio .vse-badge.hard{background:rgba(251,113,133,.15);color:var(--vs-rose)}
.vs-studio .vse-badge.xp{background:var(--vs-glow);color:var(--vs-accent)}
.vs-studio .vse-mastery{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--vs-text-dim);margin-left:6px}
.vs-studio .vse-mastery i{width:22px;height:6px;border-radius:4px;background:var(--vs-border)}
.vs-studio .vse-mastery i.on{background:var(--vs-mint);box-shadow:0 0 10px rgba(45,212,191,.45)}

.vs-studio .vse-split{display:grid;grid-template-columns:minmax(310px,.86fr) minmax(0,1.14fr)}
.vs-studio .vse-theory-col{padding:22px;background:linear-gradient(160deg,var(--vs-glow),transparent 55%),var(--vs-bg-deep);border-right:1px solid var(--vs-border);display:flex;flex-direction:column;gap:16px;min-width:0}
.vs-studio .vse-sec-head{display:flex;align-items:center;gap:10px}
.vs-studio .vse-sec-ic{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:var(--vs-glow);color:var(--vs-accent);flex-shrink:0}
.vs-studio .vse-sec-head b{display:block;font-size:14px;color:var(--vs-text)}
.vs-studio .vse-sec-head small{display:block;font-size:11px;color:var(--vs-text-dim)}
.vs-studio .vse-def-box{padding:15px 16px;border:1px solid var(--vs-border);border-radius:14px;background:var(--vs-panel);font-size:13.5px;line-height:1.78;color:var(--vs-text)}
.vs-studio .vse-syntax-card{border:1px solid var(--vs-border);border-radius:14px;overflow:hidden;background:var(--vs-panel)}
.vs-studio .vse-syntax-bar{display:flex;align-items:center;justify-content:space-between;padding:10px 13px;border-bottom:1px solid var(--vs-border);background:var(--vs-card);font-size:11px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:var(--vs-text-dim)}
.vs-studio .vse-syntax-pre{margin:0;padding:14px;font:12.5px/1.7 'Cascadia Code',Consolas,monospace;overflow:auto;color:var(--vs-text);white-space:pre-wrap}
.vs-studio .vse-params{display:flex;flex-direction:column;gap:7px}
.vs-studio .vse-param-row{padding:10px 12px;border:1px solid var(--vs-border);border-radius:11px;background:var(--vs-panel);font-size:12px;line-height:1.55}
.vs-studio .vse-param-row code{display:block;font:700 12px 'Cascadia Code',Consolas,monospace;color:var(--vs-accent);margin-bottom:3px}
.vs-studio .vse-param-row span{color:var(--vs-text-dim)}
.vs-studio .vse-remember{padding:13px 15px;border-radius:13px;border:1px dashed var(--vs-accent);background:var(--vs-glow);font-size:12.5px;line-height:1.65;color:var(--vs-text)}

/* Practice Column */
.vs-studio .vse-practice-col{padding:22px;background:var(--vs-panel);display:flex;flex-direction:column;gap:14px;min-width:0}
.vs-studio .vse-task-box{padding:14px 16px;border:1px solid var(--vs-border);border-radius:14px;background:var(--vs-bg-deep);font-size:13.5px;line-height:1.7;color:var(--vs-text)}
.vs-studio .vse-studio-box{border:1px solid var(--vs-border);border-radius:16px;overflow:hidden;background:var(--vs-bg-deep)}
.vs-studio .vse-tabs-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-bottom:1px solid var(--vs-border);background:var(--vs-panel);flex-wrap:wrap}
.vs-studio .vse-file-tabs{display:flex;gap:4px}
.vs-studio .vse-file-tab{padding:7px 12px;border-radius:9px;font-size:11.5px;font-weight:700;color:var(--vs-text-dim)}
.vs-studio .vse-file-tab.active{background:var(--vs-card);color:var(--vs-text);box-shadow:inset 0 0 0 1px var(--vs-border)}
.vs-studio .vse-file-dot{width:7px;height:7px;border-radius:3px}
.vs-studio .vse-ed-grid{display:grid;grid-template-columns:1fr 1fr;min-height:300px}
.vs-studio .vse-ed-grid.view-code{grid-template-columns:1fr}
.vs-studio .vse-ed-grid.view-preview{grid-template-columns:1fr}
.vs-studio .vse-ed-wrap{position:relative;height:320px;background:var(--vs-bg-deep)}
.vs-studio .vse-prev-wrap{height:320px;border-left:1px solid var(--vs-border);background:#fff;position:relative}
.vs-studio .vse-ed-grid.view-preview .vse-prev-wrap{border-left:0}
.vs-studio .vse-prev-wrap iframe{width:100%;height:100%;border:0;display:block}
.vs-studio .vse-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-top:6px}
.vs-studio .vse-actions .vs-primary{margin-left:auto}
.vs-studio .vse-hint-box{padding:13px 15px;border-radius:13px;border:1px solid rgba(251,191,36,.42);background:rgba(251,191,36,.08);font-size:12.5px;line-height:1.65;color:var(--vs-text);display:flex;flex-direction:column;gap:6px}
.vs-studio .vse-result{padding:14px 16px;border-radius:14px;font-size:13px;line-height:1.6;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;animation:vs-enter .22s ease}
.vs-studio .vse-result.ok{background:rgba(45,212,191,.14);border:1px solid rgba(45,212,191,.45);color:var(--vs-text)}
.vs-studio .vse-result.bad{background:rgba(251,113,133,.13);border:1px solid rgba(251,113,133,.45);color:var(--vs-text)}

/* Skeleton & Error */
.vs-studio .vse-skel{padding:32px;border:1px solid var(--vs-border);border-radius:22px;background:var(--vs-panel);display:flex;flex-direction:column;gap:14px;min-height:360px}
.vs-studio .vse-skel-bar{height:16px;border-radius:9px;background:linear-gradient(90deg,var(--vs-card),var(--vs-bg-deep),var(--vs-card));background-size:200% 100%;animation:vse-shimmer 1.4s linear infinite}

/* Syntax tokens */
.vs-studio .cq-tok-comment{color:#8a99b5;font-style:italic}.vs-studio .cq-tok-string,.vs-studio .cq-tok-entity{color:#e6c48a}.vs-studio .cq-tok-tag{color:#8bc0f0}.vs-studio .cq-tok-attr,.vs-studio .cq-tok-property,.vs-studio .cq-tok-number{color:#8cd8c0}.vs-studio .cq-tok-punct,.vs-studio .cq-tok-operator{color:#b7c3db}.vs-studio .cq-tok-selector{color:#e6a3cb}.vs-studio .cq-tok-keyword{color:#c4a7f5}.vs-studio .cq-tok-func{color:#f0cf88}
.vs-studio.theme-light .cq-tok-comment{color:#77859a}.vs-studio.theme-light .cq-tok-string,.vs-studio.theme-light .cq-tok-entity{color:#9a5d14}.vs-studio.theme-light .cq-tok-tag{color:#235fb0}.vs-studio.theme-light .cq-tok-attr,.vs-studio.theme-light .cq-tok-property,.vs-studio.theme-light .cq-tok-number{color:#0f766e}.vs-studio.theme-light .cq-tok-selector{color:#a83878}.vs-studio.theme-light .cq-tok-keyword{color:#6d43c4}.vs-studio.theme-light .cq-tok-func{color:#a16207}
.vs-studio .vs-code-ta{-webkit-text-fill-color:transparent!important;tab-size:2}
.vs-studio .vs-code-ta::selection{background:rgba(168,122,255,.35)}
.vs-studio .vse-toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:1800;display:flex;align-items:center;gap:9px;padding:12px 18px;border:1px solid var(--vs-border);border-radius:14px;background:var(--vs-panel);color:var(--vs-text);font-size:12.5px;font-weight:700;box-shadow:0 12px 32px rgba(0,0,0,.3);animation:vs-enter .22s ease}

@keyframes vs-enter{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
@keyframes vs-pulse{0%,100%{opacity:.5}50%{opacity:1}}
@keyframes vse-shimmer{to{background-position:-200% 0}}
@keyframes vse-sway{0%,100%{transform:perspective(1000px) rotateY(-4deg) rotateX(2deg)}50%{transform:perspective(1000px) rotateY(4deg) rotateX(-2deg)}}
@keyframes vse-halo{0%,100%{opacity:.7;transform:scale(1)}50%{opacity:1;transform:scale(1.07)}}
@keyframes vse-spin{to{transform:rotate(360deg)}}
@keyframes vse-float-a{0%,100%{transform:translateY(4px) rotate(-4deg)}50%{transform:translateY(-9px) rotate(-1.5deg)}}
@keyframes vse-float-b{0%,100%{transform:translateY(3px) rotate(2deg)}50%{transform:translateY(-8px) rotate(-.5deg)}}
@keyframes vse-float-c{0%,100%{transform:translateY(2px)}50%{transform:translateY(-9px)}}
@keyframes vse-pulse-bar{0%,100%{opacity:.75;width:58%}50%{opacity:1;width:78%}}
@keyframes vse-line{0%{opacity:0;transform:translateY(6px)}2%,29%{opacity:1;transform:translateY(0)}33%,100%{opacity:0;transform:translateY(-6px)}}
@keyframes vse-type{0%,2%{width:0}14%,100%{width:calc(var(--n,18) * 1ch)}}
@keyframes vse-caret{50%{border-right-color:transparent}}

@media(max-width:1100px){
  .vs-studio .vse-split{grid-template-columns:1fr}
  .vs-studio .vse-theory-col{border-right:0;border-bottom:1px solid var(--vs-border)}
  .vs-studio .vse-items-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:820px){
  .vs-studio .vse-hero-body{grid-template-columns:1fr;padding:22px}
  .vs-studio .vse-scene{max-width:380px;height:215px;justify-self:center}
  .vs-studio .vse-browser{grid-template-columns:1fr}
  .vs-studio .vse-cats{flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--vs-border);max-height:none}
  .vs-studio .vse-cat-btn{width:auto;white-space:nowrap}
  .vs-studio .vse-ed-grid{grid-template-columns:1fr}
  .vs-studio .vse-prev-wrap{border-left:0;border-top:1px solid var(--vs-border);height:260px}
  .vs-studio .vse-prog-card{grid-template-columns:1fr}
  .vs-studio .vse-brand,.vs-studio .vse-workbar,.vs-studio .vse-body,.vs-studio .vse-catalog{padding-left:16px;padding-right:16px}
}
@media(max-width:540px){
  .vs-studio .vse-items-grid{grid-template-columns:1fr}
  .vs-studio .vse-lib-count{display:none}
  .vs-studio .vse-actions .vs-primary{width:100%;margin-left:0}
}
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

  /* =====================================================================
     6. ГЛАВНЫЙ КОМПОНЕНТ: VS SCHOOL ENCYCLOPEDIA + AI STUDIO
     ===================================================================== */
  const CodePlayground = ({ theme: themeProp }) => {
    const theme = useStudioTheme(themeProp);
    const categories = Object.keys(WEB_DATABASE);
    const [lang, setLang] = useState('ru');
    const ui = (ru, en, uz) => lang === 'en' ? en : lang === 'uz' ? uz : ru;

    const [mode, setMode] = useState('learn'); // 'learn' | 'sandbox'
    const [catalogOpen, setCatalogOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [selectedCat, setSelectedCat] = useState(categories[0]);
    const [catQuery, setCatQuery] = useState('');
    const [globalQ, setGlobalQ] = useState('');
    const [globalOpen, setGlobalOpen] = useState(false);
    const [customCmd, setCustomCmd] = useState('');

    // Active topic & AI-generated full lesson
    const [activeItem, setActiveItem] = useState(ALL_ITEMS[0]);
    const [lesson, setLesson] = useState(SEED_LESSONS[ALL_ITEMS[0].name] || null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [genError, setGenError] = useState('');
    const lessonCacheRef = useRef({ ...SEED_LESSONS });
    const reqIdRef = useRef(0);
    const abortRef = useRef(null);

    // Code editor & preview state
    const [code, setCode] = useState(() => SEED_LESSONS[ALL_ITEMS[0].name].starter);
    const codeRef = useRef(code);
    const sandboxRef = useRef({ ...DEFAULT_CODE });
    const [activeTab, setActiveTab] = useState('html');
    const [edView, setEdView] = useState('split'); // 'code' | 'split' | 'preview'
    const [srcDoc, setSrcDoc] = useState(() => siteDocument(SEED_LESSONS[ALL_ITEMS[0].name].starter, true));
    const [runVer, setRunVer] = useState(0);
    const [runtimeErr, setRuntimeErr] = useState(null);

    // Practice check, hints & mastery
    const [hintLvl, setHintLvl] = useState(0);
    const [checkRes, setCheckRes] = useState(null);
    const [isChecking, setIsChecking] = useState(false);
    const [masteryCount, setMasteryCount] = useState(0);
    const [copied, setCopied] = useState(false);
    const [toast, setToast] = useState('');
    const toastTimer = useRef(null);

    // Per-UID Firestore progress (zero cross-account leakage)
    const [activeUid, setActiveUid] = useState(() => window.auth?.currentUser?.uid || null);
    const [userInfo, setUserInfo] = useState({ email: window.auth?.currentUser?.email || '', name: window.auth?.currentUser?.displayName || '' });
    const [progress, setProgress] = useState({ xp: 0, completed: [], streak: 0 });
    const cloudReadyRef = useRef(false);

    const taRefs = useRef({}), preRefs = useRef({}), gutterRefs = useRef({}), iframeRef = useRef(null);

    const showToast = useCallback(txt => {
      clearTimeout(toastTimer.current);
      setToast(txt);
      toastTimer.current = setTimeout(() => setToast(''), 2600);
    }, []);

    // Listen for auth changes & Firestore per-UID snapshot
    useEffect(() => {
      const unsubAuth = window.auth?.onAuthStateChanged?.(u => {
        setActiveUid(u?.uid || null);
        setUserInfo({ email: u?.email || '', name: u?.displayName || '' });
      });
      const onMsg = e => {
        if (e.source !== iframeRef.current?.contentWindow || e.data?.__vsStudio !== true) return;
        setRuntimeErr(String(e.data.message || 'Ошибка JS').slice(0, 400));
      };
      window.addEventListener('message', onMsg);
      return () => {
        unsubAuth?.();
        abortRef.current?.abort();
        clearTimeout(toastTimer.current);
        window.removeEventListener('message', onMsg);
      };
    }, []);

    useEffect(() => {
      cloudReadyRef.current = false;
      if (!activeUid || !window.db) {
        setProgress({ xp: 0, completed: [], streak: 0 });
        cloudReadyRef.current = true;
        return;
      }
      const ref = window.db.collection('users').doc(activeUid);
      const apply = d => {
        if (d?.nickname) setUserInfo(prev => ({ ...prev, name: d.nickname }));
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
      setSrcDoc(siteDocument(c, true));
      setRunVer(v => v + 1);
      setRuntimeErr(null);
      setActiveTab(focusLang);
    }

    function updateEditor(l, val) {
      const next = { ...codeRef.current, [l]: val };
      codeRef.current = next;
      if (mode === 'sandbox') sandboxRef.current = next;
      setCode(next);
    }

    function runPreview() {
      setRuntimeErr(null);
      setSrcDoc(siteDocument(codeRef.current, true));
      setRunVer(v => v + 1);
    }

    // Generate full detailed notebook lesson + practice via Gemini Worker for ANY of the 215+ commands
    async function loadLessonFor(item, forceNew = false) {
      setMode('learn');
      setCatalogOpen(false);
      setGlobalOpen(false);
      setActiveItem(item);
      setSelectedCat(item.category && WEB_DATABASE[item.category] ? item.category : categories[0]);
      setHintLvl(0);
      setCheckRes(null);
      setGenError('');
      if (!forceNew) setMasteryCount(0);

      if (!forceNew && lessonCacheRef.current[item.name]) {
        const cached = lessonCacheRef.current[item.name];
        setLesson(cached);
        applyCode(cached.starter, cached.lang || item.lang || 'html');
        return;
      }

      abortRef.current?.abort();
      const rid = ++reqIdRef.current;
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      setIsGenerating(true);
      setLesson(null);

      const prompt = `Ты — ведущий преподаватель Full-Stack веб-разработки в VS School (Ultimate LMS).
Ученик выбрал тему из энциклопедии (это название тега/свойства/команды): ${JSON.stringify(item.name)} (язык: ${item.lang || 'html/css/js'}, категория: ${item.category || 'Веб-разработка'}).
Создай ПОЛНОЦЕННЫЙ, ПОДРОБНЫЙ учебный урок-конспект (чтобы ученик мог записать определение и правила в тетрадь) и практическую задачу для встроенного редактора HTML/CSS/JS.

Верни ТОЛЬКО чистый валидный JSON без markdown-обёрток (\`\`\`) строго по схеме:
{
  "name": "${item.name.replace(/"/g, '\\"')}",
  "enName": "Полное английское название и смысл (например: CSS Flexbox Container)",
  "lang": "${item.lang || 'html'}",
  "difficulty": "${item.diff || 'medium'}",
  "xp": ${XP_BY_DIFF[item.diff] || 100},
  "def": {
    "ru": "Подробное определение для тетради (4–6 предложений): что это такое, от какого английского слова происходит, как работает в браузере, где используется в реальных сайтах и какие есть важные нюансы.",
    "en": "Detailed textbook definition (4-5 sentences) with real-world usage.",
    "uz": "Дафтарга ёзиш учун батафсил таъриф (4-5 гап, кирилл алифбосида)."
  },
  "syntax": "2–3 чистых примера синтаксиса именно этой команды (строки разделены \\n, без лишнего текста)",
  "params": [
    ["элемент / атрибут / параметр 1", "подробное объяснение, что делает и какие значения принимает"],
    ["элемент / атрибут / параметр 2", "подробное объяснение"],
    ["элемент / атрибут / параметр 3", "подробное объяснение"]
  ],
  "remember": {
    "ru": "Важное правило в тетрадь и главная ошибка новичков, которой нужно избегать.",
    "en": "Key rule to remember and common beginner pitfall.",
    "uz": "Дафтарга ёзиш керак бўлган муҳим қоида ва асосий хато."
  },
  "taskDesc": {
    "ru": "Чёткое, понятное практическое задание (2–3 предложения): что именно ученик должен дописать во вкладке ${(item.lang || 'html').toUpperCase()}, чтобы увидеть результат в предпросмотре.",
    "en": "Clear practical coding task for the editor.",
    "uz": "Амалий вазифа: редакторда нима ёзиш кераклигини аниқ тушунтиринг."
  },
  "hints": {
    "ru": ["Подсказка 1 (идея)", "Подсказка 2 (синтаксис)", "Подсказка 3 (почти готовый шаблон)"],
    "en": ["Hint 1", "Hint 2", "Hint 3"],
    "uz": ["Ёрдам 1", "Ёрдам 2", "Ёрдам 3"]
  },
  "starter": {
    "html": "Стартовый HTML-код задачи (уже красиво оформленный, но без решения ученика)",
    "css": "Стартовый CSS-код (тёмный фон #171528, светлый текст #f5f0ff, фиолетовый акцент #b88cff)",
    "js": "Стартовый JS-код (если задача на JS — с комментарием, где писать решение)"
  },
  "solution": {
    "html": "Эталонный HTML (обязательно заполни, если lang=html)",
    "css": "Эталонный CSS (обязательно заполни, если lang=css)",
    "js": "Эталонный JS (обязательно заполни, если lang=js)"
  }
}
Правила: без эмодзи, без markdown внутри JSON-полей, решение в solution должно реально работать в браузере, а starter НЕ должен содержать готового решения.`;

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
        const normalized = {
          ...parsed,
          lang: LANGS.includes(parsed.lang) ? parsed.lang : (item.lang || 'html'),
          xp: XP_BY_DIFF[parsed.difficulty] || XP_BY_DIFF[item.diff] || 100
        };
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
      // Fast local regex check if seeded checks exist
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

      // AI semantic verification for all 215+ dynamically generated lessons
      setIsChecking(true);
      setCheckRes(null);
      try {
        const cur = codeRef.current;
        const verifyPrompt = `Ты проверяешь практическое задание ученика в VS School.
Изучаемая команда: ${lesson.name} (${lesson.lang}).
Условие задачи: ${lesson.taskDesc?.ru}
Стартовый код (НЕ засчитывать, если ученик ничего не изменил): ${JSON.stringify(lesson.starter?.[lesson.lang] || '')}
Код ученика:
HTML:\n${cur.html}\nCSS:\n${cur.css}\nJS:\n${cur.js}

Верни ТОЛЬКО JSON: {"ok": true/false, "msg": "Краткий доброжелательный ответ на русском (1-2 предложения): если ok=true — похвали; если ok=false — точно скажи, чего не хватает или где ошибка."}`;
        const res = await fetch('https://gemini-proxy-lms.msleaderindustry.workers.dev', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: verifyPrompt }] }] })
        });
        if (!res.ok) throw new Error('Сервис проверки временно недоступен');
        const data = await res.json();
        const raw = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
        const parsed = JSON.parse(raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, ''));
        if (parsed?.ok === true) {
          onLessonSolved(parsed.msg);
        } else {
          setCheckRes({ ok: false, msg: parsed?.msg || 'Пока не совсем верно — проверь код и попробуй ещё раз.' });
        }
      } catch (e) {
        setCheckRes({ ok: false, msg: 'Не удалось проверить решение. Попробуй ещё раз.' });
      } finally {
        setIsChecking(false);
      }
    }

    function onLessonSolved(customMsg) {
      const gained = lesson.xp || 100;
      const nextMastery = masteryCount + 1;
      setMasteryCount(nextMastery);
      setCheckRes({ ok: true, msg: customMsg || ui(`Отлично! Задание выполнено верно (+${gained} XP).`, `Great job! (+${gained} XP)`, `Ажойиб! (+${gained} XP)`) });
      const already = progress.completed.includes(lesson.name);
      const next = {
        xp: progress.xp + gained,
        completed: already ? progress.completed : [...progress.completed, lesson.name],
        streak: progress.streak + 1
      };
      setProgress(next);
      saveCloud(next);
      showToast(`+${gained} XP`);
    }

    function handleNextCommand() {
      const idx = ALL_ITEMS.findIndex(x => x.name === activeItem.name);
      const nextItem = ALL_ITEMS[(idx + 1) % ALL_ITEMS.length];
      loadLessonFor(nextItem, false);
    }

    function handleCustomGenerate(e) {
      e?.preventDefault();
      const q = customCmd.trim();
      if (!q || isGenerating) return;
      const found = ITEM_MAP[q.toLowerCase()] || ALL_ITEMS.find(x => x.name.toLowerCase().includes(q.toLowerCase()));
      if (found) {
        loadLessonFor(found, false);
      } else {
        const guessLang = q.startsWith('<') ? 'html' : (q.includes(':') || q.includes('-')) && !q.includes('(') ? 'css' : 'js';
        loadLessonFor({ name: q, lang: guessLang, diff: 'medium', short: 'Пользовательский урок ИИ', category: 'Магия ИИ' }, true);
      }
      setCustomCmd('');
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

    const globalMatches = useMemo(() => {
      const q = globalQ.trim().toLowerCase();
      if (!q) return [];
      return ALL_ITEMS.filter(x => x.name.toLowerCase().includes(q) || x.short.toLowerCase().includes(q) || x.category.toLowerCase().includes(q)).slice(0, 18);
    }, [globalQ]);

    const catItems = useMemo(() => {
      const list = (WEB_DATABASE[selectedCat] || []).map(([name, l, diff, short]) => ({ name, lang: l, diff, short, category: selectedCat }));
      const q = catQuery.trim().toLowerCase();
      return q ? list.filter(x => x.name.toLowerCase().includes(q) || x.short.toLowerCase().includes(q)) : list;
    }, [selectedCat, catQuery]);

    const lvl = 1 + Math.floor(progress.xp / 500);
    const lvlPct = Math.min(100, Math.round((progress.xp % 500) / 5));
    const tText = obj => typeof obj === 'string' ? obj : (obj?.[lang] || obj?.ru || '');

    return React.createElement("section", { className: `vs-studio theme-${theme}`, "aria-label": "VS School Encyclopedia" },
      React.createElement("style", null, VS_STYLES),

      /* HERO HEADER WITH UNIQUE ANIMATED 3D WEB SCENE */
      React.createElement("header", { className: "vse-hero" },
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
            React.createElement("p", null, ui('Выбери любой из 215 тегов HTML, свойств CSS и команд JavaScript — получи подробный конспект в тетрадь, синтаксис и живую практику с проверкой.', 'Pick any of 215 HTML tags, CSS properties, and JS commands for a full notebook guide and live coding practice.', '215 та HTML, CSS ва JavaScript буйруқларидан бирини танланг — батафсил конспект ва жонли амалиёт олинг.'))
          ),
          React.createElement("div", { className: "vse-scene", "aria-hidden": "true" },
            React.createElement("div", { className: "vse-halo" }),
            React.createElement("div", { className: "vse-orbit" }),
            React.createElement("div", { className: "vse-browser-win" },
              React.createElement("div", { className: "vse-win-bar" },
                React.createElement("i", null), React.createElement("i", null), React.createElement("i", null),
                React.createElement("span", null, "VS SCHOOL LIVE")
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

      /* WORKBAR (Catalog + Global Search + Progress) */
      React.createElement("div", { className: "vse-workbar" },
        React.createElement("button", {
          type: "button", className: `vse-cat-toggle ${catalogOpen ? 'active' : ''}`,
          onClick: () => setCatalogOpen(v => !v)
        },
          React.createElement(SIcon, { name: "layers", size: 16, style: { color: 'var(--vs-accent)' } }),
          React.createElement("span", null, ui('Каталог всех команд', 'All commands catalog', 'Барча буйруқлар каталоги')),
          React.createElement(SIcon, { name: "chevronDown", size: 16, style: { transform: catalogOpen ? 'rotate(180deg)' : 'none', transition: 'transform .2s' } })
        ),
        React.createElement("div", { className: "vse-gsearch", onBlur: e => { if (!e.currentTarget.contains(e.relatedTarget)) setGlobalOpen(false); } },
          React.createElement("span", { className: "vse-gsearch-ic" }, React.createElement(SIcon, { name: "search", size: 15 })),
          React.createElement("input", {
            value: globalQ,
            placeholder: ui('Поиск среди 215 команд (напр. flex, fetch, table, map)…', 'Search 215 commands (flex, fetch, map)…', '215 буйруқ ичидан қидириш…'),
            onChange: e => { setGlobalQ(e.target.value); setGlobalOpen(true); },
            onFocus: () => setGlobalOpen(true)
          }),
          globalOpen && globalQ.trim() && React.createElement("div", { className: "vse-gsearch-drop" },
            globalMatches.length ? globalMatches.map(m => React.createElement("button", {
              key: m.name, type: "button", className: "vse-gsearch-item",
              onMouseDown: () => { loadLessonFor(m, false); setGlobalQ(''); }
            },
              React.createElement("span", { style: { display: 'flex', alignItems: 'center', gap: 8 } },
                React.createElement("span", { className: `vse-dot ${m.diff}` }),
                React.createElement("b", { style: { fontFamily: 'Consolas,monospace', color: 'var(--vs-accent)' } }, m.name),
                React.createElement("span", { style: { color: 'var(--vs-text-dim)' } }, m.short)
              ),
              React.createElement("span", { style: { fontSize: 10, color: 'var(--vs-text-dim2)' } }, m.lang.toUpperCase())
            )) : React.createElement("button", {
              type: "button", className: "vse-gsearch-item",
              onMouseDown: () => { setCustomCmd(globalQ); setGlobalOpen(false); setCatalogOpen(true); }
            }, ui(`Создать ИИ-урок по «${globalQ}»`, `Generate AI lesson for "${globalQ}"`, `«${globalQ}» учун ИИ-дарс яратиш`))
          )
        ),
        React.createElement("span", { className: "vse-lib-count" }, `${ALL_ITEMS.length} `, ui('команд в базе', 'commands in DB', 'буйруқ базада')),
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
        React.createElement("div", { className: "vse-prog-card" },
          React.createElement("div", { className: "vse-user-row" },
            React.createElement("div", { className: "vse-avatar" }, (userInfo.name || userInfo.email || 'U')[0].toUpperCase()),
            React.createElement("div", null,
              React.createElement("strong", { style: { fontSize: 14, display: 'block' } }, userInfo.name || userInfo.email || ui('Ученик', 'Student', 'Ўқувчи')),
              React.createElement("span", { style: { fontSize: 11, color: 'var(--vs-text-dim)' } }, `${ui('Уровень', 'Level', 'Даража')} ${lvl} · ${progress.xp % 500} / 500 XP`)
            )
          ),
          React.createElement("div", { className: "vse-stats-3" },
            React.createElement("div", { className: "vse-stat-box" }, React.createElement("b", null, progress.xp), React.createElement("span", null, "Всего XP")),
            React.createElement("div", { className: "vse-stat-box" }, React.createElement("b", null, `${progress.completed.length}/${ALL_ITEMS.length}`), React.createElement("span", null, ui('Освоено', 'Mastered', 'Ўзлаштирилди'))),
            React.createElement("div", { className: "vse-stat-box" }, React.createElement("b", null, progress.streak), React.createElement("span", null, ui('Серия', 'Streak', 'Серия')))
          ),
          React.createElement("div", { className: "vse-lvl-track" }, React.createElement("i", { style: { width: `${lvlPct}%` } }))
        )
      ),

      /* EXPANDABLE 215-COMMAND CATALOG + AI MAGIC */
      catalogOpen && React.createElement("div", { className: "vse-catalog" },
        React.createElement("form", { className: "vse-ai-magic", onSubmit: handleCustomGenerate },
          React.createElement("span", { className: "vse-ai-magic-title" }, React.createElement(SIcon, { name: "sparkles", size: 15 }), ui('Магия ИИ:', 'AI Magic:', 'ИИ Сеҳри:')),
          React.createElement("input", {
            value: customCmd,
            onChange: e => setCustomCmd(e.target.value),
            placeholder: ui('Введи ЛЮБОЙ тег HTML, свойство CSS или метод JS (напр. grid-template-areas, Promise.all)…', 'Type ANY HTML tag, CSS property or JS method…', 'Исталган HTML, CSS ёки JS буйруғини киритинг…')
          }),
          React.createElement("button", { type: "submit", className: "vs-btn vs-primary", disabled: isGenerating || !customCmd.trim() },
            React.createElement(SIcon, { name: "sparkles", size: 14 }), ui('Сгенерировать урок', 'Generate lesson', 'Дарс яратиш')
          )
        ),
        React.createElement("div", { className: "vse-browser" },
          React.createElement("nav", { className: "vse-cats" },
            categories.map(cat => React.createElement("button", {
              key: cat, type: "button",
              className: `vse-cat-btn ${selectedCat === cat ? 'active' : ''}`,
              style: { '--cat-color': CATEGORY_META[cat]?.color || '#b88cff' },
              onClick: () => { setSelectedCat(cat); setCatQuery(''); }
            }, React.createElement("span", null, cat), React.createElement("b", null, WEB_DATABASE[cat].length)))
          ),
          React.createElement("div", { className: "vse-items-pane" },
            React.createElement("div", { className: "vse-items-head" },
              React.createElement("h3", null, selectedCat),
              React.createElement("span", { style: { fontSize: 11, color: 'var(--vs-text-dim)' } }, `${catItems.length} / ${(WEB_DATABASE[selectedCat] || []).length}`)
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
                  return React.createElement("button", {
                    key: item.name, type: "button",
                    className: `vse-item-btn ${isAct ? 'active' : ''} ${isDone ? 'done' : ''}`,
                    onClick: () => loadLessonFor(item, false)
                  },
                    React.createElement("div", { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: 6 } },
                      React.createElement("span", { className: "vse-item-code" }, item.name),
                      isDone ? React.createElement(SIcon, { name: "check", size: 13, style: { color: 'var(--vs-mint)' } }) : React.createElement("span", { className: `vse-dot ${item.diff}` })
                    ),
                    React.createElement("span", { className: "vse-item-short" }, item.short)
                  );
                })
              )
            )
          )
        )
      ),

      /* MAIN CONTENT AREA: LEARN MODE OR FREE SANDBOX */
      React.createElement("div", { className: "vse-body" },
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
            /* Lesson Header */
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
                React.createElement("span", { className: `vse-badge ${lesson.difficulty || 'medium'}` },
                  lesson.difficulty === 'easy' ? ui('Легко', 'Easy', 'Осон') : lesson.difficulty === 'hard' ? ui('Сложно', 'Hard', 'Мураккаб') : ui('Средне', 'Medium', 'Ўртача')),
                React.createElement("span", { className: "vse-badge xp" }, React.createElement(SIcon, { name: "bolt", size: 13 }), `+${lesson.xp} XP`),
                React.createElement("div", { className: "vse-mastery" },
                  React.createElement("span", null, ui('Освоение:', 'Mastery:', 'Ўзлаштириш:')),
                  React.createElement("i", { className: masteryCount > 0 ? 'on' : '' }),
                  React.createElement("i", { className: masteryCount > 1 ? 'on' : '' }),
                  React.createElement("b", null, `${Math.min(masteryCount, REQUIRED_MASTERY)}/${REQUIRED_MASTERY}`)
                )
              )
            ),

            /* 2-Column Split: Detailed Notebook Theory (Left) + Live Code Practice (Right) */
            React.createElement("div", { className: "vse-split" },
              /* LEFT: FULL NOTEBOOK THEORY */
              React.createElement("div", { className: "vse-theory-col" },
                React.createElement("div", { className: "vse-sec-head" },
                  React.createElement("span", { className: "vse-sec-ic" }, React.createElement(SIcon, { name: "book", size: 16 })),
                  React.createElement("div", null,
                    React.createElement("b", null, ui('Полный конспект для тетради', 'Full Notebook Guide', 'Дафтар учун тўлиқ конспект')),
                    React.createElement("small", null, ui('Определение · Синтаксис · Параметры', 'Definition · Syntax · Parameters', 'Таъриф · Синтаксис · Параметрлар'))
                  )
                ),
                React.createElement("div", { className: "vse-def-box" }, tText(lesson.def)),
                React.createElement("div", { className: "vse-syntax-card" },
                  React.createElement("div", { className: "vse-syntax-bar" },
                    React.createElement("span", null, ui('Примеры синтаксиса', 'Syntax Examples', 'Синтаксис мисоллари')),
                    React.createElement("button", {
                      type: "button", className: "vs-btn", style: { minHeight: 28, padding: '4px 9px', fontSize: 10.5 },
                      onClick: () => {
                        navigator.clipboard?.writeText(lesson.syntax || '');
                        setCopied(true); showToast(ui('Синтаксис скопирован', 'Copied', 'Нусха олинди'));
                        setTimeout(() => setCopied(false), 1500);
                      }
                    }, React.createElement(SIcon, { name: copied ? "check" : "copy", size: 12 }), copied ? ui('Готово', 'Copied', 'Тайёр') : ui('Копировать', 'Copy', 'Нусха'))
                  ),
                  React.createElement("pre", {
                    className: "vse-syntax-pre",
                    dangerouslySetInnerHTML: { __html: tokenizeCode(lesson.syntax, lesson.lang) }
                  })
                ),
                Array.isArray(lesson.params) && lesson.params.length > 0 && React.createElement("div", { className: "vse-params" },
                  lesson.params.map(([k, desc], idx) => React.createElement("div", { key: idx, className: "vse-param-row" },
                    React.createElement("code", null, k),
                    React.createElement("span", null, desc)
                  ))
                ),
                lesson.remember && React.createElement("div", { className: "vse-remember" },
                  React.createElement("strong", null, ui('Важно запомнить: ', 'Remember: ', 'Муҳим қоида: ')),
                  tText(lesson.remember)
                )
              ),

              /* RIGHT: LIVE CODE PRACTICE + PREVIEW */
              React.createElement("div", { className: "vse-practice-col" },
                React.createElement("div", { className: "vse-sec-head" },
                  React.createElement("span", { className: "vse-sec-ic", style: { color: 'var(--vs-mint)', background: 'rgba(45,212,191,.14)' } }, React.createElement(SIcon, { name: "target", size: 16 })),
                  React.createElement("div", null,
                    React.createElement("b", null, ui('Твоя практика', 'Your Practice', 'Сизнинг амалиётингиз')),
                    React.createElement("small", null, ui('Напиши код и проверь его в живом предпросмотре', 'Write code and test in live preview', 'Код ёзинг ва жонли натижани кўринг'))
                  )
                ),
                React.createElement("div", { className: "vse-task-box" }, tText(lesson.taskDesc)),

                React.createElement("div", { className: "vse-studio-box" },
                  React.createElement("div", { className: "vse-tabs-bar" },
                    React.createElement("div", { className: "vse-file-tabs" },
                      LANGS.map(l => React.createElement("button", {
                        key: l, type: "button",
                        className: `vse-file-tab ${activeTab === l ? 'active' : ''}`,
                        onClick: () => setActiveTab(l)
                      }, React.createElement("span", { className: "vse-file-dot", style: { background: LANG_META[l].accent } }), LANG_META[l].short))
                    ),
                    React.createElement("div", { style: { display: 'flex', gap: 5 } },
                      [['code', 'Код'], ['split', 'Рядом'], ['preview', 'Сайт']].map(([vId, lbl]) => React.createElement("button", {
                        key: vId, type: "button", className: `vse-file-tab ${edView === vId ? 'active' : ''}`,
                        onClick: () => setEdView(vId)
                      }, lbl)),
                      React.createElement("button", {
                        type: "button", className: "vs-btn", style: { minHeight: 30, padding: '4px 10px', fontSize: 11 },
                        onClick: runPreview
                      }, React.createElement(SIcon, { name: "play", size: 12 }), ui('Запуск', 'Run', 'Ишга тушириш'))
                    )
                  ),
                  React.createElement("div", { className: `vse-ed-grid view-${edView}` },
                    edView !== 'preview' && React.createElement("div", { className: "vse-ed-wrap" },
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
                    edView !== 'code' && React.createElement("div", { className: "vse-prev-wrap" },
                      React.createElement("iframe", {
                        key: runVer, ref: iframeRef, srcDoc, title: "VS School Preview",
                        sandbox: "allow-scripts allow-modals", referrerPolicy: "no-referrer"
                      })
                    )
                  )
                ),

                runtimeErr && React.createElement("div", { className: "vse-result bad" },
                  React.createElement("span", null, `JS: ${runtimeErr}`)
                ),

                hintLvl > 0 && React.createElement("div", { className: "vse-hint-box" },
                  (lesson.hints?.[lang] || lesson.hints?.ru || []).slice(0, hintLvl).map((h, i) => React.createElement("div", { key: i },
                    React.createElement("strong", null, `${ui('Подсказка', 'Hint', 'Ёрдам')} ${i + 1}: `), h
                  )),
                  hintLvl >= 3 && lesson.solution && React.createElement("div", { style: { marginTop: 4 } },
                    React.createElement("button", {
                      type: "button", className: "vs-btn", style: { minHeight: 32, padding: '5px 11px', fontSize: 11 },
                      onClick: () => { applyCode({ ...codeRef.current, ...lesson.solution }, lesson.lang); showToast(ui('Эталонное решение подставлено', 'Solution inserted', 'Ечим қўйилди')); }
                    }, React.createElement(SIcon, { name: "eye", size: 13 }), ui('Подставить решение в редактор', 'Insert solution', 'Ечимни редакторга қўйиш'))
                  )
                ),

                checkRes && React.createElement("div", { className: `vse-result ${checkRes.ok ? 'ok' : 'bad'}` },
                  React.createElement("span", null, checkRes.msg),
                  checkRes.ok && React.createElement("div", { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                    React.createElement("button", { type: "button", className: "vs-btn", onClick: () => loadLessonFor(activeItem, true) },
                      React.createElement(SIcon, { name: "refresh", size: 14 }), ui('Ещё задача', 'Another task', 'Яна вазифа')),
                    React.createElement("button", { type: "button", className: "vs-btn vs-primary", onClick: handleNextCommand },
                      ui('Следующая команда', 'Next command', 'Кейинги буйруқ'), React.createElement(SIcon, { name: "arrowRight", size: 14 }))
                  )
                ),

                React.createElement("div", { className: "vse-actions" },
                  React.createElement("button", { type: "button", className: "vs-btn", onClick: () => loadLessonFor(activeItem, true) },
                    React.createElement(SIcon, { name: "refresh", size: 14 }), ui('Другая задача', 'New task', 'Бошқа вазифа')),
                  React.createElement("button", { type: "button", className: "vs-btn", disabled: hintLvl >= 3, onClick: () => setHintLvl(h => Math.min(3, h + 1)) },
                    React.createElement(SIcon, { name: "bulb", size: 14 }), `${ui('Подсказка', 'Hint', 'Ёрдам')} ${hintLvl > 0 ? `(${hintLvl}/3)` : ''}`),
                  React.createElement("button", { type: "button", className: "vs-btn vs-primary", disabled: isChecking, onClick: checkPractice },
                    React.createElement(SIcon, { name: "check", size: 15 }), isChecking ? ui('Проверяем…', 'Checking…', 'Текширилмоқда…') : ui('Проверить решение', 'Check solution', 'Текшириш'))
                )
              )
            )
          )
        ) : (
          /* FREE SANDBOX MODE ("Мой сайт") */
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
                React.createElement("button", { type: "button", className: "vs-btn", onClick: () => { const blank = { html: '<h1>Чистый лист</h1>\n<p>Начни писать свой код.</p>', css: 'body { font-family: "Segoe UI", sans-serif; padding: 24px; }', js: '' }; sandboxRef.current = blank; applyCode(blank, 'html'); } },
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
              React.createElement("div", { style: { display: 'flex', gap: 5 } },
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
              edView !== 'code' && React.createElement("div", { className: "vse-prev-wrap", style: { height: 480 } },
                React.createElement("iframe", {
                  key: runVer, ref: iframeRef, srcDoc, title: "VS School Sandbox",
                  sandbox: "allow-scripts allow-modals", referrerPolicy: "no-referrer"
                })
              )
            )
          )
        )
      ),

      toast && React.createElement("div", { className: "vse-toast", role: "status" },
        React.createElement(SIcon, { name: "check", size: 16, style: { color: 'var(--vs-mint)' } }),
        toast
      )
    );
  };

  Object.assign(window, { CodePlayground });
})();
