/* VS School Studio v10 — Unique 3-Pane Web Development Encyclopedia, Live Lab & AI Trainer */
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
      sub: 'Энциклопедия и IDE · ' + ALL_ITEMS.length + ' команд',
      tabDocs: 'Энциклопедия',
      tabPractice: 'Тренажёр',
      tabSandbox: 'Мой сайт',
      searchPh: 'Поиск среди ' + ALL_ITEMS.length + ' команд или любая своя...',
      aiMagic: 'ИИ-разбор',
      all: 'Все',
      defTitle: 'Подробное определение (в тетрадь)',
      syntaxTitle: 'Синтаксис и шаблон',
      paramsTitle: 'Разбор атрибутов и параметров',
      ruleTitle: 'Записать в тетрадь',
      mistakeTitle: 'Частые ошибки',
      copyDef: 'Копировать конспект',
      toPractice: 'Практика по теме',
      loadToLab: 'В стенд',
      resetLab: 'Сброс',
      openSandbox: 'В «Мой сайт»',
      prev: 'Назад',
      next: 'Следующая',
      checkBtn: 'Проверить решение',
      checking: 'ИИ проверяет...',
      hintBtn: 'Подсказка',
      newTask: 'Другая задача',
      mastered: 'Изучено',
      progressTitle: 'Мой прогресс в VS School',
      level: 'Уровень',
      streak: 'Серия',
      clearSheet: 'Чистый лист',
      downloadHtml: 'Скачать .html',
      consoleTitle: 'Консоль вывода',
      clearConsole: 'Очистить',
      loadingLesson: 'ИИ-преподаватель готовит подробный конспект и интерактивный стенд...'
    },
    en: {
      sub: 'Encyclopedia & IDE · ' + ALL_ITEMS.length + ' commands',
      tabDocs: 'Reference',
      tabPractice: 'Practice',
      tabSandbox: 'My Site',
      searchPh: 'Search ' + ALL_ITEMS.length + ' commands or ask AI...',
      aiMagic: 'AI Explain',
      all: 'All',
      defTitle: 'Full Notebook Definition',
      syntaxTitle: 'Syntax & Pattern',
      paramsTitle: 'Attributes & Parameters',
      ruleTitle: 'Key Rule to Remember',
      mistakeTitle: 'Common Mistakes',
      copyDef: 'Copy Notes',
      toPractice: 'Practice This',
      loadToLab: 'Load in Lab',
      resetLab: 'Reset',
      openSandbox: 'Open in My Site',
      prev: 'Previous',
      next: 'Next',
      checkBtn: 'Check Solution',
      checking: 'AI checking...',
      hintBtn: 'Hint',
      newTask: 'New Task',
      mastered: 'Mastered',
      progressTitle: 'My VS School Progress',
      level: 'Level',
      streak: 'Streak',
      clearSheet: 'Blank Slate',
      downloadHtml: 'Download .html',
      consoleTitle: 'Console Output',
      clearConsole: 'Clear',
      loadingLesson: 'AI mentor is building your detailed reference & live lab...'
    },
    uz: {
      sub: 'Ensiklopediya va IDE · ' + ALL_ITEMS.length + ' buyruq',
      tabDocs: 'Qo‘llanma',
      tabPractice: 'Trenajyor',
      tabSandbox: 'Mening saytim',
      searchPh: ALL_ITEMS.length + ' buyruqdan qidirish yoki AI tahlil...',
      aiMagic: 'AI tahlil',
      all: 'Barchasi',
      defTitle: 'Daftarga yozish uchun to‘liq ta’rif',
      syntaxTitle: 'Sintaksis va namuna',
      paramsTitle: 'Atribut va parametrlar',
      ruleTitle: 'Daftarga yozib qo‘ying',
      mistakeTitle: 'Ko‘p uchraydigan xatolar',
      copyDef: 'Konspektni nusxalash',
      toPractice: 'Amaliyotga o‘tish',
      loadToLab: 'Stendga yuklash',
      resetLab: 'Tiklash',
      openSandbox: 'Mening saytimga',
      prev: 'Oldingi',
      next: 'Keyingi',
      checkBtn: 'Yechimni tekshirish',
      checking: 'AI tekshirmoqda...',
      hintBtn: 'Yordam',
      newTask: 'Boshqa masala',
      mastered: 'O‘zlashtirildi',
      progressTitle: 'VS School natijalarim',
      level: 'Daraja',
      streak: 'Seriya',
      clearSheet: 'Toza varaq',
      downloadHtml: '.html yuklab olish',
      consoleTitle: 'Konsol natijasi',
      clearConsole: 'Tozalash',
      loadingLesson: 'AI ustoz batafsil konspekt va jonli stend tayyorlamoqda...'
    }
  };

  function injectStyles() {
    if (document.getElementById('vss-studio-v10-css')) return;
    const style = document.createElement('style');
    style.id = 'vss-studio-v10-css';
    style.textContent = "\n/* ===== VS SCHOOL STUDIO v10 — UNIQUE 3-PANE IDE DESIGN ===== */\n.vss-root {\n  --vss-bg: #0b0c15;\n  --vss-surface: #121424;\n  --vss-surface-2: #191c32;\n  --vss-surface-3: #222644;\n  --vss-border: rgba(148, 163, 224, 0.14);\n  --vss-border-strong: rgba(167, 139, 250, 0.34);\n  --vss-text: #eef1ff;\n  --vss-text-muted: #9aa3c7;\n  --vss-text-dim: #6f789c;\n  --vss-accent: #8b5cf6;\n  --vss-accent-2: #6366f1;\n  --vss-accent-soft: rgba(139, 92, 246, 0.14);\n  --vss-accent-glow: rgba(139, 92, 246, 0.32);\n  --vss-html: #f97316;\n  --vss-css: #38bdf8;\n  --vss-js: #facc15;\n  --vss-dom: #a78bfa;\n  --vss-mint: #34d399;\n  --vss-rose: #fb7185;\n  --vss-code-bg: #090a12;\n  --vss-shadow: 0 18px 48px rgba(4, 6, 18, 0.45);\n  font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;\n  color: var(--vss-text);\n  background: var(--vss-bg);\n  border: 1px solid var(--vss-border);\n  border-radius: 22px;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  min-height: 780px;\n  box-shadow: var(--vss-shadow);\n  position: relative;\n  box-sizing: border-box;\n}\n.vss-root *, .vss-root *::before, .vss-root *::after { box-sizing: border-box; }\n\n/* Light theme support */\nbody.light-theme .vss-root,\nhtml.light-theme .vss-root,\n[data-theme=\"light\"] .vss-root {\n  --vss-bg: #f6f7fc;\n  --vss-surface: #ffffff;\n  --vss-surface-2: #f1f3fa;\n  --vss-surface-3: #e7eaf6;\n  --vss-border: rgba(71, 85, 130, 0.14);\n  --vss-border-strong: rgba(124, 58, 237, 0.34);\n  --vss-text: #16182c;\n  --vss-text-muted: #525b7a;\n  --vss-text-dim: #7b84a6;\n  --vss-accent: #7c3aed;\n  --vss-accent-2: #4f46e5;\n  --vss-accent-soft: rgba(124, 58, 237, 0.10);\n  --vss-accent-glow: rgba(124, 58, 237, 0.22);\n  --vss-code-bg: #111322;\n  --vss-shadow: 0 16px 40px rgba(30, 36, 80, 0.09);\n}\n\n/* ===== STUDIO HEADER (COMMAND BAR) ===== */\n.vss-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 12px 18px;\n  background: var(--vss-surface);\n  border-bottom: 1px solid var(--vss-border);\n  flex-wrap: wrap;\n  position: relative;\n  z-index: 30;\n}\n.vss-brand {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-shrink: 0;\n}\n.vss-logo-badge {\n  width: 36px;\n  height: 36px;\n  border-radius: 11px;\n  background: linear-gradient(135deg, var(--vss-accent), var(--vss-accent-2));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-family: 'JetBrains Mono', 'Fira Code', monospace;\n  font-weight: 800;\n  font-size: 13px;\n  letter-spacing: -0.5px;\n  box-shadow: 0 6px 18px var(--vss-accent-glow);\n  position: relative;\n  overflow: hidden;\n}\n.vss-logo-badge::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(120deg, transparent 25%, rgba(255,255,255,0.28) 50%, transparent 75%);\n  transform: translateX(-100%);\n  animation: vssShimmer 4.5s infinite;\n}\n@keyframes vssShimmer {\n  0%, 70% { transform: translateX(-120%); }\n  100% { transform: translateX(120%); }\n}\n.vss-brand-text { display: flex; flex-direction: column; line-height: 1.15; }\n.vss-brand-title {\n  font-size: 14.5px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.vss-cursor-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--vss-mint);\n  box-shadow: 0 0 10px var(--vss-mint);\n  animation: vssPulse 2s ease-in-out infinite;\n}\n@keyframes vssPulse {\n  0%, 100% { opacity: 1; transform: scale(1); }\n  50% { opacity: 0.45; transform: scale(0.82); }\n}\n.vss-brand-sub {\n  font-size: 11px;\n  color: var(--vss-text-muted);\n  font-weight: 600;\n}\n\n/* Mode Segmented Switcher */\n.vss-modes {\n  display: inline-flex;\n  align-items: center;\n  background: var(--vss-surface-2);\n  padding: 4px;\n  border-radius: 13px;\n  border: 1px solid var(--vss-border);\n  gap: 3px;\n}\n.vss-mode-btn {\n  border: 0;\n  background: transparent;\n  color: var(--vss-text-muted);\n  font-family: inherit;\n  font-size: 12.5px;\n  font-weight: 700;\n  padding: 7px 13px;\n  border-radius: 9px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  transition: all 0.2s ease;\n  white-space: nowrap;\n}\n.vss-mode-btn:hover { color: var(--vss-text); }\n.vss-mode-btn.active {\n  background: linear-gradient(135deg, var(--vss-accent), var(--vss-accent-2));\n  color: #fff;\n  box-shadow: 0 4px 14px var(--vss-accent-glow);\n}\n\n/* Command Bar Search & AI Magic */\n.vss-cmd-wrap {\n  position: relative;\n  flex: 1 1 250px;\n  max-width: 420px;\n  min-width: 210px;\n}\n.vss-cmd-box {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--vss-surface-2);\n  border: 1px solid var(--vss-border);\n  border-radius: 12px;\n  padding: 6px 8px 6px 12px;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.vss-cmd-box:focus-within {\n  border-color: var(--vss-accent);\n  box-shadow: 0 0 0 3px var(--vss-accent-soft);\n}\n.vss-cmd-input {\n  flex: 1;\n  background: transparent;\n  border: 0;\n  outline: none;\n  color: var(--vss-text);\n  font-family: inherit;\n  font-size: 12.5px;\n  font-weight: 500;\n  min-width: 0;\n}\n.vss-cmd-input::placeholder { color: var(--vss-text-dim); }\n.vss-ai-pill-btn {\n  border: 0;\n  background: var(--vss-accent-soft);\n  color: var(--vss-accent);\n  font-family: inherit;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 5px 9px;\n  border-radius: 8px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  transition: all 0.2s;\n  white-space: nowrap;\n}\n.vss-ai-pill-btn:hover {\n  background: var(--vss-accent);\n  color: #fff;\n}\n.vss-cmd-dropdown {\n  position: absolute;\n  top: calc(100% + 8px);\n  left: 0;\n  right: 0;\n  background: var(--vss-surface);\n  border: 1px solid var(--vss-border-strong);\n  border-radius: 14px;\n  box-shadow: 0 20px 50px rgba(0,0,0,0.45);\n  max-height: 360px;\n  overflow-y: auto;\n  z-index: 60;\n  padding: 6px;\n  animation: vssFadeDrop 0.16s ease-out;\n}\n@keyframes vssFadeDrop {\n  from { opacity: 0; transform: translateY(-6px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n.vss-cmd-item {\n  width: 100%;\n  border: 0;\n  background: transparent;\n  color: var(--vss-text);\n  padding: 9px 10px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  cursor: pointer;\n  text-align: left;\n  transition: background 0.15s;\n}\n.vss-cmd-item:hover { background: var(--vss-surface-2); }\n.vss-cmd-item-name {\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 12.5px;\n  font-weight: 700;\n  color: var(--vss-text);\n}\n.vss-cmd-item-short {\n  font-size: 11.5px;\n  color: var(--vss-text-muted);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n/* Header Right Controls */\n.vss-header-right {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-shrink: 0;\n}\n.vss-prog-chip {\n  border: 1px solid var(--vss-border);\n  background: var(--vss-surface-2);\n  color: var(--vss-text);\n  border-radius: 11px;\n  padding: 6px 11px;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 700;\n  transition: border-color 0.2s, transform 0.15s;\n}\n.vss-prog-chip:hover { border-color: var(--vss-accent); transform: translateY(-1px); }\n.vss-xp-pill {\n  color: var(--vss-accent);\n  font-weight: 800;\n}\n.vss-lang-group {\n  display: inline-flex;\n  background: var(--vss-surface-2);\n  border: 1px solid var(--vss-border);\n  border-radius: 10px;\n  padding: 3px;\n}\n.vss-lang-btn {\n  border: 0;\n  background: transparent;\n  color: var(--vss-text-muted);\n  font-family: inherit;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 4px 7px;\n  border-radius: 7px;\n  cursor: pointer;\n}\n.vss-lang-btn.active {\n  background: var(--vss-accent);\n  color: #fff;\n}\n\n/* ===== PROGRESS DRAWER OVERLAY ===== */\n.vss-drawer-backdrop {\n  position: absolute;\n  inset: 0;\n  background: rgba(6, 7, 15, 0.58);\n  backdrop-filter: blur(4px);\n  z-index: 70;\n  display: flex;\n  justify-content: flex-end;\n  animation: vssFadeIn 0.18s ease;\n}\n@keyframes vssFadeIn { from { opacity: 0; } to { opacity: 1; } }\n.vss-drawer {\n  width: min(390px, 94%);\n  height: 100%;\n  background: var(--vss-surface);\n  border-left: 1px solid var(--vss-border-strong);\n  padding: 22px;\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n  overflow-y: auto;\n  animation: vssSlideLeft 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n}\n@keyframes vssSlideLeft {\n  from { transform: translateX(30px); opacity: 0; }\n  to { transform: translateX(0); opacity: 1; }\n}\n.vss-stat-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 10px;\n}\n.vss-stat-card {\n  background: var(--vss-surface-2);\n  border: 1px solid var(--vss-border);\n  border-radius: 14px;\n  padding: 14px;\n}\n.vss-stat-label { font-size: 11px; color: var(--vss-text-muted); font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; }\n.vss-stat-val { font-size: 22px; font-weight: 800; margin-top: 4px; color: var(--vss-text); }\n\n/* ===== 3-PANE ENCYCLOPEDIA WORKSPACE ===== */\n.vss-body {\n  display: flex;\n  flex: 1;\n  min-height: 700px;\n  overflow: hidden;\n  position: relative;\n}\n\n/* Left Explorer Sidebar */\n.vss-explorer {\n  width: 274px;\n  flex-shrink: 0;\n  background: var(--vss-surface);\n  border-right: 1px solid var(--vss-border);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  transition: width 0.22s ease;\n}\n.vss-explorer.collapsed { width: 0; border-right: 0; }\n.vss-exp-top {\n  padding: 12px;\n  border-bottom: 1px solid var(--vss-border);\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.vss-exp-filters {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 4px;\n}\n.vss-filter-pill {\n  border: 1px solid var(--vss-border);\n  background: var(--vss-surface-2);\n  color: var(--vss-text-muted);\n  font-family: inherit;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 6px 4px;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.16s;\n  text-align: center;\n}\n.vss-filter-pill:hover { color: var(--vss-text); border-color: var(--vss-border-strong); }\n.vss-filter-pill.active {\n  background: var(--vss-accent-soft);\n  border-color: var(--vss-accent);\n  color: var(--vss-accent);\n}\n.vss-exp-tree {\n  flex: 1;\n  overflow-y: auto;\n  padding: 8px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.vss-cat-btn {\n  width: 100%;\n  border: 0;\n  background: transparent;\n  color: var(--vss-text);\n  padding: 8px 9px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  cursor: pointer;\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 700;\n  text-align: left;\n  transition: background 0.15s;\n}\n.vss-cat-btn:hover { background: var(--vss-surface-2); }\n.vss-cat-btn.open { background: var(--vss-surface-2); }\n.vss-cat-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.vss-cat-count {\n  font-size: 10.5px;\n  color: var(--vss-text-dim);\n  font-weight: 700;\n  background: var(--vss-surface-3);\n  padding: 2px 6px;\n  border-radius: 6px;\n}\n.vss-cat-items {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 4px 0 6px 12px;\n  border-left: 1px solid var(--vss-border);\n  margin-left: 13px;\n}\n.vss-item-btn {\n  width: 100%;\n  border: 0;\n  background: transparent;\n  color: var(--vss-text-muted);\n  padding: 6px 9px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  cursor: pointer;\n  text-align: left;\n  transition: all 0.15s;\n}\n.vss-item-btn:hover { background: var(--vss-surface-2); color: var(--vss-text); }\n.vss-item-btn.active {\n  background: var(--vss-accent-soft);\n  color: var(--vss-accent);\n  font-weight: 700;\n}\n.vss-item-code {\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 12px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.vss-status-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background: var(--vss-border-strong);\n}\n.vss-status-dot.done { background: var(--vss-mint); box-shadow: 0 0 8px rgba(52,211,153,0.5); }\n.vss-status-dot.wip { background: var(--vss-css); }\n\n.vss-exp-footer {\n  padding: 10px 12px;\n  border-top: 1px solid var(--vss-border);\n  background: var(--vss-surface-2);\n}\n.vss-mini-bar-track {\n  height: 6px;\n  background: var(--vss-surface-3);\n  border-radius: 99px;\n  overflow: hidden;\n  margin-top: 6px;\n}\n.vss-mini-bar-fill {\n  height: 100%;\n  background: linear-gradient(90deg, var(--vss-accent), var(--vss-mint));\n  border-radius: 99px;\n  transition: width 0.35s ease;\n}\n\n/* Center + Right Split in Encyclopedia Mode */\n.vss-main-split {\n  flex: 1;\n  display: grid;\n  grid-template-columns: minmax(340px, 1.08fr) minmax(320px, 0.92fr);\n  min-width: 0;\n  overflow: hidden;\n}\n\n/* Center Notebook Documentation Pane */\n.vss-docs-pane {\n  overflow-y: auto;\n  padding: 20px 22px 28px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  border-right: 1px solid var(--vss-border);\n  background: var(--vss-bg);\n}\n.vss-doc-banner {\n  background: linear-gradient(135deg, var(--vss-surface), var(--vss-surface-2));\n  border: 1px solid var(--vss-border);\n  border-radius: 18px;\n  padding: 18px 20px;\n  position: relative;\n  overflow: hidden;\n  animation: vssCardIn 0.25s ease;\n}\n@keyframes vssCardIn {\n  from { opacity: 0; transform: translateY(8px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n.vss-doc-banner::before {\n  content: \"\";\n  position: absolute;\n  top: 0; left: 0; right: 0;\n  height: 3px;\n  background: linear-gradient(90deg, var(--vss-accent), var(--vss-css), var(--vss-mint));\n}\n.vss-doc-top-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-bottom: 10px;\n}\n.vss-tech-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 10px;\n  border-radius: 99px;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n}\n.vss-tech-badge.html { background: rgba(249, 115, 22, 0.16); color: #fb923c; }\n.vss-tech-badge.css { background: rgba(56, 189, 248, 0.16); color: #38bdf8; }\n.vss-tech-badge.js { background: rgba(250, 204, 21, 0.16); color: #facc15; }\n.vss-doc-title {\n  font-family: 'JetBrains Mono', 'Fira Code', monospace;\n  font-size: 24px;\n  font-weight: 800;\n  margin: 0 0 4px;\n  letter-spacing: -0.02em;\n  color: var(--vss-text);\n  word-break: break-word;\n}\n.vss-doc-en {\n  font-size: 12.5px;\n  color: var(--vss-text-muted);\n  font-weight: 600;\n  margin-bottom: 14px;\n}\n.vss-doc-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n.vss-btn {\n  border: 1px solid var(--vss-border);\n  background: var(--vss-surface-2);\n  color: var(--vss-text);\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 700;\n  padding: 8px 13px;\n  border-radius: 10px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  transition: all 0.16s;\n}\n.vss-btn:hover { border-color: var(--vss-accent); transform: translateY(-1px); }\n.vss-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }\n.vss-btn-primary {\n  background: linear-gradient(135deg, var(--vss-accent), var(--vss-accent-2));\n  border-color: transparent;\n  color: #fff;\n  box-shadow: 0 6px 18px var(--vss-accent-glow);\n}\n.vss-btn-primary:hover { filter: brightness(1.08); border-color: transparent; }\n.vss-btn-mint {\n  background: rgba(52, 211, 153, 0.15);\n  border-color: rgba(52, 211, 153, 0.4);\n  color: var(--vss-mint);\n}\n\n/* Notebook Sections */\n.vss-section {\n  background: var(--vss-surface);\n  border: 1px solid var(--vss-border);\n  border-radius: 16px;\n  padding: 16px 18px;\n}\n.vss-sec-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 10px;\n}\n.vss-sec-title {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: var(--vss-accent);\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n}\n.vss-def-text {\n  font-size: 14px;\n  line-height: 1.72;\n  color: var(--vss-text);\n  margin: 0;\n  font-weight: 500;\n}\n.vss-syntax-pre {\n  margin: 0;\n  padding: 14px 16px;\n  background: var(--vss-code-bg);\n  border: 1px solid rgba(148, 163, 224, 0.16);\n  border-radius: 12px;\n  font-family: 'JetBrains Mono', 'Fira Code', monospace;\n  font-size: 12.5px;\n  line-height: 1.65;\n  color: #e2e8f0;\n  overflow-x: auto;\n  white-space: pre;\n}\n\n.vss-param-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.vss-param-row {\n  background: var(--vss-surface-2);\n  border: 1px solid var(--vss-border);\n  border-radius: 11px;\n  padding: 10px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.vss-param-head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.vss-param-name {\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 12.5px;\n  font-weight: 800;\n  color: var(--vss-css);\n}\n.vss-param-type {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--vss-text-dim);\n  background: var(--vss-surface-3);\n  padding: 2px 7px;\n  border-radius: 6px;\n}\n.vss-param-desc {\n  font-size: 13px;\n  color: var(--vss-text-muted);\n  line-height: 1.5;\n}\n\n.vss-rule-box {\n  background: var(--vss-accent-soft);\n  border: 1px solid var(--vss-border-strong);\n  border-left: 4px solid var(--vss-accent);\n  border-radius: 14px;\n  padding: 14px 16px;\n}\n.vss-mistake-box {\n  background: rgba(251, 113, 133, 0.09);\n  border: 1px solid rgba(251, 113, 133, 0.28);\n  border-left: 4px solid var(--vss-rose);\n  border-radius: 14px;\n  padding: 14px 16px;\n}\n\n.vss-doc-nav {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding-top: 6px;\n}\n\n/* ===== RIGHT LIVE MINI-LAB / CODE WORKBENCH ===== */\n.vss-lab-pane {\n  display: flex;\n  flex-direction: column;\n  background: var(--vss-surface);\n  overflow: hidden;\n  min-width: 0;\n}\n.vss-lab-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 10px 14px;\n  background: var(--vss-surface-2);\n  border-bottom: 1px solid var(--vss-border);\n  flex-wrap: wrap;\n}\n.vss-file-tabs {\n  display: inline-flex;\n  gap: 4px;\n}\n.vss-file-tab {\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--vss-text-muted);\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 11.5px;\n  font-weight: 700;\n  padding: 6px 10px;\n  border-radius: 8px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  transition: all 0.15s;\n}\n.vss-file-tab:hover { background: var(--vss-surface-3); color: var(--vss-text); }\n.vss-file-tab.active {\n  background: var(--vss-surface);\n  border-color: var(--vss-border-strong);\n  color: var(--vss-text);\n}\n.vss-lab-stack {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n}\n.vss-lab-stack.side-by-side {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}\n\n/* Code Editor */\n.vss-editor-shell {\n  position: relative;\n  flex: 1;\n  min-height: 240px;\n  background: var(--vss-code-bg);\n  display: flex;\n  overflow: hidden;\n  border-bottom: 1px solid var(--vss-border);\n}\n.vss-lab-stack.side-by-side .vss-editor-shell {\n  border-bottom: 0;\n  border-right: 1px solid var(--vss-border);\n}\n.vss-gutter {\n  width: 40px;\n  padding: 14px 6px;\n  text-align: right;\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 12px;\n  line-height: 1.6;\n  color: #4c5678;\n  background: rgba(255,255,255,0.02);\n  border-right: 1px solid rgba(255,255,255,0.05);\n  user-select: none;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.vss-editor-layer {\n  position: relative;\n  flex: 1;\n  overflow: hidden;\n}\n.vss-editor-pre, .vss-editor-ta {\n  position: absolute;\n  inset: 0;\n  margin: 0;\n  padding: 14px;\n  font-family: 'JetBrains Mono', 'Fira Code', monospace;\n  font-size: 12.5px;\n  line-height: 1.6;\n  tab-size: 2;\n  white-space: pre;\n  overflow: auto;\n  border: 0;\n  outline: none;\n}\n.vss-editor-pre {\n  color: #e2e8f0;\n  pointer-events: none;\n  z-index: 1;\n}\n.vss-editor-ta {\n  background: transparent;\n  color: transparent;\n  caret-color: #a78bfa;\n  resize: none;\n  z-index: 2;\n}\n.vss-editor-ta::selection { background: rgba(139, 92, 246, 0.35); }\n\n/* Syntax Colors */\n.vss-tok-comment { color: #64748b; font-style: italic; }\n.vss-tok-tag { color: #f472b6; }\n.vss-tok-attr { color: #38bdf8; }\n.vss-tok-string { color: #34d399; }\n.vss-tok-keyword { color: #c084fc; font-weight: 600; }\n.vss-tok-number { color: #fbbf24; }\n.vss-tok-prop { color: #93c5fd; }\n\n/* Live Browser Preview + Console */\n.vss-preview-shell {\n  flex: 1;\n  min-height: 240px;\n  display: flex;\n  flex-direction: column;\n  background: #0d0f1a;\n}\n.vss-browser-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 7px 12px;\n  background: #141628;\n  border-bottom: 1px solid rgba(148,163,224,0.12);\n  gap: 10px;\n}\n.vss-browser-dots { display: flex; gap: 6px; }\n.vss-browser-dots span { width: 9px; height: 9px; border-radius: 50%; background: rgba(255,255,255,0.16); }\n.vss-browser-dots span:nth-child(1) { background: #fb7185; }\n.vss-browser-dots span:nth-child(2) { background: #fbbf24; }\n.vss-browser-dots span:nth-child(3) { background: #34d399; }\n.vss-browser-url {\n  flex: 1;\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 11px;\n  color: #8b95b8;\n  background: rgba(0,0,0,0.28);\n  padding: 3px 10px;\n  border-radius: 6px;\n  text-align: center;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.vss-iframe {\n  flex: 1;\n  width: 100%;\n  border: 0;\n  background: #0f1020;\n}\n.vss-console {\n  max-height: 110px;\n  overflow-y: auto;\n  background: #070810;\n  border-top: 1px solid rgba(148,163,224,0.16);\n  padding: 8px 12px;\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 11.5px;\n  color: #a7f3d0;\n}\n.vss-console-head {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  color: #64748b;\n  font-size: 10.5px;\n  font-weight: 700;\n  text-transform: uppercase;\n  margin-bottom: 4px;\n}\n.vss-console-line { padding: 2px 0; border-bottom: 1px dashed rgba(255,255,255,0.05); }\n.vss-console-line.err { color: #fb7185; }\n\n/* ===== PRACTICE ARENA MODE ===== */\n.vss-arena {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  background: var(--vss-bg);\n}\n.vss-task-card {\n  margin: 16px 18px 12px;\n  background: var(--vss-surface);\n  border: 1px solid var(--vss-border-strong);\n  border-radius: 18px;\n  padding: 16px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.vss-feedback {\n  padding: 12px 14px;\n  border-radius: 12px;\n  font-size: 13px;\n  line-height: 1.55;\n  font-weight: 600;\n}\n.vss-feedback.ok { background: rgba(52, 211, 153, 0.14); border: 1px solid rgba(52, 211, 153, 0.4); color: var(--vss-mint); }\n.vss-feedback.err { background: rgba(251, 113, 133, 0.12); border: 1px solid rgba(251, 113, 133, 0.35); color: var(--vss-rose); }\n.vss-hint-box {\n  background: var(--vss-surface-2);\n  border: 1px dashed var(--vss-accent);\n  border-radius: 12px;\n  padding: 11px 14px;\n  font-size: 12.5px;\n  color: var(--vss-text);\n  white-space: pre-wrap;\n  font-family: 'JetBrains Mono', monospace;\n}\n\n/* Loading Skeleton */\n.vss-loader {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 56px 24px;\n  text-align: center;\n  color: var(--vss-text-muted);\n}\n.vss-spinner {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  border: 3px solid var(--vss-surface-3);\n  border-top-color: var(--vss-accent);\n  animation: vssSpin 0.8s linear infinite;\n}\n@keyframes vssSpin { to { transform: rotate(360deg); } }\n\n/* Toast */\n.vss-toast {\n  position: fixed;\n  bottom: 24px;\n  right: 24px;\n  background: var(--vss-surface);\n  border: 1px solid var(--vss-accent);\n  color: var(--vss-text);\n  padding: 11px 16px;\n  border-radius: 13px;\n  box-shadow: 0 14px 34px rgba(0,0,0,0.4);\n  font-size: 13px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  z-index: 9999;\n  animation: vssCardIn 0.2s ease;\n}\n\n/* Responsive */\n@media (max-width: 1140px) {\n  .vss-main-split { grid-template-columns: 1fr; overflow-y: auto; }\n  .vss-docs-pane { border-right: 0; border-bottom: 1px solid var(--vss-border); overflow: visible; }\n  .vss-lab-pane { min-height: 540px; }\n}\n@media (max-width: 820px) {\n  .vss-explorer { position: absolute; left: 0; top: 0; bottom: 0; z-index: 45; box-shadow: 14px 0 36px rgba(0,0,0,0.45); }\n  .vss-lab-stack.side-by-side { grid-template-columns: 1fr; }\n}\n";
    document.head.appendChild(style);
  }

  function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function highlightCode(code, lang) {
    const src = escapeHtml(code);
    if (lang === 'html') {
      return src
        .replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="vss-tok-comment">$1</span>')
        .replace(/(&lt;\/?)([a-zA-Z0-9-]+)/g, '$1<span class="vss-tok-tag">$2</span>')
        .replace(/\s([a-zA-Z-:]+)=(&quot;|")/g, ' <span class="vss-tok-attr">$1</span>=$2')
        .replace(/(".*?")/g, '<span class="vss-tok-string">$1</span>');
    }
    if (lang === 'css') {
      return src
        .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="vss-tok-comment">$1</span>')
        .replace(/([a-z-]+)(\s*:)/g, '<span class="vss-tok-prop">$1</span>$2')
        .replace(/\b(\d+(?:px|rem|em|%|vh|vw|s|ms|fr)?)\b/g, '<span class="vss-tok-number">$1</span>');
    }
    return src
      .replace(/(\/\/[^\n]*)/g, '<span class="vss-tok-comment">$1</span>')
      .replace(/('[^']*'|"[^"]*"|`[^`]*`)/g, '<span class="vss-tok-string">$1</span>')
      .replace(/\b(const|let|var|function|async|await|return|if|else|for|while|class|new|try|catch|throw|import|export|true|false|null)\b/g, '<span class="vss-tok-keyword">$1</span>')
      .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="vss-tok-number">$1</span>');
  }

  function buildPreviewDoc(code, channelId) {
    const css = String(code.css || '');
    const html = String(code.html || '');
    const js = String(code.js || '').replace(/<\/script>/gi, '<\\/script>');
    const bridge = `
      (function(){
        const send = (kind, args) => {
          try {
            const text = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
            parent.postMessage({ __vssLog: true, ch: ${JSON.stringify(channelId)}, kind, text }, '*');
          } catch(e){}
        };
        const oLog = console.log, oErr = console.error, oWarn = console.warn;
        console.log = (...a) => { send('log', a); oLog && oLog.apply(console, a); };
        console.warn = (...a) => { send('warn', a); oWarn && oWarn.apply(console, a); };
        console.error = (...a) => { send('err', a); oErr && oErr.apply(console, a); };
        window.addEventListener('error', (e) => send('err', [e.message]));
      })();
    `;
    return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style></head><body>${html}<script>${bridge}<\/script><script>try{${js}}catch(e){console.error(e.message)}<\/script></body></html>`;
  }

  const ICONS = {
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    spark: '<path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    chevDown: '<polyline points="6 9 12 15 18 9"/>',
    chevRight: '<polyline points="9 18 15 12 9 6"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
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

  const CodeEditor = ({ value, lang, onChange }) => {
    const preRef = useRef(null);
    const gutterRef = useRef(null);
    const lines = useMemo(() => {
      const n = Math.max(1, String(value || '').split('\n').length);
      return Array.from({ length: n }, (_, i) => i + 1).join('\n');
    }, [value]);

    const syncScroll = (e) => {
      if (preRef.current) {
        preRef.current.scrollTop = e.target.scrollTop;
        preRef.current.scrollLeft = e.target.scrollLeft;
      }
      if (gutterRef.current) gutterRef.current.scrollTop = e.target.scrollTop;
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const s = e.target.selectionStart, end = e.target.selectionEnd;
        const next = value.slice(0, s) + '  ' + value.slice(end);
        onChange(next);
        requestAnimationFrame(() => { e.target.selectionStart = e.target.selectionEnd = s + 2; });
      }
    };

    return React.createElement('div', { className: 'vss-editor-shell' },
      React.createElement('pre', { ref: gutterRef, className: 'vss-gutter', style: { margin: 0 } }, lines),
      React.createElement('div', { className: 'vss-editor-layer' },
        React.createElement('pre', {
          ref: preRef,
          className: 'vss-editor-pre',
          dangerouslySetInnerHTML: { __html: highlightCode(value || '', lang) + '\n' }
        }),
        React.createElement('textarea', {
          className: 'vss-editor-ta',
          value: value || '',
          spellCheck: false,
          onChange: (e) => onChange(e.target.value),
          onScroll: syncScroll,
          onKeyDown: handleKeyDown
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

    // Studio Mode: 'docs' | 'practice' | 'sandbox'
    const [mode, setMode] = useState('docs');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [drawerOpen, setDrawerOpen] = useState(false);

    // Explorer Filters & Open Categories
    const [langFilter, setLangFilter] = useState('all');
    const [openCats, setOpenCats] = useState(() => ({ 'HTML · Текст и заголовки': true }));
    const [searchQuery, setSearchQuery] = useState('');
    const [searchFocused, setSearchFocused] = useState(false);

    // Current Lesson & Cache
    const [selectedName, setSelectedName] = useState('<h1>–<h6>');
    const [lessonCache, setLessonCache] = useState(() => ({ ...SEED_LESSONS }));
    const [loadingLesson, setLoadingLesson] = useState(false);

    // Live Mini-Lab Code (Docs mode)
    const [labCode, setLabCode] = useState(() => ({ ...SEED_LESSONS['<h1>–<h6>'].demoCode }));
    const [labTab, setLabTab] = useState('html');
    const [labLogs, setLabLogs] = useState([]);

    // Practice Mode State
    const [practiceCode, setPracticeCode] = useState(() => ({ ...SEED_LESSONS['<h1>–<h6>'].task.starterCode }));
    const [practiceTab, setPracticeTab] = useState('html');
    const [practiceLogs, setPracticeLogs] = useState([]);
    const [hintLevel, setHintLevel] = useState(0);
    const [checking, setChecking] = useState(false);
    const [feedback, setFeedback] = useState(null);

    // Free Sandbox ("Мой сайт")
    const [sandboxCode, setSandboxCode] = useState(() => ({ ...DEFAULT_SANDBOX }));
    const [sandboxTab, setSandboxTab] = useState('html');
    const [sandboxLayout, setSandboxLayout] = useState('split');
    const [sandboxLogs, setSandboxLogs] = useState([]);

    // Progress (strictly Firestore users/{uid}.codeProgress)
    const [progress, setProgress] = useState({ xp: 0, streak: 0, mastery: {}, completedLessons: [] });
    const [toast, setToast] = useState(null);

    const showToast = useCallback((msg) => {
      setToast(msg);
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => setToast(null), 2600);
    }, []);

    // Listen to iframe console logs
    useEffect(() => {
      const onMsg = (e) => {
        if (!e.data || !e.data.__vssLog) return;
        const entry = { kind: e.data.kind, text: e.data.text, id: Date.now() + Math.random() };
        if (e.data.ch === 'lab') setLabLogs((prev) => [...prev.slice(-19), entry]);
        else if (e.data.ch === 'practice') setPracticeLogs((prev) => [...prev.slice(-19), entry]);
        else if (e.data.ch === 'sandbox') setSandboxLogs((prev) => [...prev.slice(-19), entry]);
      };
      window.addEventListener('message', onMsg);
      return () => window.removeEventListener('message', onMsg);
    }, []);

    // Firestore per-UID realtime sync
    useEffect(() => {
      if (!uid || !window.db) {
        setProgress({ xp: 0, streak: 0, mastery: {}, completedLessons: [] });
        return;
      }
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
      try {
        await window.db.collection('users').doc(uid).set({ codeProgress: nextProg }, { merge: true });
      } catch (e) { console.error(e); }
    }, [uid]);

    const currentLesson = lessonCache[selectedName] || null;

    const loadCommand = useCallback(async (cmdName, forceNewTask = false) => {
      const clean = String(cmdName || '').trim();
      if (!clean) return;
      setSelectedName(clean);
      setSearchFocused(false);
      setFeedback(null);
      setHintLevel(0);

      const meta = ITEM_MAP[clean.toLowerCase()];
      if (meta && meta.category) {
        setOpenCats((prev) => ({ ...prev, [meta.category]: true }));
      }

      const cacheKey = clean + (uiLang === 'ru' ? '' : ':' + uiLang);
      if (!forceNewTask && lessonCache[cacheKey]) {
        const l = lessonCache[cacheKey];
        setLessonCache((prev) => ({ ...prev, [clean]: l }));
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

      setLoadingLesson(true);
      try {
        const langLabel = uiLang === 'en' ? 'English' : (uiLang === 'uz' ? 'Uzbek (Latin)' : 'Russian');
        const prompt = `You are a senior web development mentor in VS School. Create a comprehensive, notebook-ready lesson in ${langLabel} for the web command/concept: "${clean}".
Return strictly valid JSON with this exact shape:
{
  "name": "${clean}",
  "enName": "Official English name",
  "lang": "html" | "css" | "js",
  "difficulty": "easy" | "medium" | "hard",
  "notebookDefinition": "Detailed 4-6 sentence explanation suitable for a student to write into a notebook.",
  "syntax": "Clean, realistic syntax example (2-6 lines)",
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
Make demoCode visually nice on dark background (#0f1020) and completely self-contained without external URLs.`;
        const generated = await callAIJson(prompt);
        setLessonCache((prev) => ({ ...prev, [clean]: generated, [cacheKey]: generated }));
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
      } catch (err) {
        showToast('Не удалось загрузить ИИ-разбор, попробуй ещё раз');
      } finally {
        setLoadingLesson(false);
      }
    }, [lessonCache, uiLang, showToast]);

    const handleCheckSolution = async () => {
      if (!currentLesson || !currentLesson.task || checking) return;
      setChecking(true);
      setFeedback(null);
      try {
        const langLabel = uiLang === 'en' ? 'English' : (uiLang === 'uz' ? 'Uzbek' : 'Russian');
        const prompt = `Evaluate the student's web code for command "${currentLesson.name}".
Task: ${currentLesson.task.title} — ${currentLesson.task.description}
Student HTML:\n${practiceCode.html}\nStudent CSS:\n${practiceCode.css}\nStudent JS:\n${practiceCode.js}
Reply strictly in JSON in ${langLabel}: {"passed": true|false, "feedback": "Concise 1-2 sentence encouraging feedback or exact fix hint."}`;
        const res = await callAIJson(prompt);
        if (res.passed) {
          const prevCount = Number(progress.mastery[currentLesson.name] || 0);
          const nextCount = Math.min(REQUIRED_MASTERY, prevCount + 1);
          const xpGain = XP_BY_DIFF[currentLesson.difficulty] || 60;
          const nextMastery = { ...progress.mastery, [currentLesson.name]: nextCount };
          const completedSet = new Set(progress.completedLessons || []);
          if (nextCount >= REQUIRED_MASTERY) completedSet.add(currentLesson.name);
          const nextProg = {
            xp: progress.xp + xpGain,
            streak: progress.streak + 1,
            mastery: nextMastery,
            completedLessons: Array.from(completedSet)
          };
          await saveProgress(nextProg);
          setFeedback({ ok: true, text: `${res.feedback} (+${xpGain} XP)` });
          showToast(`Верно! +${xpGain} XP`);
        } else {
          setFeedback({ ok: false, text: res.feedback || 'Проверь требования задачи и попробуй снова.' });
        }
      } catch (e) {
        setFeedback({ ok: false, text: 'Ошибка соединения с ИИ-проверкой. Попробуй ещё раз.' });
      } finally {
        setChecking(false);
      }
    };

    const filteredCategories = useMemo(() => {
      return Object.keys(WEB_DATABASE).filter((cat) => {
        if (langFilter === 'all') return true;
        return CATEGORY_META[cat] && CATEGORY_META[cat].lang === langFilter;
      });
    }, [langFilter]);

    const searchMatches = useMemo(() => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return ALL_ITEMS.slice(0, 8);
      return ALL_ITEMS.filter((it) =>
        it.name.toLowerCase().includes(q) || it.short.toLowerCase().includes(q) || it.category.toLowerCase().includes(q)
      ).slice(0, 14);
    }, [searchQuery]);

    const currentIdx = ALL_ITEMS.findIndex((x) => x.name === selectedName);
    const prevItem = currentIdx > 0 ? ALL_ITEMS[currentIdx - 1] : null;
    const nextItem = currentIdx >= 0 && currentIdx < ALL_ITEMS.length - 1 ? ALL_ITEMS[currentIdx + 1] : null;

    const masteredCount = useMemo(() => {
      return Object.values(progress.mastery || {}).filter((v) => v >= REQUIRED_MASTERY).length;
    }, [progress.mastery]);

    const level = Math.floor((progress.xp || 0) / 300) + 1;
    const pctMastered = Math.round((masteredCount / ALL_ITEMS.length) * 100);

    const copyText = (txt, msg) => {
      navigator.clipboard && navigator.clipboard.writeText(txt).then(() => showToast(msg || 'Скопировано'));
    };

    const downloadSandboxHtml = () => {
      const htmlDoc = buildPreviewDoc(sandboxCode, 'export');
      const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'my-vs-school-site.html';
      a.click();
      showToast('Файл my-vs-school-site.html скачан');
    };

    const labPreviewSrc = useMemo(() => buildPreviewDoc(labCode, 'lab'), [labCode]);
    const practicePreviewSrc = useMemo(() => buildPreviewDoc(practiceCode, 'practice'), [practiceCode]);
    const sandboxPreviewSrc = useMemo(() => buildPreviewDoc(sandboxCode, 'sandbox'), [sandboxCode]);

    return React.createElement('div', { className: 'vss-root' },
      /* ===== 1. STUDIO HEADER ===== */
      React.createElement('header', { className: 'vss-header' },
        React.createElement('div', { className: 'vss-brand' },
          mode === 'docs' && React.createElement('button', {
            className: 'vss-btn',
            style: { padding: '7px 9px' },
            onClick: () => setSidebarOpen((v) => !v),
            title: 'Проводник команд'
          }, React.createElement(Icon, { name: 'menu', size: 15 })),
          React.createElement('div', { className: 'vss-logo-badge' }, '</>'),
          React.createElement('div', { className: 'vss-brand-text' },
            React.createElement('div', { className: 'vss-brand-title' },
              'VS School',
              React.createElement('span', { className: 'vss-cursor-dot' })
            ),
            React.createElement('div', { className: 'vss-brand-sub' }, t.sub)
          )
        ),

        /* Mode Switcher */
        React.createElement('nav', { className: 'vss-modes' },
          React.createElement('button', {
            className: 'vss-mode-btn' + (mode === 'docs' ? ' active' : ''),
            onClick: () => setMode('docs')
          }, React.createElement(Icon, { name: 'book', size: 14 }), t.tabDocs),
          React.createElement('button', {
            className: 'vss-mode-btn' + (mode === 'practice' ? ' active' : ''),
            onClick: () => setMode('practice')
          }, React.createElement(Icon, { name: 'target', size: 14 }), t.tabPractice),
          React.createElement('button', {
            className: 'vss-mode-btn' + (mode === 'sandbox' ? ' active' : ''),
            onClick: () => setMode('sandbox')
          }, React.createElement(Icon, { name: 'code', size: 14 }), t.tabSandbox)
        ),

        /* Command Bar Search + AI Magic */
        React.createElement('div', { className: 'vss-cmd-wrap' },
          React.createElement('div', { className: 'vss-cmd-box' },
            React.createElement(Icon, { name: 'search', size: 14, style: { color: 'var(--vss-text-dim)' } }),
            React.createElement('input', {
              className: 'vss-cmd-input',
              value: searchQuery,
              placeholder: t.searchPh,
              onFocus: () => setSearchFocused(true),
              onBlur: () => setTimeout(() => setSearchFocused(false), 180),
              onChange: (e) => setSearchQuery(e.target.value),
              onKeyDown: (e) => {
                if (e.key === 'Enter' && searchQuery.trim()) {
                  setMode('docs');
                  loadCommand(searchQuery.trim());
                }
              }
            }),
            React.createElement('button', {
              className: 'vss-ai-pill-btn',
              onClick: () => {
                const q = searchQuery.trim() || selectedName;
                setMode('docs');
                loadCommand(q);
              }
            }, React.createElement(Icon, { name: 'spark', size: 12 }), t.aiMagic)
          ),
          searchFocused && React.createElement('div', { className: 'vss-cmd-dropdown' },
            searchMatches.map((item) =>
              React.createElement('button', {
                key: item.name,
                className: 'vss-cmd-item',
                onMouseDown: () => { setMode('docs'); setSearchQuery(''); loadCommand(item.name); }
              },
                React.createElement('div', { style: { minWidth: 0 } },
                  React.createElement('div', { className: 'vss-cmd-item-name' }, item.name),
                  React.createElement('div', { className: 'vss-cmd-item-short' }, item.short)
                ),
                React.createElement('span', { className: 'vss-tech-badge ' + item.lang }, item.lang)
              )
            ),
            searchQuery.trim() && React.createElement('button', {
              className: 'vss-cmd-item',
              style: { borderTop: '1px solid var(--vss-border)', marginTop: 4, paddingTop: 10 },
              onMouseDown: () => { setMode('docs'); loadCommand(searchQuery.trim()); }
            },
              React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, color: 'var(--vss-accent)', fontWeight: 700, fontSize: 12.5 } },
                React.createElement(Icon, { name: 'spark', size: 14 }),
                `Спросить ИИ про «${searchQuery.trim()}»`
              )
            )
          )
        ),

        /* Right Controls */
        React.createElement('div', { className: 'vss-header-right' },
          React.createElement('button', {
            className: 'vss-prog-chip',
            onClick: () => setDrawerOpen(true)
          },
            React.createElement(Icon, { name: 'trophy', size: 14, style: { color: 'var(--vss-accent)' } }),
            React.createElement('span', null, `${masteredCount}/${ALL_ITEMS.length}`),
            React.createElement('span', { className: 'vss-xp-pill' }, `${progress.xp} XP`)
          ),
          React.createElement('div', { className: 'vss-lang-group' },
            ['ru', 'en', 'uz'].map((l) =>
              React.createElement('button', {
                key: l,
                className: 'vss-lang-btn' + (uiLang === l ? ' active' : ''),
                onClick: () => setUiLang(l)
              }, l.toUpperCase())
            )
          )
        )
      ),

      /* ===== 2. ENCYCLOPEDIA 3-PANE WORKSPACE ===== */
      mode === 'docs' && React.createElement('div', { className: 'vss-body' },
        /* Pane 1: Explorer */
        React.createElement('aside', { className: 'vss-explorer' + (sidebarOpen ? '' : ' collapsed') },
          React.createElement('div', { className: 'vss-exp-top' },
            React.createElement('div', { className: 'vss-exp-filters' },
              [
                { id: 'all', label: t.all },
                { id: 'html', label: 'HTML' },
                { id: 'css', label: 'CSS' },
                { id: 'js', label: 'JS' }
              ].map((f) =>
                React.createElement('button', {
                  key: f.id,
                  className: 'vss-filter-pill' + (langFilter === f.id ? ' active' : ''),
                  onClick: () => setLangFilter(f.id)
                }, f.label)
              )
            )
          ),
          React.createElement('div', { className: 'vss-exp-tree' },
            filteredCategories.map((cat) => {
              const items = WEB_DATABASE[cat] || [];
              const meta = CATEGORY_META[cat] || { color: '#8b5cf6' };
              const isOpen = !!openCats[cat];
              return React.createElement('div', { key: cat },
                React.createElement('button', {
                  className: 'vss-cat-btn' + (isOpen ? ' open' : ''),
                  onClick: () => setOpenCats((p) => ({ ...p, [cat]: !p[cat] }))
                },
                  React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 } },
                    React.createElement('span', { className: 'vss-cat-dot', style: { background: meta.color } }),
                    React.createElement('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, cat)
                  ),
                  React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 5 } },
                    React.createElement('span', { className: 'vss-cat-count' }, items.length),
                    React.createElement(Icon, { name: isOpen ? 'chevDown' : 'chevRight', size: 13 })
                  )
                ),
                isOpen && React.createElement('div', { className: 'vss-cat-items' },
                  items.map(([name]) => {
                    const mVal = Number(progress.mastery[name] || 0);
                    const statusCls = mVal >= REQUIRED_MASTERY ? 'done' : (mVal > 0 ? 'wip' : '');
                    return React.createElement('button', {
                      key: name,
                      className: 'vss-item-btn' + (selectedName === name ? ' active' : ''),
                      onClick: () => loadCommand(name)
                    },
                      React.createElement('span', { className: 'vss-item-code' }, name),
                      React.createElement('span', { className: 'vss-status-dot ' + statusCls })
                    );
                  })
                )
              );
            })
          ),
          React.createElement('div', { className: 'vss-exp-footer' },
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 11.5, fontWeight: 700 } },
              React.createElement('span', { style: { color: 'var(--vss-text-muted)' } }, `${t.mastered}: ${masteredCount}/${ALL_ITEMS.length}`),
              React.createElement('span', { style: { color: 'var(--vss-accent)' } }, `${pctMastered}%`)
            ),
            React.createElement('div', { className: 'vss-mini-bar-track' },
              React.createElement('div', { className: 'vss-mini-bar-fill', style: { width: `${pctMastered}%` } })
            )
          )
        ),

        /* Pane 2 + Pane 3 Split */
        React.createElement('div', { className: 'vss-main-split' },
          /* Pane 2: Notebook Docs */
          React.createElement('section', { className: 'vss-docs-pane' },
            loadingLesson ? React.createElement('div', { className: 'vss-loader' },
              React.createElement('div', { className: 'vss-spinner' }),
              React.createElement('div', { style: { fontWeight: 700, fontSize: 13.5 } }, t.loadingLesson)
            ) : currentLesson && React.createElement(React.Fragment, null,
              React.createElement('div', { className: 'vss-doc-banner' },
                React.createElement('div', { className: 'vss-doc-top-row' },
                  React.createElement('span', { className: 'vss-tech-badge ' + (currentLesson.lang || 'html') }, (currentLesson.lang || 'html').toUpperCase()),
                  React.createElement('span', { style: { fontSize: 11.5, fontWeight: 700, color: 'var(--vss-text-muted)' } },
                    `${t.mastered}: ${Number(progress.mastery[currentLesson.name] || 0)} / ${REQUIRED_MASTERY}`
                  )
                ),
                React.createElement('h2', { className: 'vss-doc-title' }, currentLesson.name),
                React.createElement('div', { className: 'vss-doc-en' }, currentLesson.enName || ''),
                React.createElement('div', { className: 'vss-doc-actions' },
                  React.createElement('button', {
                    className: 'vss-btn vss-btn-primary',
                    onClick: () => setMode('practice')
                  }, React.createElement(Icon, { name: 'target', size: 14 }), t.toPractice),
                  React.createElement('button', {
                    className: 'vss-btn',
                    onClick: () => copyText(`${currentLesson.name}\n${currentLesson.notebookDefinition}\n\nСинтаксис:\n${currentLesson.syntax}\n\nПравило: ${currentLesson.keyRule}`, 'Конспект скопирован')
                  }, React.createElement(Icon, { name: 'copy', size: 14 }), t.copyDef)
                )
              ),

              /* Full Definition */
              React.createElement('div', { className: 'vss-section' },
                React.createElement('div', { className: 'vss-sec-head' },
                  React.createElement('div', { className: 'vss-sec-title' }, React.createElement(Icon, { name: 'book', size: 14 }), t.defTitle)
                ),
                React.createElement('p', { className: 'vss-def-text' }, currentLesson.notebookDefinition)
              ),

              /* Syntax */
              React.createElement('div', { className: 'vss-section' },
                React.createElement('div', { className: 'vss-sec-head' },
                  React.createElement('div', { className: 'vss-sec-title' }, React.createElement(Icon, { name: 'code', size: 14 }), t.syntaxTitle),
                  React.createElement('button', {
                    className: 'vss-btn',
                    style: { padding: '5px 10px', fontSize: 11 },
                    onClick: () => copyText(currentLesson.syntax, 'Синтаксис скопирован')
                  }, React.createElement(Icon, { name: 'copy', size: 12 }), 'Copy')
                ),
                React.createElement('pre', {
                  className: 'vss-syntax-pre',
                  dangerouslySetInnerHTML: { __html: highlightCode(currentLesson.syntax || '', currentLesson.lang || 'html') }
                })
              ),

              /* Parameters */
              Array.isArray(currentLesson.parameters) && currentLesson.parameters.length > 0 && React.createElement('div', { className: 'vss-section' },
                React.createElement('div', { className: 'vss-sec-head' },
                  React.createElement('div', { className: 'vss-sec-title' }, t.paramsTitle)
                ),
                React.createElement('div', { className: 'vss-param-list' },
                  currentLesson.parameters.map((p, idx) =>
                    React.createElement('div', { key: idx, className: 'vss-param-row' },
                      React.createElement('div', { className: 'vss-param-head' },
                        React.createElement('span', { className: 'vss-param-name' }, p.name),
                        p.type && React.createElement('span', { className: 'vss-param-type' }, p.type)
                      ),
                      React.createElement('div', { className: 'vss-param-desc' }, p.desc)
                    )
                  )
                )
              ),

              /* Key Rule */
              currentLesson.keyRule && React.createElement('div', { className: 'vss-rule-box' },
                React.createElement('div', { className: 'vss-sec-title', style: { marginBottom: 6 } },
                  React.createElement(Icon, { name: 'bulb', size: 14 }), t.ruleTitle
                ),
                React.createElement('p', { className: 'vss-def-text', style: { fontSize: 13.5 } }, currentLesson.keyRule)
              ),

              /* Common Mistakes */
              currentLesson.commonMistakes && React.createElement('div', { className: 'vss-mistake-box' },
                React.createElement('div', { className: 'vss-sec-title', style: { marginBottom: 6, color: 'var(--vss-rose)' } }, t.mistakeTitle),
                React.createElement('p', { className: 'vss-def-text', style: { fontSize: 13.5 } }, currentLesson.commonMistakes)
              ),

              /* Prev / Next Navigation */
              React.createElement('div', { className: 'vss-doc-nav' },
                React.createElement('button', {
                  className: 'vss-btn',
                  disabled: !prevItem,
                  onClick: () => prevItem && loadCommand(prevItem.name)
                }, React.createElement(Icon, { name: 'arrowLeft', size: 14 }), prevItem ? prevItem.name : t.prev),
                React.createElement('button', {
                  className: 'vss-btn vss-btn-primary',
                  disabled: !nextItem,
                  onClick: () => nextItem && loadCommand(nextItem.name)
                }, nextItem ? nextItem.name : t.next, React.createElement(Icon, { name: 'arrowRight', size: 14 }))
              )
            )
          ),

          /* Pane 3: Live Mini-Lab */
          React.createElement('section', { className: 'vss-lab-pane' },
            React.createElement('div', { className: 'vss-lab-bar' },
              React.createElement('div', { className: 'vss-file-tabs' },
                LANG_TABS.map((tb) =>
                  React.createElement('button', {
                    key: tb.id,
                    className: 'vss-file-tab' + (labTab === tb.id ? ' active' : ''),
                    onClick: () => setLabTab(tb.id)
                  },
                    React.createElement('span', { className: 'vss-cat-dot', style: { background: tb.color } }),
                    tb.label
                  )
                )
              ),
              React.createElement('div', { style: { display: 'flex', gap: 6 } },
                React.createElement('button', {
                  className: 'vss-btn',
                  style: { padding: '5px 9px', fontSize: 11.5 },
                  onClick: () => {
                    if (currentLesson && currentLesson.demoCode) {
                      setLabCode({ ...currentLesson.demoCode });
                      setLabLogs([]);
                    }
                  }
                }, React.createElement(Icon, { name: 'refresh', size: 12 }), t.resetLab),
                React.createElement('button', {
                  className: 'vss-btn',
                  style: { padding: '5px 9px', fontSize: 11.5 },
                  onClick: () => { setSandboxCode({ ...labCode }); setMode('sandbox'); showToast('Код перенесён в «Мой сайт»'); }
                }, t.openSandbox)
              )
            ),
            React.createElement('div', { className: 'vss-lab-stack' },
              React.createElement(CodeEditor, {
                value: labCode[labTab] || '',
                lang: labTab,
                onChange: (val) => setLabCode((p) => ({ ...p, [labTab]: val }))
              }),
              React.createElement('div', { className: 'vss-preview-shell' },
                React.createElement('div', { className: 'vss-browser-bar' },
                  React.createElement('div', { className: 'vss-browser-dots' },
                    React.createElement('span'), React.createElement('span'), React.createElement('span')
                  ),
                  React.createElement('div', { className: 'vss-browser-url' }, `live://vs-school/${selectedName}`),
                  React.createElement('span', { style: { fontSize: 10.5, color: 'var(--vss-mint)', fontWeight: 700 } }, 'LIVE')
                ),
                React.createElement('iframe', {
                  className: 'vss-iframe',
                  srcDoc: labPreviewSrc,
                  sandbox: 'allow-scripts allow-modals',
                  referrerPolicy: 'no-referrer',
                  title: 'Live Mini-Lab'
                }),
                labLogs.length > 0 && React.createElement('div', { className: 'vss-console' },
                  React.createElement('div', { className: 'vss-console-head' },
                    React.createElement('span', null, t.consoleTitle),
                    React.createElement('button', {
                      style: { background: 'none', border: 0, color: '#94a3b8', cursor: 'pointer', fontSize: 10.5 },
                      onClick: () => setLabLogs([])
                    }, t.clearConsole)
                  ),
                  labLogs.map((l) => React.createElement('div', { key: l.id, className: 'vss-console-line ' + l.kind }, '> ' + l.text))
                )
              )
            )
          )
        )
      ),

      /* ===== 3. PRACTICE ARENA MODE ===== */
      mode === 'practice' && React.createElement('div', { className: 'vss-arena' },
        React.createElement('div', { className: 'vss-task-card' },
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 } },
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 10 } },
              React.createElement('span', { className: 'vss-tech-badge ' + (currentLesson?.lang || 'html') }, currentLesson?.name || selectedName),
              React.createElement('h3', { style: { margin: 0, fontSize: 16, fontWeight: 800 } }, currentLesson?.task?.title || 'Практическое задание')
            ),
            React.createElement('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
              React.createElement('button', {
                className: 'vss-btn',
                onClick: () => setMode('docs')
              }, React.createElement(Icon, { name: 'book', size: 13 }), t.tabDocs),
              React.createElement('button', {
                className: 'vss-btn',
                onClick: () => setHintLevel((h) => Math.min(3, h + 1))
              }, React.createElement(Icon, { name: 'bulb', size: 13 }), `${t.hintBtn} (${hintLevel}/3)`),
              React.createElement('button', {
                className: 'vss-btn',
                onClick: () => loadCommand(selectedName, true)
              }, React.createElement(Icon, { name: 'refresh', size: 13 }), t.newTask),
              React.createElement('button', {
                className: 'vss-btn vss-btn-primary',
                disabled: checking,
                onClick: handleCheckSolution
              }, React.createElement(Icon, { name: 'check', size: 14 }), checking ? t.checking : t.checkBtn)
            )
          ),
          React.createElement('p', { className: 'vss-def-text', style: { fontSize: 13.5 } }, currentLesson?.task?.description || ''),
          hintLevel > 0 && currentLesson?.task?.hints && React.createElement('div', { className: 'vss-hint-box' },
            currentLesson.task.hints[Math.min(hintLevel - 1, currentLesson.task.hints.length - 1)]
          ),
          feedback && React.createElement('div', { className: 'vss-feedback ' + (feedback.ok ? 'ok' : 'err') }, feedback.text)
        ),
        React.createElement('div', { className: 'vss-lab-pane', style: { flex: 1, margin: '0 18px 18px', borderRadius: 16, border: '1px solid var(--vss-border)' } },
          React.createElement('div', { className: 'vss-lab-bar' },
            React.createElement('div', { className: 'vss-file-tabs' },
              LANG_TABS.map((tb) =>
                React.createElement('button', {
                  key: tb.id,
                  className: 'vss-file-tab' + (practiceTab === tb.id ? ' active' : ''),
                  onClick: () => setPracticeTab(tb.id)
                }, React.createElement('span', { className: 'vss-cat-dot', style: { background: tb.color } }), tb.label)
              )
            ),
            nextItem && React.createElement('button', {
              className: 'vss-btn',
              style: { padding: '5px 10px', fontSize: 11.5 },
              onClick: () => loadCommand(nextItem.name)
            }, `${t.next}: ${nextItem.name}`, React.createElement(Icon, { name: 'arrowRight', size: 12 }))
          ),
          React.createElement('div', { className: 'vss-lab-stack side-by-side' },
            React.createElement(CodeEditor, {
              value: practiceCode[practiceTab] || '',
              lang: practiceTab,
              onChange: (val) => setPracticeCode((p) => ({ ...p, [practiceTab]: val }))
            }),
            React.createElement('div', { className: 'vss-preview-shell' },
              React.createElement('div', { className: 'vss-browser-bar' },
                React.createElement('div', { className: 'vss-browser-dots' }, React.createElement('span'), React.createElement('span'), React.createElement('span')),
                React.createElement('div', { className: 'vss-browser-url' }, 'practice://sandbox')
              ),
              React.createElement('iframe', {
                className: 'vss-iframe',
                srcDoc: practicePreviewSrc,
                sandbox: 'allow-scripts allow-modals',
                referrerPolicy: 'no-referrer',
                title: 'Practice Preview'
              }),
              practiceLogs.length > 0 && React.createElement('div', { className: 'vss-console' },
                React.createElement('div', { className: 'vss-console-head' },
                  React.createElement('span', null, t.consoleTitle),
                  React.createElement('button', { style: { background: 'none', border: 0, color: '#94a3b8', cursor: 'pointer', fontSize: 10.5 }, onClick: () => setPracticeLogs([]) }, t.clearConsole)
                ),
                practiceLogs.map((l) => React.createElement('div', { key: l.id, className: 'vss-console-line ' + l.kind }, '> ' + l.text))
              )
            )
          )
        )
      ),

      /* ===== 4. FREE SANDBOX ("МОЙ САЙТ") ===== */
      mode === 'sandbox' && React.createElement('div', { className: 'vss-lab-pane', style: { flex: 1 } },
        React.createElement('div', { className: 'vss-lab-bar' },
          React.createElement('div', { className: 'vss-file-tabs' },
            LANG_TABS.map((tb) =>
              React.createElement('button', {
                key: tb.id,
                className: 'vss-file-tab' + (sandboxTab === tb.id ? ' active' : ''),
                onClick: () => setSandboxTab(tb.id)
              }, React.createElement('span', { className: 'vss-cat-dot', style: { background: tb.color } }), tb.label)
            )
          ),
          React.createElement('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
            React.createElement('button', {
              className: 'vss-btn',
              onClick: () => { setSandboxCode({ html: '<h1>Привет, мир!</h1>', css: 'body { font-family: system-ui; padding: 24px; background: #0f1020; color: #fff; }', js: '' }); setSandboxLogs([]); }
            }, t.clearSheet),
            React.createElement('button', {
              className: 'vss-btn vss-btn-primary',
              onClick: downloadSandboxHtml
            }, React.createElement(Icon, { name: 'download', size: 13 }), t.downloadHtml)
          )
        ),
        React.createElement('div', { className: 'vss-lab-stack side-by-side' },
          React.createElement(CodeEditor, {
            value: sandboxCode[sandboxTab] || '',
            lang: sandboxTab,
            onChange: (val) => setSandboxCode((p) => ({ ...p, [sandboxTab]: val }))
          }),
          React.createElement('div', { className: 'vss-preview-shell' },
            React.createElement('div', { className: 'vss-browser-bar' },
              React.createElement('div', { className: 'vss-browser-dots' }, React.createElement('span'), React.createElement('span'), React.createElement('span')),
              React.createElement('div', { className: 'vss-browser-url' }, 'my-site://index.html')
            ),
            React.createElement('iframe', {
              className: 'vss-iframe',
              srcDoc: sandboxPreviewSrc,
              sandbox: 'allow-scripts allow-modals',
              referrerPolicy: 'no-referrer',
              title: 'Sandbox Preview'
            }),
            sandboxLogs.length > 0 && React.createElement('div', { className: 'vss-console' },
              React.createElement('div', { className: 'vss-console-head' },
                React.createElement('span', null, t.consoleTitle),
                React.createElement('button', { style: { background: 'none', border: 0, color: '#94a3b8', cursor: 'pointer', fontSize: 10.5 }, onClick: () => setSandboxLogs([]) }, t.clearConsole)
              ),
              sandboxLogs.map((l) => React.createElement('div', { key: l.id, className: 'vss-console-line ' + l.kind }, '> ' + l.text))
            )
          )
        )
      ),

      /* ===== PROGRESS DRAWER ===== */
      drawerOpen && React.createElement('div', { className: 'vss-drawer-backdrop', onClick: () => setDrawerOpen(false) },
        React.createElement('div', { className: 'vss-drawer', onClick: (e) => e.stopPropagation() },
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
            React.createElement('h3', { style: { margin: 0, fontSize: 17, fontWeight: 800 } }, t.progressTitle),
            React.createElement('button', { className: 'vss-btn', style: { padding: 6 }, onClick: () => setDrawerOpen(false) },
              React.createElement(Icon, { name: 'x', size: 15 })
            )
          ),
          React.createElement('div', { className: 'vss-stat-grid' },
            React.createElement('div', { className: 'vss-stat-card' },
              React.createElement('div', { className: 'vss-stat-label' }, t.level),
              React.createElement('div', { className: 'vss-stat-val', style: { color: 'var(--vss-accent)' } }, level)
            ),
            React.createElement('div', { className: 'vss-stat-card' },
              React.createElement('div', { className: 'vss-stat-label' }, 'XP'),
              React.createElement('div', { className: 'vss-stat-val' }, progress.xp)
            ),
            React.createElement('div', { className: 'vss-stat-card' },
              React.createElement('div', { className: 'vss-stat-label' }, t.mastered),
              React.createElement('div', { className: 'vss-stat-val', style: { color: 'var(--vss-mint)' } }, `${masteredCount}/${ALL_ITEMS.length}`)
            ),
            React.createElement('div', { className: 'vss-stat-card' },
              React.createElement('div', { className: 'vss-stat-label' }, t.streak),
              React.createElement('div', { className: 'vss-stat-val' }, progress.streak)
            )
          ),
          React.createElement('div', { className: 'vss-section' },
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700 } },
              React.createElement('span', null, 'Общий охват базы'),
              React.createElement('span', { style: { color: 'var(--vss-accent)' } }, `${pctMastered}%`)
            ),
            React.createElement('div', { className: 'vss-mini-bar-track', style: { height: 9 } },
              React.createElement('div', { className: 'vss-mini-bar-fill', style: { width: `${pctMastered}%` } })
            )
          )
        )
      ),

      /* Toast */
      toast && React.createElement('div', { className: 'vss-toast', role: 'status' },
        React.createElement(Icon, { name: 'check', size: 15, style: { color: 'var(--vss-mint)' } }),
        toast
      )
    );
  };

  Object.assign(window, { CodePlayground });
})();
