/* VS School v11 — Clean Encyclopedia (215 commands), Notebook Reference, Sticky Live Lab, AI Trainer & Sandbox */
(function () {
  if (typeof React === 'undefined') return;
  const { useState, useEffect, useRef, useMemo, useCallback } = React;

  const REQUIRED_MASTERY = 2;
  const AI_WORKER_URL = 'https://gemini-proxy-lms.msleaderindustry.workers.dev';
  const WEB_DATABASE = {"HTML · Текст и заголовки": [["<h1>–<h6>", "html", "easy", "Заголовки 6 уровней"], ["<p>", "html", "easy", "Абзац текста"], ["<span>", "html", "easy", "Строчный контейнер"], ["<strong>", "html", "easy", "Важный жирный текст"], ["<em>", "html", "easy", "Логический курсив"], ["<mark>", "html", "easy", "Выделение маркером"], ["<small>", "html", "easy", "Мелкий примечательный текст"], ["<blockquote>", "html", "easy", "Блочная цитата"], ["<q>", "html", "easy", "Строчная цитата"], ["<code>", "html", "easy", "Фрагмент кода"], ["<pre>", "html", "easy", "Предформатированный текст"], ["<br>", "html", "easy", "Перенос строки"], ["<hr>", "html", "easy", "Горизонтальный разделитель"], ["<abbr>", "html", "medium", "Аббревиатура с title"], ["<time>", "html", "medium", "Машиночитаемая дата/время"], ["<sup>", "html", "easy", "Верхний индекс (степень)"], ["<sub>", "html", "easy", "Нижний индекс (формула)"], ["<del> / <ins>", "html", "medium", "Удалённый и добавленный текст"]], "HTML · Списки, ссылки и медиа": [["<ul>", "html", "easy", "Маркированный список"], ["<ol>", "html", "easy", "Нумерованный список"], ["<li>", "html", "easy", "Пункт списка"], ["<dl> / <dt> / <dd>", "html", "medium", "Список определений"], ["<a>", "html", "easy", "Гиперссылка и якорь"], ["<img>", "html", "easy", "Изображение (src, alt)"], ["<picture>", "html", "medium", "Адаптивные изображения"], ["<figure>", "html", "easy", "Контейнер иллюстрации"], ["<figcaption>", "html", "easy", "Подпись к figure"], ["<svg>", "html", "medium", "Векторная графика"], ["<audio>", "html", "medium", "Аудиоплеер HTML5"], ["<video>", "html", "medium", "Видеоплеер HTML5"], ["<source>", "html", "medium", "Источник медиафайла"], ["<iframe>", "html", "medium", "Встроенный фрейм"], ["<canvas>", "html", "hard", "Холст для 2D/3D графики"], ["<map> / <area>", "html", "hard", "Карта кликабельных областей"], ["<embed>", "html", "medium", "Встраивание внешнего контента"]], "HTML · Таблицы и формы": [["<table>", "html", "easy", "Таблица данных"], ["<thead>", "html", "easy", "Шапка таблицы"], ["<tbody>", "html", "easy", "Основное тело таблицы"], ["<tfoot>", "html", "medium", "Итоговая строка таблицы"], ["<tr>", "html", "easy", "Строка таблицы"], ["<th>", "html", "easy", "Ячейка-заголовок"], ["<td>", "html", "easy", "Ячейка данных"], ["<caption>", "html", "easy", "Название таблицы"], ["<form>", "html", "easy", "Форма отправки данных"], ["<label>", "html", "easy", "Подпись к полю формы"], ["<input>", "html", "easy", "Поле ввода (text/email/...)"], ["<textarea>", "html", "easy", "Многострочное текстовое поле"], ["<select>", "html", "easy", "Выпадающий список"], ["<option>", "html", "easy", "Пункт выпадающего списка"], ["<optgroup>", "html", "medium", "Группа пунктов в select"], ["<button>", "html", "easy", "Интерактивная кнопка"], ["<fieldset>", "html", "medium", "Группа полей формы"], ["<legend>", "html", "medium", "Заголовок fieldset"], ["<datalist>", "html", "medium", "Автодополнение для input"], ["<progress>", "html", "medium", "Индикатор выполнения"], ["<meter>", "html", "medium", "Шкала измерения значения"]], "HTML · Семантика и атрибуты": [["<header>", "html", "easy", "Шапка сайта или секции"], ["<nav>", "html", "easy", "Навигационное меню"], ["<main>", "html", "easy", "Главный контент страницы"], ["<section>", "html", "easy", "Тематический раздел"], ["<article>", "html", "easy", "Независимая карточка/статья"], ["<aside>", "html", "easy", "Боковая панель"], ["<footer>", "html", "easy", "Подвал страницы"], ["<div>", "html", "easy", "Универсальный блочный контейнер"], ["<details>", "html", "easy", "Раскрывающийся спойлер"], ["<summary>", "html", "easy", "Заголовок спойлера details"], ["<dialog>", "html", "medium", "Нативное модальное окно"], ["<template>", "html", "hard", "HTML-шаблон для JS"], ["class / id", "html", "easy", "Идентификация для CSS и JS"], ["data-*", "html", "medium", "Пользовательские атрибуты"], ["aria-label", "html", "medium", "Доступность для скринридеров"], ["<meta>", "html", "medium", "Метаданные и viewport"]], "CSS · Текст, шрифты и цвета": [["color", "css", "easy", "Цвет текста"], ["background", "css", "easy", "Фон элемента (цвет/градиент)"], ["background-color", "css", "easy", "Сплошной цвет фона"], ["background-image", "css", "medium", "Фоновая картинка или градиент"], ["background-size", "css", "medium", "Масштаб фона (cover/contain)"], ["linear-gradient()", "css", "medium", "Линейный градиент"], ["radial-gradient()", "css", "medium", "Радиальный градиент"], ["font-family", "css", "easy", "Семейство шрифтов"], ["font-size", "css", "easy", "Размер шрифта"], ["font-weight", "css", "easy", "Жирность начертания (100–900)"], ["font-style", "css", "easy", "Курсив / обычный стиль"], ["line-height", "css", "easy", "Межстрочный интервал"], ["letter-spacing", "css", "easy", "Межбуквенный интервал"], ["text-align", "css", "easy", "Выравнивание текста"], ["text-decoration", "css", "easy", "Подчёркивание и линии текста"], ["text-transform", "css", "easy", "Регистр букв (uppercase)"], ["text-overflow", "css", "medium", "Многоточие при обрезке"], ["opacity", "css", "easy", "Прозрачность элемента (0..1)"]], "CSS · Блочная модель и позиция": [["width / height", "css", "easy", "Ширина и высота блока"], ["min-width / max-width", "css", "easy", "Ограничения ширины"], ["padding", "css", "easy", "Внутренний отступ"], ["margin", "css", "easy", "Внешний отступ"], ["border", "css", "easy", "Рамка вокруг блока"], ["border-radius", "css", "easy", "Скругление углов"], ["outline", "css", "medium", "Внешняя обводка фокуса"], ["box-sizing", "css", "easy", "Расчёт ширины (border-box)"], ["display", "css", "easy", "Тип отображения блока"], ["position: relative", "css", "medium", "Относительное позиционирование"], ["position: absolute", "css", "medium", "Абсолютное позиционирование"], ["position: fixed", "css", "medium", "Фиксация к окну браузера"], ["position: sticky", "css", "medium", "Липкий блок при скролле"], ["top / right / bottom / left", "css", "medium", "Координаты смещения"], ["z-index", "css", "medium", "Порядок наложения слоёв"], ["overflow", "css", "easy", "Поведение переполнения (hidden/auto)"], ["aspect-ratio", "css", "medium", "Соотношение сторон блока"], ["object-fit", "css", "medium", "Вписывание фото (cover/contain)"]], "CSS · Flexbox и Grid": [["display: flex", "css", "easy", "Включение Flexbox-контейнера"], ["flex-direction", "css", "easy", "Направление оси (row/column)"], ["flex-wrap", "css", "easy", "Перенос элементов на строки"], ["justify-content", "css", "easy", "Выравнивание по главной оси"], ["align-items", "css", "easy", "Выравнивание по поперечной оси"], ["align-self", "css", "medium", "Личное выравнивание элемента"], ["flex", "css", "medium", "Сокращение grow / shrink / basis"], ["flex-grow", "css", "medium", "Растяжение свободного места"], ["order", "css", "medium", "Порядок элемента без правки HTML"], ["gap", "css", "easy", "Отступ между элементами сетки"], ["display: grid", "css", "medium", "Включение CSS Grid-сетки"], ["grid-template-columns", "css", "medium", "Колонки сетки (fr, repeat)"], ["grid-template-rows", "css", "medium", "Строки сетки"], ["grid-column", "css", "medium", "Объединение колонок (span)"], ["grid-row", "css", "medium", "Объединение строк"], ["grid-template-areas", "css", "hard", "Именованные зоны макета"], ["place-items", "css", "easy", "Центрирование в Grid одной строкой"], ["repeat() / minmax()", "css", "hard", "Автоадаптивные колонки Grid"]], "CSS · Эффекты, анимации и адаптив": [["box-shadow", "css", "easy", "Тень вокруг блока"], ["text-shadow", "css", "easy", "Тень текста"], ["filter", "css", "medium", "Фильтры (blur, brightness)"], ["backdrop-filter", "css", "medium", "Размытие фона (стекло)"], ["transform", "css", "medium", "Сдвиг, поворот, масштаб"], ["transition", "css", "easy", "Плавный переход стилей"], ["@keyframes", "css", "medium", "Ключевые кадры анимации"], ["animation", "css", "medium", "Запуск анимации keyframes"], [":hover", "css", "easy", "Стиль при наведении курсора"], [":focus", "css", "easy", "Стиль активного фокуса"], [":active", "css", "easy", "Стиль в момент нажатия"], [":nth-child()", "css", "medium", "Выбор элемента по номеру"], ["::before / ::after", "css", "medium", "Псевдоэлементы контента"], [":root / var()", "css", "medium", "CSS-переменные палитры"], ["@media", "css", "medium", "Медиазапросы для адаптива"], ["clamp()", "css", "hard", "Плавный адаптивный размер"], ["calc()", "css", "medium", "Математика внутри CSS"], ["cursor", "css", "easy", "Вид курсора (pointer)"]], "JS · Основы, условия и функции": [["const", "js", "easy", "Константа (неизменяемая ссылка)"], ["let", "js", "easy", "Изменяемая переменная"], ["typeof", "js", "easy", "Определение типа значения"], ["Шаблонные строки", "js", "easy", "Подстановка `${...}` в ``"], ["if / else", "js", "easy", "Условное ветвление"], ["Тернарный ? :", "js", "easy", "Короткое условие в строку"], ["switch / case", "js", "medium", "Выбор по точному совпадению"], ["&& / || / !", "js", "easy", "Логические И, ИЛИ, НЕ"], ["=== / !==", "js", "easy", "Строгое сравнение с типом"], ["?? (Nullish)", "js", "medium", "Значение по умолчанию для null"], ["?. (Optional Chaining)", "js", "medium", "Безопасный доступ к полям"], ["try / catch", "js", "medium", "Перехват и обработка ошибок"], ["throw new Error", "js", "medium", "Генерация собственной ошибки"], ["function", "js", "easy", "Объявление функции и return"], ["=> (Стрелочная)", "js", "easy", "Краткий синтаксис функции ES6"], ["Параметры по умолчанию", "js", "easy", "Значения аргументов по умолчанию"], ["...spread / ...rest", "js", "medium", "Распаковка и сбор аргументов"], ["Деструктуризация", "js", "medium", "Быстрое извлечение из {} и []"]], "JS · Циклы, массивы и объекты": [["for", "js", "easy", "Классический цикл со счётчиком"], ["for...of", "js", "easy", "Перебор значений массива"], ["for...in", "js", "medium", "Перебор ключей объекта"], ["while", "js", "easy", "Цикл с проверкой условия"], ["Array.push / pop", "js", "easy", "Добавить/удалить с конца"], ["Array.shift / unshift", "js", "easy", "Удалить/добавить в начало"], ["Array.splice()", "js", "medium", "Удаление/вставка по индексу"], ["Array.slice()", "js", "easy", "Копирование части массива"], ["Array.forEach()", "js", "easy", "Проход по каждому элементу"], ["Array.map()", "js", "medium", "Преобразование массива"], ["Array.filter()", "js", "medium", "Фильтрация по условию"], ["Array.reduce()", "js", "hard", "Свёртка массива в одно значение"], ["Array.find()", "js", "medium", "Поиск первого совпадения"], ["Array.some / every", "js", "medium", "Проверка хотя бы одного / всех"], ["Array.sort()", "js", "medium", "Сортировка массива"], ["Array.includes()", "js", "easy", "Проверка наличия элемента"], ["Object.keys / values / entries", "js", "medium", "Получение ключей и пар объекта"], ["Set / Map", "js", "hard", "Уникальные коллекции и словари"]], "JS · Строки, числа, даты и таймеры": [["String.trim()", "js", "easy", "Удаление пробелов по краям"], ["String.split()", "js", "easy", "Разбиение строки в массив"], ["Array.join()", "js", "easy", "Склейка массива в строку"], ["String.replace / replaceAll", "js", "easy", "Замена подстроки"], ["String.toUpperCase / Lower", "js", "easy", "Смена регистра символов"], ["String.includes / startsWith", "js", "easy", "Поиск подстроки в тексте"], ["String.slice()", "js", "easy", "Вырезание фрагмента строки"], ["Number / parseInt / parseFloat", "js", "easy", "Преобразование строки в число"], ["Number.toFixed()", "js", "easy", "Округление до N знаков"], ["Math.round / floor / ceil", "js", "easy", "Округление чисел"], ["Math.random()", "js", "easy", "Случайное число 0..1"], ["Math.max / min / abs", "js", "easy", "Максимум, минимум и модуль"], ["new Date()", "js", "medium", "Работа с датой и временем"], ["Date.now()", "js", "easy", "Текущее время в миллисекундах"], ["setTimeout()", "js", "medium", "Отложенный запуск функции"], ["setInterval()", "js", "medium", "Повторяющийся таймер"], ["JSON.stringify / parse", "js", "medium", "Упаковка и чтение JSON"]], "JS · DOM, события и Full-Stack API": [["document.getElementById()", "js", "easy", "Поиск элемента по id"], ["document.querySelector()", "js", "easy", "Поиск первого элемента по CSS"], ["document.querySelectorAll()", "js", "medium", "Поиск всех элементов по CSS"], ["element.textContent", "js", "easy", "Безопасная замена текста"], ["element.innerHTML", "js", "medium", "Вставка HTML-разметки"], ["element.style", "js", "easy", "Изменение inline-стилей"], ["element.classList", "js", "easy", "add / remove / toggle классов"], ["element.setAttribute()", "js", "medium", "Установка HTML-атрибута"], ["element.dataset", "js", "medium", "Чтение data-* атрибутов"], ["document.createElement()", "js", "medium", "Создание нового DOM-узла"], ["appendChild / remove", "js", "medium", "Вставка и удаление из DOM"], ["addEventListener()", "js", "easy", "Подписка на события UI"], ["e.preventDefault()", "js", "medium", "Отмена перезагрузки формы"], ["e.target.closest()", "js", "hard", "Делегирование событий"], ["new Promise()", "js", "hard", "Асинхронное обещание"], ["async / await", "js", "hard", "Современная асинхронность"], ["fetch() GET / POST", "js", "hard", "HTTP-запросы к Backend API"], ["localStorage", "js", "medium", "Локальное хранилище браузера"]]};
  const CATEGORY_META = {"HTML · Текст и заголовки": {"lang": "html", "color": "#f97316"}, "HTML · Списки, ссылки и медиа": {"lang": "html", "color": "#fb923c"}, "HTML · Таблицы и формы": {"lang": "html", "color": "#ea580c"}, "HTML · Семантика и атрибуты": {"lang": "html", "color": "#f59e0b"}, "CSS · Текст, шрифты и цвета": {"lang": "css", "color": "#38bdf8"}, "CSS · Блочная модель и позиция": {"lang": "css", "color": "#0ea5e9"}, "CSS · Flexbox и Grid": {"lang": "css", "color": "#6366f1"}, "CSS · Эффекты, анимации и адаптив": {"lang": "css", "color": "#8b5cf6"}, "JS · Основы, условия и функции": {"lang": "js", "color": "#eab308"}, "JS · Циклы, массивы и объекты": {"lang": "js", "color": "#d97706"}, "JS · Строки, числа, даты и таймеры": {"lang": "js", "color": "#10b981"}, "JS · DOM, события и Full-Stack API": {"lang": "js", "color": "#c084fc"}};
  const SEED_LESSONS = {"<h1>–<h6>": {"name": "<h1>–<h6>", "enName": "HTML Heading Elements (Levels 1 to 6)", "lang": "html", "difficulty": "easy", "notebookDefinition": "Парные блочные теги <h1>–<h6> создают иерархию заголовков на веб-странице. Тег <h1> обозначает самую главную тему документа и по стандарту используется один раз на странице. Теги <h2> задают названия основных разделов, а <h3>–<h6> служат для подзаголовков внутри этих разделов. Правильная структура заголовков помогает пользователям быстро сканировать текст, а поисковым системам и программам чтения экрана — понимать смысл страницы.", "syntax": "<h1>Главный заголовок страницы</h1>\n<h2>Название первого раздела</h2>\n<h3>Подзаголовок внутри раздела</h3>", "parameters": [{"name": "<h1>", "type": "Главный уровень", "desc": "Основной заголовок всей страницы (обычно один на документ)."}, {"name": "<h2>", "type": "Раздел", "desc": "Заголовки крупных логических блоков и секций."}, {"name": "<h3>–<h6>", "type": "Подразделы", "desc": "Вложенные подзаголовки по убыванию важности."}], "keyRule": "Никогда не выбирай уровень заголовка только ради размера шрифта — размер всегда настраивается в CSS через font-size, а уровни h1–h6 отвечают строго за смысловую структуру документа.", "commonMistakes": "Не пропускай уровни (например, <h4> сразу после <h1>) и не используй <h1> для логотипа на всех внутренних страницах, если есть основной заголовок статьи.", "demoCode": {"html": "<article class=\"card\">\n  <h1>Основы веб-разработки</h1>\n  <p>Структура документа строится от главного к частному.</p>\n  <h2>1. Разметка HTML5</h2>\n  <h3>Заголовки и абзацы</h3>\n  <p>Каждый раздел начинается с понятного заголовка.</p>\n</article>", "css": "body { font-family: system-ui, sans-serif; padding: 20px; background: #0f1020; color: #f1f5f9; }\n.card { background: #1a1b33; border: 1px solid #353766; border-radius: 16px; padding: 20px; }\nh1 { color: #c4b5fd; margin: 0 0 8px; font-size: 24px; }\nh2 { color: #93c5fd; margin: 16px 0 6px; font-size: 18px; }\nh3 { color: #f9a8d4; margin: 10px 0 4px; font-size: 15px; }\np { color: #cbd5e1; margin: 0; line-height: 1.5; font-size: 14px; }", "js": ""}, "task": {"title": "Собери структуру статьи о космосе", "description": "Создай внутри страницы главный заголовок <h1> с названием статьи «Исследование Марса», ниже добавь два заголовка разделов <h2> («История миссий» и «Будущие колонии») и один подзаголовок <h3> внутри второго раздела.", "starterCode": {"html": "<main>\n  <!-- Напиши здесь h1, два h2 и один h3 -->\n  \n</main>", "css": "body { font-family: system-ui, sans-serif; padding: 20px; background: #0f1020; color: #f8fafc; }\nh1 { color: #c4b5fd; }\nh2 { color: #93c5fd; }\nh3 { color: #a7f3d0; }", "js": ""}, "hints": ["Для главного заголовка используй парный тег <h1>...</h1>, а для разделов — <h2>...</h2>.", "Структура должна выглядеть так: один <h1>, затем первый <h2>, затем второй <h2> и сразу под ним <h3>.", "<main>\n  <h1>Исследование Марса</h1>\n  <h2>История миссий</h2>\n  <h2>Будущие колонии</h2>\n  <h3>Жизнь под куполом</h3>\n</main>"]}}, "display: flex": {"name": "display: flex", "enName": "CSS Flexbox Layout", "lang": "css", "difficulty": "easy", "notebookDefinition": "Свойство display: flex превращает элемент в гибкий флекс-контейнер, а всех его прямых потомков — во флекс-элементы. По умолчанию элементы выстраиваются в одну горизонтальную строку вдоль главной оси (row) и автоматически подстраивают свои размеры под свободное пространство. С помощью свойств justify-content, align-items и gap можно за пару строк выровнять карточки, кнопки, меню навигации или идеально отцентрировать любой блок по вертикали и горизонтали.", "syntax": ".container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}", "parameters": [{"name": "flex-direction", "type": "row | column", "desc": "Задаёт направление главной оси: в строку (по умолчанию) или в столбец."}, {"name": "justify-content", "type": "flex-start | center | space-between", "desc": "Выравнивание элементов вдоль главной оси."}, {"name": "align-items", "type": "stretch | center | flex-start", "desc": "Выравнивание элементов вдоль поперечной оси."}, {"name": "gap", "type": "длина (px, rem)", "desc": "Равномерный промежуток между флекс-элементами без лишних margin."}], "keyRule": "Свойство display: flex всегда пишется РОДИТЕЛЮ, а не дочерним элементам. Если нужно, чтобы карточки переносились на новую строку на узком экране, добавь родителю flex-wrap: wrap.", "commonMistakes": "Частая ошибка — писать justify-content и align-items самой кнопке вместо её контейнера, или забывать, что при flex-direction: column оси меняются местами.", "demoCode": {"html": "<div class=\"bar\">\n  <div class=\"item\">HTML5</div>\n  <div class=\"item active\">CSS3 Flex</div>\n  <div class=\"item\">JavaScript</div>\n</div>", "css": "body { font-family: system-ui, sans-serif; padding: 24px; background: #0f1020; color: #fff; }\n.bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  padding: 16px;\n  background: #1a1b33;\n  border: 1px solid #353766;\n  border-radius: 16px;\n}\n.item {\n  padding: 10px 16px;\n  border-radius: 10px;\n  background: #27294a;\n  font-weight: 600;\n  font-size: 14px;\n}\n.item.active { background: #7c3aed; }", "js": ""}, "task": {"title": "Отцентрируй 3 карточки в ряд", "description": "Сделай контейнер .deck флекс-контейнером, выровняй три карточки по центру по горизонтали и вертикали, и задай между ними расстояние gap: 16px.", "starterCode": {"html": "<div class=\"deck\">\n  <div class=\"box\">01</div>\n  <div class=\"box\">02</div>\n  <div class=\"box\">03</div>\n</div>", "css": "body { margin: 0; background: #0f1020; font-family: system-ui, sans-serif; }\n.deck {\n  min-height: 220px;\n  /* Добавь display: flex, выравнивание по центру и gap */\n}\n.box {\n  width: 68px; height: 68px; border-radius: 14px;\n  background: #7c3aed; color: #fff; font-weight: 700;\n  display: grid; place-items: center;\n}", "js": ""}, "hints": ["Внутри селектора .deck добавь display: flex;.", "Для центрирования по обеим осям используй justify-content: center; и align-items: center;.", ".deck {\n  min-height: 220px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n}"]}}, "addEventListener()": {"name": "addEventListener()", "enName": "EventTarget.addEventListener()", "lang": "js", "difficulty": "easy", "notebookDefinition": "Метод addEventListener() подписывает HTML-элемент (или окно браузера) на определённое событие — например, клик мыши, ввод текста, нажатие клавиши или отправку формы. Когда событие происходит, браузер автоматически вызывает переданную функцию-обработчик и передаёт в неё объект события (event). В отличие от устаревшего атрибута onclick, на один элемент можно повесить сколько угодно независимых обработчиков через addEventListener().", "syntax": "const btn = document.querySelector('#runBtn');\nbtn.addEventListener('click', (event) => {\n  console.log('Кнопка нажата!', event.target);\n});", "parameters": [{"name": "type", "type": "string", "desc": "Имя события без приставки on: 'click', 'input', 'keydown', 'submit'."}, {"name": "listener", "type": "Function", "desc": "Функция-обработчик, которая выполнится при наступлении события."}, {"name": "options", "type": "Object (необяз.)", "desc": "Дополнительные настройки, например { once: true } — сработать только один раз."}], "keyRule": "Имя события всегда пишется в нижнем регистре и БЕЗ слова «on» (правильно: 'click', неправильно: 'onclick'). Передавай саму функцию, а не её немедленный вызов (myFunc, а не myFunc()).", "commonMistakes": "Если написать btn.addEventListener('click', sayHi()), функция выполнится сразу при загрузке страницы, а при клике ничего не произойдёт.", "demoCode": {"html": "<div class=\"panel\">\n  <button id=\"tapBtn\">Нажми меня</button>\n  <p id=\"counter\">Кликов: 0</p>\n</div>", "css": "body { font-family: system-ui, sans-serif; padding: 24px; background: #0f1020; color: #f8fafc; }\n.panel { display: flex; align-items: center; gap: 16px; }\nbutton { background: #7c3aed; color: #fff; border: 0; padding: 12px 20px; border-radius: 12px; font-weight: 700; cursor: pointer; }\nbutton:hover { background: #6d28d9; }\np { font-size: 16px; font-weight: 600; color: #c4b5fd; }", "js": "let count = 0;\nconst btn = document.querySelector('#tapBtn');\nconst out = document.querySelector('#counter');\n\nbtn.addEventListener('click', () => {\n  count += 1;\n  out.textContent = 'Кликов: ' + count;\n  console.log('Новый счётчик:', count);\n});"}, "task": {"title": "Сделай переключатель статуса", "description": "Найди кнопку #toggleBtn и элемент #status. Повесь обработчик события 'click' через addEventListener(), который меняет текст #status на «Онлайн» и выводит в консоль сообщение 'Статус обновлён'.", "starterCode": {"html": "<button id=\"toggleBtn\">Включить</button>\n<p id=\"status\">Офлайн</p>", "css": "body { font-family: system-ui, sans-serif; padding: 24px; background: #0f1020; color: #fff; }\nbutton { background: #7c3aed; color: #fff; border: 0; padding: 10px 18px; border-radius: 10px; font-weight: 700; cursor: pointer; }", "js": "const btn = document.querySelector('#toggleBtn');\nconst statusEl = document.querySelector('#status');\n\n// Добавь addEventListener ниже\n"}, "hints": ["Вызови метод btn.addEventListener('click', () => { ... });.", "Внутри функции измени statusEl.textContent = 'Онлайн' и вызови console.log('Статус обновлён').", "btn.addEventListener('click', () => {\n  statusEl.textContent = 'Онлайн';\n  console.log('Статус обновлён');\n});"]}}, "fetch()": {"name": "fetch()", "enName": "Fetch API (HTTP Requests)", "lang": "js", "difficulty": "medium", "notebookDefinition": "Функция fetch() — современный встроенный способ отправлять HTTP-запросы к серверу и получать данные без перезагрузки страницы (AJAX). Она возвращает Promise (обещание), которое разрешается в объект Response. Поскольку ответ приходит потоком, данные преобразуют в нужный формат вторым шагом — чаще всего через await response.json(). Перед разбором данных рекомендуется проверять флаг response.ok, чтобы вовремя отловить ошибки вроде 404 или 500.", "syntax": "async function loadUser() {\n  const res = await fetch('https://api.example.com/user/1');\n  if (!res.ok) throw new Error('Ошибка HTTP: ' + res.status);\n  const data = await res.json();\n  console.log(data);\n}", "parameters": [{"name": "url", "type": "string", "desc": "Адрес ресурса или API-эндпоинта, к которому отправляется запрос."}, {"name": "options.method", "type": "GET | POST | PUT | DELETE", "desc": "HTTP-метод запроса (по умолчанию 'GET')."}, {"name": "options.headers", "type": "Object", "desc": "Заголовки запроса, например { 'Content-Type': 'application/json' }."}, {"name": "options.body", "type": "string", "desc": "Тело запроса для POST/PUT, обычно обёрнутое в JSON.stringify(obj)."}], "keyRule": "fetch() не выбрасывает ошибку при статусах 404 или 500 — он падает в catch только при обрыве сети. Всегда проверяй if (!res.ok) вручную!", "commonMistakes": "Забывают поставить await перед res.json() и получают Promise { <pending> } вместо реального объекта данных.", "demoCode": {"html": "<div class=\"box\">\n  <button id=\"loadBtn\">Смоделировать API-ответ</button>\n  <pre id=\"result\">Нажми кнопку для теста...</pre>\n</div>", "css": "body { font-family: system-ui, sans-serif; padding: 20px; background: #0f1020; color: #f8fafc; }\nbutton { background: #7c3aed; color: #fff; border: 0; padding: 10px 16px; border-radius: 10px; font-weight: 700; cursor: pointer; }\npre { margin-top: 12px; padding: 12px; background: #1a1b33; border-radius: 10px; color: #a7f3d0; font-size: 13px; }", "js": "async function demoFetch() {\n  // Используем data: URL чтобы пример работал даже без интернета\n  const url = 'data:application/json,' + encodeURIComponent(JSON.stringify({ student: 'Ali', score: 98, level: 'Pro' }));\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('HTTP ' + res.status);\n  const data = await res.json();\n  document.querySelector('#result').textContent = JSON.stringify(data, null, 2);\n  console.log('Получено из API:', data.student);\n}\ndocument.querySelector('#loadBtn').addEventListener('click', demoFetch);"}, "task": {"title": "Напиши async-функцию загрузки данных", "description": "Напиши асинхронную функцию getProfile(url), которая делает запрос через await fetch(url), проверяет res.ok, парсит JSON через await res.json() и возвращает результат.", "starterCode": {"html": "<p>Проверь работу функции в консоли</p>", "css": "body { font-family: system-ui, sans-serif; padding: 20px; background: #0f1020; color: #cbd5e1; }", "js": "// Напиши async function getProfile(url)\n"}, "hints": ["Объяви функцию с ключевым словом async: async function getProfile(url) { ... }.", "Вызови const res = await fetch(url); проверь if (!res.ok) throw new Error('Error'); затем return await res.json();.", "async function getProfile(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('HTTP ' + res.status);\n  return await res.json();\n}"]}}};

  const ALL_ITEMS = [];
  const ITEM_MAP = {};
  Object.keys(WEB_DATABASE).forEach((cat) => {
    WEB_DATABASE[cat].forEach(([name, lang, diff, short]) => {
      const obj = { name, lang, diff, short, category: cat };
      ALL_ITEMS.push(obj);
      ITEM_MAP[name.toLowerCase()] = obj;
    });
  });

  const XP_BY_DIFF = { easy: 60, medium: 100, hard: 150 };
  const LANG_TABS = [
    { id: 'html', label: 'index.html', color: '#f97316' },
    { id: 'css', label: 'style.css', color: '#38bdf8' },
    { id: 'js', label: 'script.js', color: '#facc15' }
  ];

  const DEFAULT_SANDBOX = {
    html: "<main class=\"hero\">\n  <span class=\"pill\">VS SCHOOL STUDIO</span>\n  <h1>Мой первый интерактивный сайт</h1>\n  <p>Меняй HTML, CSS и JavaScript — результат обновляется мгновенно.</p>\n  <button id=\"magicBtn\">Запустить эффект</button>\n  <p id=\"out\"></p>\n</main>",
    css: "body {\n  margin: 0;\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  background: radial-gradient(circle at top, #1e1b4b, #090a14);\n  font-family: system-ui, sans-serif;\n  color: #f8fafc;\n}\n.hero {\n  max-width: 460px;\n  padding: 28px;\n  border-radius: 20px;\n  background: rgba(255,255,255,0.05);\n  border: 1px solid rgba(167,139,250,0.3);\n  text-align: center;\n}\n.pill {\n  display: inline-block;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  color: #c4b5fd;\n  margin-bottom: 10px;\n}\nbutton {\n  margin-top: 12px;\n  padding: 11px 20px;\n  border-radius: 12px;\n  border: 0;\n  background: linear-gradient(135deg, #8b5cf6, #6366f1);\n  color: #fff;\n  font-weight: 700;\n  cursor: pointer;\n}",
    js: "let count = 0;\ndocument.querySelector('#magicBtn').addEventListener('click', () => {\n  count++;\n  document.querySelector('#out').textContent = 'Запусков: ' + count;\n  console.log('Клик #' + count);\n});"
  };

  const UI_TEXT = {
    ru: {
      sub: ALL_ITEMS.length + ' команд · HTML · CSS · JS',
      tabRef: 'Справочник',
      tabPractice: 'Тренажёр',
      tabSandbox: 'Песочница',
      searchPh: 'Найти команду (например: flex, fetch, form) или ввести любую свою для ИИ...',
      aiBtn: 'ИИ-разбор',
      all: 'Все',
      backToList: 'Ко всем ' + ALL_ITEMS.length + ' командам',
      openNote: 'Открыть конспект',
      defTitle: 'Подробное определение (в тетрадь)',
      syntaxTitle: 'Синтаксис и шаблон',
      paramsTitle: 'Разбор атрибутов и параметров',
      ruleTitle: 'Записать в тетрадь',
      mistakeTitle: 'Частые ошибки',
      copyDef: 'Копировать конспект',
      toPractice: 'Практика по теме',
      resetLab: 'Сброс',
      toSandbox: 'В Песочницу',
      checkBtn: 'Проверить решение',
      checking: 'Проверяю...',
      hintBtn: 'Подсказка',
      newTask: 'Другая задача',
      clearSheet: 'Чистый лист',
      downloadHtml: 'Скачать .html',
      loading: 'ИИ-преподаватель готовит подробный конспект и живой пример...',
      progressTitle: 'Мой прогресс в VS School'
    },
    en: {
      sub: ALL_ITEMS.length + ' commands · HTML · CSS · JS',
      tabRef: 'Reference',
      tabPractice: 'Practice',
      tabSandbox: 'Sandbox',
      searchPh: 'Search any command (flex, fetch, form) or type a custom topic for AI...',
      aiBtn: 'AI Explain',
      all: 'All',
      backToList: 'All ' + ALL_ITEMS.length + ' commands',
      openNote: 'Open guide',
      defTitle: 'Full Notebook Definition',
      syntaxTitle: 'Syntax & Pattern',
      paramsTitle: 'Attributes & Parameters',
      ruleTitle: 'Key Rule to Remember',
      mistakeTitle: 'Common Mistakes',
      copyDef: 'Copy Notes',
      toPractice: 'Practice This',
      resetLab: 'Reset',
      toSandbox: 'Open in Sandbox',
      checkBtn: 'Check Solution',
      checking: 'Checking...',
      hintBtn: 'Hint',
      newTask: 'New Task',
      clearSheet: 'Blank Slate',
      downloadHtml: 'Download .html',
      loading: 'AI mentor is preparing your detailed guide & live example...',
      progressTitle: 'My VS School Progress'
    },
    uz: {
      sub: ALL_ITEMS.length + ' buyruq · HTML · CSS · JS',
      tabRef: 'Qo‘llanma',
      tabPractice: 'Trenajyor',
      tabSandbox: 'Qumdon',
      searchPh: 'Buyruq qidiring (flex, fetch, form) yoki istalgan mavzuni AI ga bering...',
      aiBtn: 'AI tahlil',
      all: 'Barchasi',
      backToList: 'Barcha ' + ALL_ITEMS.length + ' buyruqqa',
      openNote: 'Konspektni ochish',
      defTitle: 'Daftarga yozish uchun to‘liq ta’rif',
      syntaxTitle: 'Sintaksis va namuna',
      paramsTitle: 'Atribut va parametrlar',
      ruleTitle: 'Daftarga yozib qo‘ying',
      mistakeTitle: 'Ko‘p uchraydigan xatolar',
      copyDef: 'Konspektni nusxalash',
      toPractice: 'Amaliyotga o‘tish',
      resetLab: 'Tiklash',
      toSandbox: 'Qumdonga',
      checkBtn: 'Yechimni tekshirish',
      checking: 'Tekshirilmoqda...',
      hintBtn: 'Yordam',
      newTask: 'Boshqa masala',
      clearSheet: 'Toza varaq',
      downloadHtml: '.html yuklab olish',
      loading: 'AI ustoz batafsil konspekt va jonli misol tayyorlamoqda...',
      progressTitle: 'VS School natijalarim'
    }
  };

  function injectStyles() {
    if (document.getElementById('vs11-studio-css')) return;
    const style = document.createElement('style');
    style.id = 'vs11-studio-css';
    style.textContent = "\n/* ===== VS SCHOOL v11 — CLEAN, SPACIOUS, BUG-FREE DESIGN ===== */\n.vs11-root {\n  --bg: #0c0d18;\n  --surface: #131526;\n  --surface-2: #1a1d34;\n  --surface-3: #232746;\n  --border: rgba(154, 168, 224, 0.14);\n  --border-hi: rgba(167, 139, 250, 0.36);\n  --text: #f0f2ff;\n  --muted: #9aa3c7;\n  --dim: #6f789c;\n  --accent: #8b5cf6;\n  --accent-2: #6366f1;\n  --accent-soft: rgba(139, 92, 246, 0.14);\n  --accent-glow: rgba(139, 92, 246, 0.28);\n  --html: #f97316;\n  --css: #38bdf8;\n  --js: #facc15;\n  --mint: #34d399;\n  --rose: #fb7185;\n  --code-bg: #090a13;\n  font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;\n  color: var(--text);\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 22px;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 18px 48px rgba(4, 6, 18, 0.42);\n  position: relative;\n  box-sizing: border-box;\n}\n.vs11-root *, .vs11-root *::before, .vs11-root *::after { box-sizing: border-box; }\n\nbody.light-theme .vs11-root,\nhtml.light-theme .vs11-root,\n[data-theme=\"light\"] .vs11-root {\n  --bg: #f6f7fc;\n  --surface: #ffffff;\n  --surface-2: #f1f3fa;\n  --surface-3: #e7eaf6;\n  --border: rgba(71, 85, 130, 0.14);\n  --border-hi: rgba(124, 58, 237, 0.34);\n  --text: #16182c;\n  --muted: #525b7a;\n  --dim: #7b84a6;\n  --accent: #7c3aed;\n  --accent-2: #4f46e5;\n  --accent-soft: rgba(124, 58, 237, 0.10);\n  --accent-glow: rgba(124, 58, 237, 0.22);\n  --code-bg: #101222;\n}\n\n/* ===== 1. CLEAN SINGLE-ROW TOPBAR ===== */\n.vs11-topbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 13px 22px;\n  background: var(--surface);\n  border-bottom: 1px solid var(--border);\n}\n.vs11-brand {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  flex-shrink: 0;\n}\n.vs11-logo {\n  width: 38px;\n  height: 38px;\n  border-radius: 12px;\n  background: linear-gradient(135deg, var(--accent), var(--accent-2));\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-family: 'JetBrains Mono', monospace;\n  font-weight: 800;\n  font-size: 13px;\n  box-shadow: 0 6px 18px var(--accent-glow);\n}\n.vs11-brand-name {\n  font-size: 15px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n.vs11-live-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--mint);\n  box-shadow: 0 0 8px var(--mint);\n}\n.vs11-brand-sub {\n  font-size: 11px;\n  color: var(--muted);\n  font-weight: 600;\n  margin-top: 1px;\n}\n\n.vs11-nav {\n  display: inline-flex;\n  align-items: center;\n  background: var(--surface-2);\n  border: 1px solid var(--border);\n  border-radius: 13px;\n  padding: 4px;\n  gap: 4px;\n}\n.vs11-nav-btn {\n  border: 0;\n  background: transparent;\n  color: var(--muted);\n  font-family: inherit;\n  font-size: 12.5px;\n  font-weight: 700;\n  padding: 8px 15px;\n  border-radius: 9px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  transition: all 0.18s ease;\n  white-space: nowrap;\n}\n.vs11-nav-btn:hover { color: var(--text); }\n.vs11-nav-btn.active {\n  background: linear-gradient(135deg, var(--accent), var(--accent-2));\n  color: #fff;\n  box-shadow: 0 4px 14px var(--accent-glow);\n}\n\n.vs11-top-right {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-shrink: 0;\n}\n.vs11-prog-btn {\n  border: 1px solid var(--border);\n  background: var(--surface-2);\n  color: var(--text);\n  border-radius: 11px;\n  padding: 7px 12px;\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  transition: border-color 0.18s;\n  white-space: nowrap;\n}\n.vs11-prog-btn:hover { border-color: var(--accent); }\n.vs11-lang-switch {\n  display: inline-flex;\n  background: var(--surface-2);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  padding: 3px;\n}\n.vs11-lang-opt {\n  border: 0;\n  background: transparent;\n  color: var(--muted);\n  font-family: inherit;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 5px 8px;\n  border-radius: 7px;\n  cursor: pointer;\n}\n.vs11-lang-opt.active { background: var(--accent); color: #fff; }\n\n/* ===== 2. MAIN CONTENT AREA ===== */\n.vs11-content {\n  padding: 22px;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n\n/* Search + AI Magic Banner (Spacious & Clean) */\n.vs11-search-bar {\n  background: linear-gradient(135deg, var(--surface), var(--surface-2));\n  border: 1px solid var(--border);\n  border-radius: 18px;\n  padding: 18px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.vs11-search-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.vs11-search-input-wrap {\n  flex: 1 1 280px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 10px 14px;\n  transition: border-color 0.18s, box-shadow 0.18s;\n}\n.vs11-search-input-wrap:focus-within {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px var(--accent-soft);\n}\n.vs11-search-input {\n  flex: 1;\n  background: transparent;\n  border: 0;\n  outline: none;\n  color: var(--text);\n  font-family: inherit;\n  font-size: 13.5px;\n  font-weight: 500;\n}\n.vs11-search-input::placeholder { color: var(--dim); }\n\n.vs11-filter-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.vs11-pill {\n  border: 1px solid var(--border);\n  background: var(--surface);\n  color: var(--muted);\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 700;\n  padding: 7px 13px;\n  border-radius: 99px;\n  cursor: pointer;\n  transition: all 0.16s;\n}\n.vs11-pill:hover { color: var(--text); border-color: var(--border-hi); }\n.vs11-pill.active {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: #fff;\n  box-shadow: 0 4px 12px var(--accent-glow);\n}\n\n/* Category Section & Cards Grid */\n.vs11-cat-section {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.vs11-cat-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n.vs11-cat-title {\n  font-size: 15px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  gap: 9px;\n}\n.vs11-dot {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.vs11-cards-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(255px, 1fr));\n  gap: 12px;\n}\n.vs11-card {\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: 16px;\n  padding: 15px 16px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 10px;\n  cursor: pointer;\n  text-align: left;\n  transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;\n}\n.vs11-card:hover {\n  transform: translateY(-2px);\n  border-color: var(--border-hi);\n  box-shadow: 0 10px 26px rgba(0,0,0,0.22);\n}\n.vs11-card-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.vs11-card-code {\n  font-family: 'JetBrains Mono', 'Fira Code', monospace;\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text);\n  word-break: break-word;\n}\n.vs11-card-short {\n  font-size: 12.5px;\n  color: var(--muted);\n  line-height: 1.48;\n}\n.vs11-card-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-size: 11.5px;\n  font-weight: 700;\n  color: var(--accent);\n  padding-top: 4px;\n}\n\n/* Badges & Buttons */\n.vs11-badge {\n  display: inline-flex;\n  align-items: center;\n  padding: 3px 9px;\n  border-radius: 99px;\n  font-size: 10.5px;\n  font-weight: 800;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n  flex-shrink: 0;\n}\n.vs11-badge.html { background: rgba(249, 115, 22, 0.16); color: #fb923c; }\n.vs11-badge.css { background: rgba(56, 189, 248, 0.16); color: #38bdf8; }\n.vs11-badge.js { background: rgba(250, 204, 21, 0.16); color: #facc15; }\n\n.vs11-btn {\n  border: 1px solid var(--border);\n  background: var(--surface-2);\n  color: var(--text);\n  font-family: inherit;\n  font-size: 12.5px;\n  font-weight: 700;\n  padding: 9px 14px;\n  border-radius: 11px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  transition: all 0.16s;\n  white-space: nowrap;\n}\n.vs11-btn:hover { border-color: var(--accent); transform: translateY(-1px); }\n.vs11-btn:disabled { opacity: 0.45; cursor: not-allowed; transform: none; }\n.vs11-btn-primary {\n  background: linear-gradient(135deg, var(--accent), var(--accent-2));\n  border-color: transparent;\n  color: #fff;\n  box-shadow: 0 6px 18px var(--accent-glow);\n}\n.vs11-btn-primary:hover { filter: brightness(1.07); border-color: transparent; }\n\n/* ===== 3. LESSON DETAIL VIEW (DOCS + STICKY COMPACT LIVE LAB) ===== */\n.vs11-detail-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.vs11-detail-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);\n  gap: 20px;\n  align-items: start;\n}\n.vs11-docs-col {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  min-width: 0;\n}\n.vs11-doc-hero {\n  background: linear-gradient(135deg, var(--surface), var(--surface-2));\n  border: 1px solid var(--border);\n  border-radius: 18px;\n  padding: 20px 22px;\n  position: relative;\n  overflow: hidden;\n}\n.vs11-doc-hero::before {\n  content: \"\";\n  position: absolute;\n  top: 0; left: 0; right: 0; height: 3px;\n  background: linear-gradient(90deg, var(--accent), var(--css), var(--mint));\n}\n.vs11-doc-title {\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 26px;\n  font-weight: 800;\n  margin: 10px 0 4px;\n  letter-spacing: -0.02em;\n}\n.vs11-doc-en {\n  font-size: 13px;\n  color: var(--muted);\n  font-weight: 600;\n  margin-bottom: 16px;\n}\n.vs11-box {\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: 16px;\n  padding: 18px 20px;\n}\n.vs11-box-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 10px;\n}\n.vs11-box-title {\n  font-size: 11.5px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: var(--accent);\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n}\n.vs11-prose {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.72;\n  color: var(--text);\n  font-weight: 500;\n}\n.vs11-code-block {\n  margin: 0;\n  padding: 14px 16px;\n  background: var(--code-bg);\n  border: 1px solid rgba(154,168,224,0.16);\n  border-radius: 12px;\n  font-family: 'JetBrains Mono', 'Fira Code', monospace;\n  font-size: 12.5px;\n  line-height: 1.65;\n  color: #e2e8f0;\n  overflow-x: auto;\n  white-space: pre;\n}\n.vs11-param-list { display: flex; flex-direction: column; gap: 9px; }\n.vs11-param-item {\n  background: var(--surface-2);\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 11px 14px;\n}\n.vs11-param-name { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 800; color: var(--css); }\n.vs11-param-type { font-size: 11px; font-weight: 700; color: var(--dim); background: var(--surface-3); padding: 2px 8px; border-radius: 6px; margin-left: 8px; }\n.vs11-param-desc { font-size: 13px; color: var(--muted); margin-top: 5px; line-height: 1.5; }\n\n.vs11-callout-rule {\n  background: var(--accent-soft);\n  border: 1px solid var(--border-hi);\n  border-left: 4px solid var(--accent);\n  border-radius: 14px;\n  padding: 15px 18px;\n}\n.vs11-callout-warn {\n  background: rgba(251, 113, 133, 0.08);\n  border: 1px solid rgba(251, 113, 133, 0.28);\n  border-left: 4px solid var(--rose);\n  border-radius: 14px;\n  padding: 15px 18px;\n}\n\n/* Sticky Compact Live Lab (NO BLACK VOID!) */\n.vs11-lab-card {\n  position: sticky;\n  top: 16px;\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: 18px;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n.vs11-lab-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 10px 14px;\n  background: var(--surface-2);\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n}\n.vs11-file-tabs { display: inline-flex; gap: 4px; }\n.vs11-file-tab {\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--muted);\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 11.5px;\n  font-weight: 700;\n  padding: 6px 10px;\n  border-radius: 8px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.vs11-file-tab.active {\n  background: var(--surface);\n  border-color: var(--border-hi);\n  color: var(--text);\n}\n\n/* Fixed-height Editor & Preview (clean proportions!) */\n.vs11-editor-wrap {\n  position: relative;\n  height: 250px;\n  background: var(--code-bg);\n  display: flex;\n  overflow: hidden;\n  border-bottom: 1px solid var(--border);\n}\n.vs11-editor-wrap.tall { height: 480px; border-bottom: 0; border-right: 1px solid var(--border); }\n.vs11-gutter {\n  width: 40px;\n  padding: 14px 6px;\n  margin: 0;\n  text-align: right;\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 12px;\n  line-height: 1.6;\n  color: #4f597b;\n  background: rgba(255,255,255,0.02);\n  border-right: 1px solid rgba(255,255,255,0.05);\n  user-select: none;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.vs11-ed-layer { position: relative; flex: 1; overflow: hidden; }\n.vs11-ed-pre, .vs11-ed-ta {\n  position: absolute;\n  inset: 0;\n  margin: 0;\n  padding: 14px;\n  font-family: 'JetBrains Mono', 'Fira Code', monospace;\n  font-size: 12.5px;\n  line-height: 1.6;\n  tab-size: 2;\n  white-space: pre;\n  overflow: auto;\n  border: 0;\n  outline: none;\n}\n.vs11-ed-pre { color: #e2e8f0; pointer-events: none; z-index: 1; }\n.vs11-ed-ta { background: transparent; color: transparent; caret-color: #a78bfa; resize: none; z-index: 2; }\n.vs11-ed-ta::selection { background: rgba(139, 92, 246, 0.35); }\n\n/* Clean Syntax Token Colors */\n.tok-com { color: #64748b; font-style: italic; }\n.tok-tag { color: #f472b6; }\n.tok-attr { color: #38bdf8; }\n.tok-str { color: #34d399; }\n.tok-kw { color: #c084fc; font-weight: 600; }\n.tok-num { color: #fbbf24; }\n.tok-prop { color: #93c5fd; }\n\n.vs11-preview-wrap {\n  height: 270px;\n  display: flex;\n  flex-direction: column;\n  background: #0d0f1a;\n}\n.vs11-preview-wrap.tall { height: 480px; }\n.vs11-browser-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 8px 12px;\n  background: #15172a;\n  border-bottom: 1px solid rgba(154,168,224,0.12);\n  gap: 10px;\n}\n.vs11-dots { display: flex; gap: 6px; }\n.vs11-dots span { width: 9px; height: 9px; border-radius: 50%; }\n.vs11-dots span:nth-child(1) { background: #fb7185; }\n.vs11-dots span:nth-child(2) { background: #fbbf24; }\n.vs11-dots span:nth-child(3) { background: #34d399; }\n.vs11-url {\n  flex: 1;\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 11px;\n  color: #8b95b8;\n  background: rgba(0,0,0,0.28);\n  padding: 3px 10px;\n  border-radius: 6px;\n  text-align: center;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.vs11-iframe { flex: 1; width: 100%; border: 0; background: #0f1020; }\n.vs11-console {\n  max-height: 92px;\n  overflow-y: auto;\n  background: #070810;\n  border-top: 1px solid rgba(154,168,224,0.16);\n  padding: 7px 12px;\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 11.5px;\n  color: #a7f3d0;\n}\n.vs11-console-line.err { color: #fb7185; }\n\n/* Split Workbench (Practice & Sandbox) */\n.vs11-split {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}\n.vs11-feedback {\n  padding: 12px 15px;\n  border-radius: 12px;\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.5;\n}\n.vs11-feedback.ok { background: rgba(52, 211, 153, 0.14); border: 1px solid rgba(52, 211, 153, 0.4); color: var(--mint); }\n.vs11-feedback.err { background: rgba(251, 113, 133, 0.12); border: 1px solid rgba(251, 113, 133, 0.35); color: var(--rose); }\n.vs11-hint {\n  background: var(--surface-2);\n  border: 1px dashed var(--accent);\n  border-radius: 12px;\n  padding: 12px 14px;\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 12.5px;\n  white-space: pre-wrap;\n  color: var(--text);\n}\n\n/* Progress Drawer */\n.vs11-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(6, 7, 15, 0.6);\n  backdrop-filter: blur(4px);\n  z-index: 9990;\n  display: flex;\n  justify-content: flex-end;\n}\n.vs11-drawer {\n  width: min(380px, 92vw);\n  height: 100%;\n  background: var(--surface);\n  border-left: 1px solid var(--border-hi);\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n  overflow-y: auto;\n}\n.vs11-stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\n.vs11-stat-card { background: var(--surface-2); border: 1px solid var(--border); border-radius: 14px; padding: 14px; }\n.vs11-stat-lbl { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; }\n.vs11-stat-val { font-size: 22px; font-weight: 800; margin-top: 4px; }\n\n.vs11-loader { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 64px 20px; color: var(--muted); }\n.vs11-spinner { width: 34px; height: 34px; border-radius: 50%; border: 3px solid var(--surface-3); border-top-color: var(--accent); animation: vs11Spin 0.8s linear infinite; }\n@keyframes vs11Spin { to { transform: rotate(360deg); } }\n\n.vs11-toast {\n  position: fixed; bottom: 24px; right: 24px;\n  background: var(--surface); border: 1px solid var(--accent); color: var(--text);\n  padding: 11px 16px; border-radius: 13px; box-shadow: 0 14px 34px rgba(0,0,0,0.42);\n  font-size: 13px; font-weight: 700; display: flex; align-items: center; gap: 9px; z-index: 9999;\n}\n\n@media (max-width: 1024px) {\n  .vs11-topbar { flex-wrap: wrap; }\n  .vs11-detail-grid { grid-template-columns: 1fr; }\n  .vs11-lab-card { position: static; }\n  .vs11-split { grid-template-columns: 1fr; }\n  .vs11-editor-wrap.tall { height: 320px; border-right: 0; border-bottom: 1px solid var(--border); }\n  .vs11-preview-wrap.tall { height: 340px; }\n}\n";
    document.head.appendChild(style);
  }

  function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* Safe single-pass tokenizer — NEVER corrupts inserted HTML spans! */
  const TOKEN_RULES = {
    html: [
      ['com', /^<!--[\s\S]*?-->/],
      ['tag', /^<\/?[a-zA-Z][a-zA-Z0-9-]*/],
      ['str', /^"(?:[^"\\]|\\.)*"|^'(?:[^'\\]|\\.)*'/],
      ['attr', /^\b[a-zA-Z_:][-a-zA-Z0-9_:.]*(?=\s*=)/],
      ['tag', /^\/?>/]
    ],
    css: [
      ['com', /^\/\*[\s\S]*?\*\//],
      ['str', /^"(?:[^"\\]|\\.)*"|^'(?:[^'\\]|\\.)*'/],
      ['prop', /^[a-zA-Z-]+(?=\s*:)/],
      ['num', /^#[0-9a-fA-F]{3,8}\b|^-?\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms|fr|deg)?\b/],
      ['kw', /^@[a-zA-Z-]+/]
    ],
    js: [
      ['com', /^\/\/[^\n]*|^\/\*[\s\S]*?\*\//],
      ['str', /^`(?:[^`\\]|\\.)*`|^"(?:[^"\\]|\\.)*"|^'(?:[^'\\]|\\.)*'/],
      ['kw', /^\b(?:const|let|var|function|async|await|return|if|else|for|while|class|new|try|catch|throw|import|export|from|true|false|null|undefined|this)\b/],
      ['num', /^\b\d+(?:\.\d+)?\b/]
    ]
  };

  function tokenizeCode(code, lang) {
    const src = String(code || '');
    const rules = TOKEN_RULES[lang] || TOKEN_RULES.js;
    let i = 0, out = '';
    while (i < src.length) {
      let matched = false;
      const slice = src.slice(i);
      for (let r = 0; r < rules.length; r++) {
        const m = rules[r][1].exec(slice);
        if (m) {
          out += '<span class="tok-' + rules[r][0] + '">' + escapeHtml(m[0]) + '</span>';
          i += m[0].length;
          matched = true;
          break;
        }
      }
      if (!matched) {
        out += escapeHtml(src[i]);
        i += 1;
      }
    }
    return out;
  }

  function buildPreviewDoc(code, channelId) {
    const css = String(code.css || '');
    const html = String(code.html || '');
    const js = String(code.js || '').replace(/<\/script>/gi, '<\\/script>');
    const bridge = `(function(){const s=(k,a)=>{try{parent.postMessage({__vs11Log:true,ch:${JSON.stringify(channelId)},kind:k,text:a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' ')},'*')}catch(e){}};const oL=console.log,oE=console.error;console.log=(...a)=>{s('log',a);oL&&oL.apply(console,a)};console.error=(...a)=>{s('err',a);oE&&oE.apply(console,a)};window.addEventListener('error',e=>s('err',[e.message]));})();`;
    return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style></head><body>${html}<script>${bridge}<\/script><script>try{${js}}catch(e){console.error(e.message)}<\/script></body></html>`;
  }

  const ICONS = {
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    spark: '<path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>'
  };

  const Icon = ({ name, size = 15, style }) => React.createElement('svg', {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
    style: Object.assign({ flexShrink: 0 }, style),
    dangerouslySetInnerHTML: { __html: ICONS[name] || '' }
  });

  const CodeEditor = ({ value, lang, onChange, tall }) => {
    const preRef = useRef(null);
    const gutterRef = useRef(null);
    const lines = useMemo(() => {
      const n = Math.max(1, String(value || '').split('\n').length);
      return Array.from({ length: n }, (_, i) => i + 1).join('\n');
    }, [value]);

    const syncScroll = (e) => {
      if (preRef.current) { preRef.current.scrollTop = e.target.scrollTop; preRef.current.scrollLeft = e.target.scrollLeft; }
      if (gutterRef.current) gutterRef.current.scrollTop = e.target.scrollTop;
    };

    const onKeyDown = (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const s = e.target.selectionStart, end = e.target.selectionEnd;
        onChange(value.slice(0, s) + '  ' + value.slice(end));
        requestAnimationFrame(() => { e.target.selectionStart = e.target.selectionEnd = s + 2; });
      }
    };

    return React.createElement('div', { className: 'vs11-editor-wrap' + (tall ? ' tall' : '') },
      React.createElement('pre', { ref: gutterRef, className: 'vs11-gutter' }, lines),
      React.createElement('div', { className: 'vs11-ed-layer' },
        React.createElement('pre', {
          ref: preRef,
          className: 'vs11-ed-pre',
          dangerouslySetInnerHTML: { __html: tokenizeCode(value || '', lang) + '\n' }
        }),
        React.createElement('textarea', {
          className: 'vs11-ed-ta',
          value: value || '',
          spellCheck: false,
          onChange: (e) => onChange(e.target.value),
          onScroll: syncScroll,
          onKeyDown
        })
      )
    );
  };

  async function callAIJson(promptText) {
    const res = await fetch(AI_WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: promptText }] }],
        generationConfig: { temperature: 0.4, responseMimeType: 'application/json' }
      })
    });
    if (!res.ok) throw new Error('AI HTTP ' + res.status);
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleaned = raw.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
    return JSON.parse(cleaned);
  }

  const CodePlayground = ({ user }) => {
    useEffect(() => { injectStyles(); }, []);
    const uid = user?.uid || (window.auth && window.auth.currentUser && window.auth.currentUser.uid) || null;
    const [uiLang, setUiLang] = useState('ru');
    const t = UI_TEXT[uiLang] || UI_TEXT.ru;

    // Mode: 'ref' | 'practice' | 'sandbox'
    const [mode, setMode] = useState('ref');
    // Inside 'ref': null = catalog grid of 215 commands; string = open lesson detail
    const [openCmd, setOpenCmd] = useState(null);
    const [activeCmd, setActiveCmd] = useState('<h1>–<h6>');

    const [langFilter, setLangFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [drawerOpen, setDrawerOpen] = useState(false);

    const [lessonCache, setLessonCache] = useState(() => ({ ...SEED_LESSONS }));
    const [loading, setLoading] = useState(false);

    const [labCode, setLabCode] = useState(() => ({ ...SEED_LESSONS['<h1>–<h6>'].demoCode }));
    const [labTab, setLabTab] = useState('html');
    const [labLogs, setLabLogs] = useState([]);

    const [practiceCode, setPracticeCode] = useState(() => ({ ...SEED_LESSONS['<h1>–<h6>'].task.starterCode }));
    const [practiceTab, setPracticeTab] = useState('html');
    const [practiceLogs, setPracticeLogs] = useState([]);
    const [hintLevel, setHintLevel] = useState(0);
    const [checking, setChecking] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const [sandboxCode, setSandboxCode] = useState(() => ({ ...DEFAULT_SANDBOX }));
    const [sandboxTab, setSandboxTab] = useState('html');
    const [sandboxLogs, setSandboxLogs] = useState([]);

    const [progress, setProgress] = useState({ xp: 0, streak: 0, mastery: {}, completedLessons: [] });
    const [toast, setToast] = useState(null);

    const showToast = useCallback((msg) => {
      setToast(msg);
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => setToast(null), 2500);
    }, []);

    useEffect(() => {
      const onMsg = (e) => {
        if (!e.data || !e.data.__vs11Log) return;
        const entry = { kind: e.data.kind, text: e.data.text, id: Date.now() + Math.random() };
        if (e.data.ch === 'lab') setLabLogs((p) => [...p.slice(-15), entry]);
        else if (e.data.ch === 'practice') setPracticeLogs((p) => [...p.slice(-15), entry]);
        else if (e.data.ch === 'sandbox') setSandboxLogs((p) => [...p.slice(-15), entry]);
      };
      window.addEventListener('message', onMsg);
      return () => window.removeEventListener('message', onMsg);
    }, []);

    useEffect(() => {
      if (!uid || !window.db) { setProgress({ xp: 0, streak: 0, mastery: {}, completedLessons: [] }); return; }
      const unsub = window.db.collection('users').doc(uid).onSnapshot((doc) => {
        const d = doc.exists ? (doc.data().codeProgress || {}) : {};
        setProgress({
          xp: Number(d.xp || 0),
          streak: Number(d.streak || 0),
          mastery: d.mastery && typeof d.mastery === 'object' ? d.mastery : {},
          completedLessons: Array.isArray(d.completedLessons) ? d.completedLessons : []
        });
      }, () => {});
      return () => unsub && unsub();
    }, [uid]);

    const saveProgress = useCallback(async (nextProg) => {
      setProgress(nextProg);
      if (!uid || !window.db) return;
      try { await window.db.collection('users').doc(uid).set({ codeProgress: nextProg }, { merge: true }); } catch (e) {}
    }, [uid]);

    const currentLesson = lessonCache[activeCmd] || null;

    const loadCommand = useCallback(async (cmdName, openDetail = true, forceNew = false) => {
      const clean = String(cmdName || '').trim();
      if (!clean) return;
      setActiveCmd(clean);
      if (openDetail) setOpenCmd(clean);
      setFeedback(null);
      setHintLevel(0);

      const cacheKey = clean + (uiLang === 'ru' ? '' : ':' + uiLang);
      if (!forceNew && lessonCache[cacheKey]) {
        const l = lessonCache[cacheKey];
        setLessonCache((p) => ({ ...p, [clean]: l }));
        setLabCode({ ...l.demoCode });
        setLabTab(l.lang || 'html');
        setLabLogs([]);
        if (l.task && l.task.starterCode) {
          setPracticeCode({ ...l.task.starterCode });
          setPracticeTab(l.lang || 'html');
          setPracticeLogs([]);
        }
        return;
      }

      setLoading(true);
      try {
        const langLabel = uiLang === 'en' ? 'English' : (uiLang === 'uz' ? 'Uzbek (Latin)' : 'Russian');
        const prompt = `You are a senior web development mentor in VS School. Create a comprehensive, notebook-ready lesson in ${langLabel} for: "${clean}".
Return strictly valid JSON:
{
  "name": "${clean}",
  "enName": "Official English name",
  "lang": "html" | "css" | "js",
  "difficulty": "easy" | "medium" | "hard",
  "notebookDefinition": "Detailed 4-6 sentence explanation suitable for a student to write into a notebook.",
  "syntax": "Clean syntax example (2-6 lines)",
  "parameters": [{"name": "param/attr", "type": "type", "desc": "clear explanation"}],
  "keyRule": "One memorable rule for the notebook.",
  "commonMistakes": "Typical beginner mistake to avoid.",
  "demoCode": {"html": "...", "css": "...", "js": "..."},
  "task": {
    "title": "Short practical task title",
    "description": "Clear 2-3 sentence task requirements",
    "starterCode": {"html": "...", "css": "...", "js": "..."},
    "hints": ["Subtle hint", "Structure hint", "Full working solution snippet"]
  }
}
Make demoCode look great on dark background (#0f1020) without external URLs.`;
        const generated = await callAIJson(prompt);
        setLessonCache((p) => ({ ...p, [clean]: generated, [cacheKey]: generated }));
        if (generated.demoCode) {
          setLabCode({ html: generated.demoCode.html || '', css: generated.demoCode.css || '', js: generated.demoCode.js || '' });
          setLabTab(generated.lang || 'html');
          setLabLogs([]);
        }
        if (generated.task && generated.task.starterCode) {
          setPracticeCode({ html: generated.task.starterCode.html || '', css: generated.task.starterCode.css || '', js: generated.task.starterCode.js || '' });
          setPracticeTab(generated.lang || 'html');
          setPracticeLogs([]);
        }
      } catch (e) {
        showToast('Ошибка загрузки ИИ-разбора, попробуй ещё раз');
      } finally {
        setLoading(false);
      }
    }, [lessonCache, uiLang, showToast]);

    const handleCheck = async () => {
      if (!currentLesson || !currentLesson.task || checking) return;
      setChecking(true);
      setFeedback(null);
      try {
        const langLabel = uiLang === 'en' ? 'English' : (uiLang === 'uz' ? 'Uzbek' : 'Russian');
        const prompt = `Evaluate student code for "${currentLesson.name}". Task: ${currentLesson.task.title} — ${currentLesson.task.description}
HTML:\n${practiceCode.html}\nCSS:\n${practiceCode.css}\nJS:\n${practiceCode.js}
Reply strictly in JSON in ${langLabel}: {"passed": true|false, "feedback": "1-2 concise sentences."}`;
        const res = await callAIJson(prompt);
        if (res.passed) {
          const prev = Number(progress.mastery[currentLesson.name] || 0);
          const next = Math.min(REQUIRED_MASTERY, prev + 1);
          const xpGain = XP_BY_DIFF[currentLesson.difficulty] || 60;
          const nextMastery = { ...progress.mastery, [currentLesson.name]: next };
          const completed = new Set(progress.completedLessons || []);
          if (next >= REQUIRED_MASTERY) completed.add(currentLesson.name);
          await saveProgress({ xp: progress.xp + xpGain, streak: progress.streak + 1, mastery: nextMastery, completedLessons: Array.from(completed) });
          setFeedback({ ok: true, text: `${res.feedback} (+${xpGain} XP)` });
          showToast(`Верно! +${xpGain} XP`);
        } else {
          setFeedback({ ok: false, text: res.feedback || 'Проверь условия задачи и попробуй снова.' });
        }
      } catch (e) {
        setFeedback({ ok: false, text: 'Ошибка проверки. Попробуй ещё раз.' });
      } finally {
        setChecking(false);
      }
    };

    const filteredCats = useMemo(() => {
      const q = searchQuery.trim().toLowerCase();
      return Object.keys(WEB_DATABASE).map((cat) => {
        const meta = CATEGORY_META[cat] || { lang: 'html', color: '#8b5cf6' };
        if (langFilter !== 'all' && meta.lang !== langFilter) return null;
        const items = WEB_DATABASE[cat].filter(([name, lang, diff, short]) => {
          if (!q) return true;
          return name.toLowerCase().includes(q) || short.toLowerCase().includes(q) || cat.toLowerCase().includes(q);
        });
        if (!items.length) return null;
        return { cat, meta, items };
      }).filter(Boolean);
    }, [langFilter, searchQuery]);

    const currentIdx = ALL_ITEMS.findIndex((x) => x.name === activeCmd);
    const prevItem = currentIdx > 0 ? ALL_ITEMS[currentIdx - 1] : null;
    const nextItem = currentIdx >= 0 && currentIdx < ALL_ITEMS.length - 1 ? ALL_ITEMS[currentIdx + 1] : null;
    const masteredCount = useMemo(() => Object.values(progress.mastery || {}).filter((v) => v >= REQUIRED_MASTERY).length, [progress.mastery]);
    const level = Math.floor((progress.xp || 0) / 300) + 1;

    const copyText = (txt, msg) => navigator.clipboard && navigator.clipboard.writeText(txt).then(() => showToast(msg || 'Скопировано'));
    const downloadHtml = () => {
      const blob = new Blob([buildPreviewDoc(sandboxCode, 'export')], { type: 'text/html;charset=utf-8' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'my-vs-school-site.html'; a.click();
      showToast('Файл скачан');
    };

    const labSrc = useMemo(() => buildPreviewDoc(labCode, 'lab'), [labCode]);
    const practiceSrc = useMemo(() => buildPreviewDoc(practiceCode, 'practice'), [practiceCode]);
    const sandboxSrc = useMemo(() => buildPreviewDoc(sandboxCode, 'sandbox'), [sandboxCode]);

    return React.createElement('div', { className: 'vs11-root' },
      /* 1. CLEAN SINGLE-ROW TOPBAR */
      React.createElement('header', { className: 'vs11-topbar' },
        React.createElement('div', { className: 'vs11-brand' },
          React.createElement('div', { className: 'vs11-logo' }, '</>'),
          React.createElement('div', null,
            React.createElement('div', { className: 'vs11-brand-name' }, 'VS School', React.createElement('span', { className: 'vs11-live-dot' })),
            React.createElement('div', { className: 'vs11-brand-sub' }, t.sub)
          )
        ),
        React.createElement('nav', { className: 'vs11-nav' },
          React.createElement('button', {
            className: 'vs11-nav-btn' + (mode === 'ref' ? ' active' : ''),
            onClick: () => setMode('ref')
          }, React.createElement(Icon, { name: 'book', size: 14 }), t.tabRef),
          React.createElement('button', {
            className: 'vs11-nav-btn' + (mode === 'practice' ? ' active' : ''),
            onClick: () => setMode('practice')
          }, React.createElement(Icon, { name: 'target', size: 14 }), t.tabPractice),
          React.createElement('button', {
            className: 'vs11-nav-btn' + (mode === 'sandbox' ? ' active' : ''),
            onClick: () => setMode('sandbox')
          }, React.createElement(Icon, { name: 'code', size: 14 }), t.tabSandbox)
        ),
        React.createElement('div', { className: 'vs11-top-right' },
          React.createElement('button', { className: 'vs11-prog-btn', onClick: () => setDrawerOpen(true) },
            React.createElement(Icon, { name: 'trophy', size: 14, style: { color: 'var(--accent)' } }),
            `${masteredCount}/${ALL_ITEMS.length}`,
            React.createElement('span', { style: { color: 'var(--accent)', fontWeight: 800 } }, `${progress.xp} XP`)
          ),
          React.createElement('div', { className: 'vs11-lang-switch' },
            ['ru', 'en', 'uz'].map((l) =>
              React.createElement('button', {
                key: l,
                className: 'vs11-lang-opt' + (uiLang === l ? ' active' : ''),
                onClick: () => setUiLang(l)
              }, l.toUpperCase())
            )
          )
        )
      ),

      /* 2. REFERENCE MODE: CATALOG GRID OR DETAIL VIEW */
      mode === 'ref' && React.createElement('div', { className: 'vs11-content' },
        !openCmd ? React.createElement(React.Fragment, null,
          /* Search + Filters */
          React.createElement('div', { className: 'vs11-search-bar' },
            React.createElement('div', { className: 'vs11-search-row' },
              React.createElement('div', { className: 'vs11-search-input-wrap' },
                React.createElement(Icon, { name: 'search', size: 16, style: { color: 'var(--dim)' } }),
                React.createElement('input', {
                  className: 'vs11-search-input',
                  value: searchQuery,
                  placeholder: t.searchPh,
                  onChange: (e) => setSearchQuery(e.target.value),
                  onKeyDown: (e) => { if (e.key === 'Enter' && searchQuery.trim()) loadCommand(searchQuery.trim(), true); }
                })
              ),
              React.createElement('button', {
                className: 'vs11-btn vs11-btn-primary',
                onClick: () => loadCommand(searchQuery.trim() || '<h1>–<h6>', true)
              }, React.createElement(Icon, { name: 'spark', size: 14 }), t.aiBtn)
            ),
            React.createElement('div', { className: 'vs11-filter-row' },
              [
                { id: 'all', label: `${t.all} (${ALL_ITEMS.length})` },
                { id: 'html', label: 'HTML5' },
                { id: 'css', label: 'CSS3' },
                { id: 'js', label: 'JavaScript & DOM' }
              ].map((f) =>
                React.createElement('button', {
                  key: f.id,
                  className: 'vs11-pill' + (langFilter === f.id ? ' active' : ''),
                  onClick: () => setLangFilter(f.id)
                }, f.label)
              )
            )
          ),

          /* Category Sections */
          filteredCats.map(({ cat, meta, items }) =>
            React.createElement('section', { key: cat, className: 'vs11-cat-section' },
              React.createElement('div', { className: 'vs11-cat-header' },
                React.createElement('div', { className: 'vs11-cat-title' },
                  React.createElement('span', { className: 'vs11-dot', style: { background: meta.color } }),
                  cat
                ),
                React.createElement('span', { style: { fontSize: 12, color: 'var(--muted)', fontWeight: 700 } }, items.length)
              ),
              React.createElement('div', { className: 'vs11-cards-grid' },
                items.map(([name, lang, diff, short]) => {
                  const done = Number(progress.mastery[name] || 0) >= REQUIRED_MASTERY;
                  return React.createElement('button', {
                    key: name,
                    className: 'vs11-card',
                    onClick: () => loadCommand(name, true)
                  },
                    React.createElement('div', null,
                      React.createElement('div', { className: 'vs11-card-top' },
                        React.createElement('span', { className: 'vs11-card-code' }, name),
                        React.createElement('span', { className: 'vs11-badge ' + lang }, lang)
                      ),
                      React.createElement('div', { className: 'vs11-card-short', style: { marginTop: 8 } }, short)
                    ),
                    React.createElement('div', { className: 'vs11-card-foot' },
                      React.createElement('span', { style: { color: done ? 'var(--mint)' : 'var(--accent)' } }, done ? 'Изучено ✓' : t.openNote),
                      React.createElement(Icon, { name: 'arrowRight', size: 14 })
                    )
                  );
                })
              )
            )
          )
        ) : React.createElement(React.Fragment, null,
          /* Detail Top Navigation */
          React.createElement('div', { className: 'vs11-detail-bar' },
            React.createElement('button', { className: 'vs11-btn', onClick: () => setOpenCmd(null) },
              React.createElement(Icon, { name: 'arrowLeft', size: 14 }), t.backToList
            ),
            React.createElement('div', { style: { display: 'flex', gap: 8 } },
              React.createElement('button', { className: 'vs11-btn', disabled: !prevItem, onClick: () => prevItem && loadCommand(prevItem.name, true) },
                React.createElement(Icon, { name: 'arrowLeft', size: 14 }), prevItem ? prevItem.name : ''
              ),
              React.createElement('button', { className: 'vs11-btn vs11-btn-primary', disabled: !nextItem, onClick: () => nextItem && loadCommand(nextItem.name, true) },
                nextItem ? nextItem.name : '', React.createElement(Icon, { name: 'arrowRight', size: 14 })
              )
            )
          ),

          loading ? React.createElement('div', { className: 'vs11-loader' },
            React.createElement('div', { className: 'vs11-spinner' }),
            React.createElement('div', { style: { fontWeight: 700 } }, t.loading)
          ) : currentLesson && React.createElement('div', { className: 'vs11-detail-grid' },
            /* Left: Notebook Reference */
            React.createElement('div', { className: 'vs11-docs-col' },
              React.createElement('div', { className: 'vs11-doc-hero' },
                React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                  React.createElement('span', { className: 'vs11-badge ' + (currentLesson.lang || 'html') }, (currentLesson.lang || 'html').toUpperCase()),
                  React.createElement('span', { style: { fontSize: 12, color: 'var(--muted)', fontWeight: 700 } },
                    `Освоено: ${Number(progress.mastery[currentLesson.name] || 0)} / ${REQUIRED_MASTERY}`
                  )
                ),
                React.createElement('h2', { className: 'vs11-doc-title' }, currentLesson.name),
                React.createElement('div', { className: 'vs11-doc-en' }, currentLesson.enName || ''),
                React.createElement('div', { style: { display: 'flex', gap: 10, flexWrap: 'wrap' } },
                  React.createElement('button', { className: 'vs11-btn vs11-btn-primary', onClick: () => setMode('practice') },
                    React.createElement(Icon, { name: 'target', size: 14 }), t.toPractice
                  ),
                  React.createElement('button', {
                    className: 'vs11-btn',
                    onClick: () => copyText(`${currentLesson.name}\n${currentLesson.notebookDefinition}\n\nСинтаксис:\n${currentLesson.syntax}\n\nПравило: ${currentLesson.keyRule}`, 'Конспект скопирован')
                  }, React.createElement(Icon, { name: 'copy', size: 14 }), t.copyDef)
                )
              ),

              React.createElement('div', { className: 'vs11-box' },
                React.createElement('div', { className: 'vs11-box-head' },
                  React.createElement('div', { className: 'vs11-box-title' }, React.createElement(Icon, { name: 'book', size: 14 }), t.defTitle)
                ),
                React.createElement('p', { className: 'vs11-prose' }, currentLesson.notebookDefinition)
              ),

              React.createElement('div', { className: 'vs11-box' },
                React.createElement('div', { className: 'vs11-box-head' },
                  React.createElement('div', { className: 'vs11-box-title' }, React.createElement(Icon, { name: 'code', size: 14 }), t.syntaxTitle),
                  React.createElement('button', { className: 'vs11-btn', style: { padding: '5px 10px', fontSize: 11 }, onClick: () => copyText(currentLesson.syntax, 'Синтаксис скопирован') },
                    React.createElement(Icon, { name: 'copy', size: 12 }), 'Copy'
                  )
                ),
                React.createElement('pre', {
                  className: 'vs11-code-block',
                  dangerouslySetInnerHTML: { __html: tokenizeCode(currentLesson.syntax || '', currentLesson.lang || 'html') }
                })
              ),

              Array.isArray(currentLesson.parameters) && currentLesson.parameters.length > 0 && React.createElement('div', { className: 'vs11-box' },
                React.createElement('div', { className: 'vs11-box-head' },
                  React.createElement('div', { className: 'vs11-box-title' }, t.paramsTitle)
                ),
                React.createElement('div', { className: 'vs11-param-list' },
                  currentLesson.parameters.map((p, idx) =>
                    React.createElement('div', { key: idx, className: 'vs11-param-item' },
                      React.createElement('div', null,
                        React.createElement('span', { className: 'vs11-param-name' }, p.name),
                        p.type && React.createElement('span', { className: 'vs11-param-type' }, p.type)
                      ),
                      React.createElement('div', { className: 'vs11-param-desc' }, p.desc)
                    )
                  )
                )
              ),

              currentLesson.keyRule && React.createElement('div', { className: 'vs11-callout-rule' },
                React.createElement('div', { className: 'vs11-box-title', style: { marginBottom: 6 } }, React.createElement(Icon, { name: 'bulb', size: 14 }), t.ruleTitle),
                React.createElement('p', { className: 'vs11-prose', style: { fontSize: 13.5 } }, currentLesson.keyRule)
              ),

              currentLesson.commonMistakes && React.createElement('div', { className: 'vs11-callout-warn' },
                React.createElement('div', { className: 'vs11-box-title', style: { marginBottom: 6, color: 'var(--rose)' } }, t.mistakeTitle),
                React.createElement('p', { className: 'vs11-prose', style: { fontSize: 13.5 } }, currentLesson.commonMistakes)
              )
            ),

            /* Right: Sticky Compact Live Lab */
            React.createElement('aside', { className: 'vs11-lab-card' },
              React.createElement('div', { className: 'vs11-lab-bar' },
                React.createElement('div', { className: 'vs11-file-tabs' },
                  LANG_TABS.map((tb) =>
                    React.createElement('button', {
                      key: tb.id,
                      className: 'vs11-file-tab' + (labTab === tb.id ? ' active' : ''),
                      onClick: () => setLabTab(tb.id)
                    }, React.createElement('span', { className: 'vs11-dot', style: { background: tb.color, width: 7, height: 7 } }), tb.label)
                  )
                ),
                React.createElement('div', { style: { display: 'flex', gap: 6 } },
                  React.createElement('button', {
                    className: 'vs11-btn', style: { padding: '5px 9px', fontSize: 11.5 },
                    onClick: () => { if (currentLesson.demoCode) { setLabCode({ ...currentLesson.demoCode }); setLabLogs([]); } }
                  }, React.createElement(Icon, { name: 'refresh', size: 12 }), t.resetLab),
                  React.createElement('button', {
                    className: 'vs11-btn', style: { padding: '5px 9px', fontSize: 11.5 },
                    onClick: () => { setSandboxCode({ ...labCode }); setMode('sandbox'); showToast('Код открыт в Песочнице'); }
                  }, t.toSandbox)
                )
              ),
              React.createElement(CodeEditor, {
                value: labCode[labTab] || '',
                lang: labTab,
                onChange: (val) => setLabCode((p) => ({ ...p, [labTab]: val }))
              }),
              React.createElement('div', { className: 'vs11-preview-wrap' },
                React.createElement('div', { className: 'vs11-browser-bar' },
                  React.createElement('div', { className: 'vs11-dots' }, React.createElement('span'), React.createElement('span'), React.createElement('span')),
                  React.createElement('div', { className: 'vs11-url' }, `live://vs-school/${currentLesson.name}`),
                  React.createElement('span', { style: { fontSize: 10.5, color: 'var(--mint)', fontWeight: 800 } }, 'LIVE')
                ),
                React.createElement('iframe', { className: 'vs11-iframe', srcDoc: labSrc, sandbox: 'allow-scripts allow-modals', referrerPolicy: 'no-referrer', title: 'Live Preview' }),
                labLogs.length > 0 && React.createElement('div', { className: 'vs11-console' },
                  labLogs.map((l) => React.createElement('div', { key: l.id, className: 'vs11-console-line ' + l.kind }, '> ' + l.text))
                )
              )
            )
          )
        )
      ),

      /* 3. PRACTICE MODE */
      mode === 'practice' && React.createElement('div', { className: 'vs11-content' },
        React.createElement('div', { className: 'vs11-box', style: { display: 'flex', flexDirection: 'column', gap: 12 } },
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 } },
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 10 } },
              React.createElement('span', { className: 'vs11-badge ' + (currentLesson?.lang || 'html') }, currentLesson?.name || activeCmd),
              React.createElement('h3', { style: { margin: 0, fontSize: 16, fontWeight: 800 } }, currentLesson?.task?.title || 'Практическая задача')
            ),
            React.createElement('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
              React.createElement('button', { className: 'vs11-btn', onClick: () => { setOpenCmd(activeCmd); setMode('ref'); } },
                React.createElement(Icon, { name: 'book', size: 13 }), t.tabRef
              ),
              React.createElement('button', { className: 'vs11-btn', onClick: () => setHintLevel((h) => Math.min(3, h + 1)) },
                React.createElement(Icon, { name: 'bulb', size: 13 }), `${t.hintBtn} (${hintLevel}/3)`
              ),
              React.createElement('button', { className: 'vs11-btn', onClick: () => loadCommand(activeCmd, false, true) },
                React.createElement(Icon, { name: 'refresh', size: 13 }), t.newTask
              ),
              React.createElement('button', { className: 'vs11-btn vs11-btn-primary', disabled: checking, onClick: handleCheck },
                React.createElement(Icon, { name: 'check', size: 14 }), checking ? t.checking : t.checkBtn
              )
            )
          ),
          React.createElement('p', { className: 'vs11-prose', style: { fontSize: 13.5 } }, currentLesson?.task?.description || ''),
          hintLevel > 0 && currentLesson?.task?.hints && React.createElement('div', { className: 'vs11-hint' },
            currentLesson.task.hints[Math.min(hintLevel - 1, currentLesson.task.hints.length - 1)]
          ),
          feedback && React.createElement('div', { className: 'vs11-feedback ' + (feedback.ok ? 'ok' : 'err') }, feedback.text)
        ),
        React.createElement('div', { className: 'vs11-lab-card', style: { position: 'static' } },
          React.createElement('div', { className: 'vs11-lab-bar' },
            React.createElement('div', { className: 'vs11-file-tabs' },
              LANG_TABS.map((tb) =>
                React.createElement('button', {
                  key: tb.id,
                  className: 'vs11-file-tab' + (practiceTab === tb.id ? ' active' : ''),
                  onClick: () => setPracticeTab(tb.id)
                }, React.createElement('span', { className: 'vs11-dot', style: { background: tb.color, width: 7, height: 7 } }), tb.label)
              )
            ),
            nextItem && React.createElement('button', { className: 'vs11-btn', style: { padding: '5px 10px', fontSize: 11.5 }, onClick: () => loadCommand(nextItem.name, false) },
              `Следующая: ${nextItem.name}`, React.createElement(Icon, { name: 'arrowRight', size: 12 })
            )
          ),
          React.createElement('div', { className: 'vs11-split' },
            React.createElement(CodeEditor, { tall: true, value: practiceCode[practiceTab] || '', lang: practiceTab, onChange: (v) => setPracticeCode((p) => ({ ...p, [practiceTab]: v })) }),
            React.createElement('div', { className: 'vs11-preview-wrap tall' },
              React.createElement('div', { className: 'vs11-browser-bar' },
                React.createElement('div', { className: 'vs11-dots' }, React.createElement('span'), React.createElement('span'), React.createElement('span')),
                React.createElement('div', { className: 'vs11-url' }, 'practice://sandbox')
              ),
              React.createElement('iframe', { className: 'vs11-iframe', srcDoc: practiceSrc, sandbox: 'allow-scripts allow-modals', referrerPolicy: 'no-referrer', title: 'Practice Preview' }),
              practiceLogs.length > 0 && React.createElement('div', { className: 'vs11-console' },
                practiceLogs.map((l) => React.createElement('div', { key: l.id, className: 'vs11-console-line ' + l.kind }, '> ' + l.text))
              )
            )
          )
        )
      ),

      /* 4. SANDBOX MODE */
      mode === 'sandbox' && React.createElement('div', { className: 'vs11-content' },
        React.createElement('div', { className: 'vs11-lab-card', style: { position: 'static' } },
          React.createElement('div', { className: 'vs11-lab-bar' },
            React.createElement('div', { className: 'vs11-file-tabs' },
              LANG_TABS.map((tb) =>
                React.createElement('button', {
                  key: tb.id,
                  className: 'vs11-file-tab' + (sandboxTab === tb.id ? ' active' : ''),
                  onClick: () => setSandboxTab(tb.id)
                }, React.createElement('span', { className: 'vs11-dot', style: { background: tb.color, width: 7, height: 7 } }), tb.label)
              )
            ),
            React.createElement('div', { style: { display: 'flex', gap: 8 } },
              React.createElement('button', {
                className: 'vs11-btn',
                onClick: () => { setSandboxCode({ html: '<h1>Привет, мир!</h1>', css: 'body { font-family: system-ui; padding: 24px; background: #0f1020; color: #fff; }', js: '' }); setSandboxLogs([]); }
              }, t.clearSheet),
              React.createElement('button', { className: 'vs11-btn vs11-btn-primary', onClick: downloadHtml },
                React.createElement(Icon, { name: 'download', size: 13 }), t.downloadHtml
              )
            )
          ),
          React.createElement('div', { className: 'vs11-split' },
            React.createElement(CodeEditor, { tall: true, value: sandboxCode[sandboxTab] || '', lang: sandboxTab, onChange: (v) => setSandboxCode((p) => ({ ...p, [sandboxTab]: v })) }),
            React.createElement('div', { className: 'vs11-preview-wrap tall' },
              React.createElement('div', { className: 'vs11-browser-bar' },
                React.createElement('div', { className: 'vs11-dots' }, React.createElement('span'), React.createElement('span'), React.createElement('span')),
                React.createElement('div', { className: 'vs11-url' }, 'my-site://index.html')
              ),
              React.createElement('iframe', { className: 'vs11-iframe', srcDoc: sandboxSrc, sandbox: 'allow-scripts allow-modals', referrerPolicy: 'no-referrer', title: 'Sandbox Preview' }),
              sandboxLogs.length > 0 && React.createElement('div', { className: 'vs11-console' },
                sandboxLogs.map((l) => React.createElement('div', { key: l.id, className: 'vs11-console-line ' + l.kind }, '> ' + l.text))
              )
            )
          )
        )
      ),

      /* PROGRESS DRAWER */
      drawerOpen && React.createElement('div', { className: 'vs11-backdrop', onClick: () => setDrawerOpen(false) },
        React.createElement('div', { className: 'vs11-drawer', onClick: (e) => e.stopPropagation() },
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
            React.createElement('h3', { style: { margin: 0, fontSize: 17, fontWeight: 800 } }, t.progressTitle),
            React.createElement('button', { className: 'vs11-btn', style: { padding: 7 }, onClick: () => setDrawerOpen(false) }, React.createElement(Icon, { name: 'x', size: 15 }))
          ),
          React.createElement('div', { className: 'vs11-stat-grid' },
            React.createElement('div', { className: 'vs11-stat-card' },
              React.createElement('div', { className: 'vs11-stat-lbl' }, 'Уровень'),
              React.createElement('div', { className: 'vs11-stat-val', style: { color: 'var(--accent)' } }, level)
            ),
            React.createElement('div', { className: 'vs11-stat-card' },
              React.createElement('div', { className: 'vs11-stat-lbl' }, 'XP'),
              React.createElement('div', { className: 'vs11-stat-val' }, progress.xp)
            ),
            React.createElement('div', { className: 'vs11-stat-card' },
              React.createElement('div', { className: 'vs11-stat-lbl' }, 'Изучено'),
              React.createElement('div', { className: 'vs11-stat-val', style: { color: 'var(--mint)' } }, `${masteredCount}/${ALL_ITEMS.length}`)
            ),
            React.createElement('div', { className: 'vs11-stat-card' },
              React.createElement('div', { className: 'vs11-stat-lbl' }, 'Серия'),
              React.createElement('div', { className: 'vs11-stat-val' }, progress.streak)
            )
          )
        )
      ),

      toast && React.createElement('div', { className: 'vs11-toast', role: 'status' },
        React.createElement(Icon, { name: 'check', size: 15, style: { color: 'var(--mint)' } }),
        toast
      )
    );
  };

  Object.assign(window, { CodePlayground });
})();
