/* ============================================================
   Эко-маркет — каталог: фильтрация, сортировка и поиск
   Работает с data-атрибутами карточек:
     data-name, data-category, data-price, data-badges,
     data-certs, data-popular, data-new
   Логика отбора (всё одновременно, «И»):
     - категория (радиокнопки);
     - эко-маркировка (чипы: отмеченные остаются в выдаче,
       если не отмечен ни один чип — ограничения нет);
     - диапазон цены (пустое поле = без ограничения);
     - сертификация (хотя бы один выбранный документ);
     - поиск по названию без учёта регистра.
   ============================================================ */
(function () {
  'use strict';

  var E = window.Ecomart;
  if (!E) return;

  var grid = document.querySelector('.catalog-content .products-grid');
  if (!grid) return;   // скрипт нужен только на странице каталога

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.product-card'));

  var foundLine = document.querySelector('.found-line');
  var emptyBox = document.getElementById('catalog-empty');
  var emptyReset = document.getElementById('empty-reset');
  var resetButton = document.getElementById('filters-reset');
  var searchInput = document.getElementById('catalog-search');
  var sortSelect = document.getElementById('sort');
  var pagination = document.querySelector('.pagination');
  var categoryInputs = Array.prototype.slice.call(document.querySelectorAll('input[name="category"]'));
  var certInputs = Array.prototype.slice.call(document.querySelectorAll('input[name="cert"]'));
  var chipButtons = Array.prototype.slice.call(document.querySelectorAll('.chips .chip'));
  var priceInputs = Array.prototype.slice.call(document.querySelectorAll('.price-inputs input'));

  var SORTS = ['popular', 'price-asc', 'price-desc', 'new'];   // порядок опций <select>

  // Заводские значения контролов (из разметки) — к ним возвращает «Сбросить»
  var defaults = {
    category: (document.querySelector('input[name="category"]:checked') || {}).value || 'Все категории',
    chips: chipButtons.map(function (chip) { return chip.classList.contains('on'); }),
    min: priceInputs[0] ? priceInputs[0].value : '',
    max: priceInputs[1] ? priceInputs[1].value : '',
    sortIndex: sortSelect ? sortSelect.selectedIndex : 0
  };

  var state = {
    category: defaults.category,
    badges: {},
    min: null,
    max: null,
    certs: [],
    query: '',
    sort: SORTS[defaults.sortIndex]
  };
  chipButtons.forEach(function (chip) {
    state.badges[chip.getAttribute('data-badge')] = chip.classList.contains('on');
  });

  /* ---------- Чтение контролов в состояние ---------- */
  function readFilters() {
    var checkedCategory = document.querySelector('input[name="category"]:checked');
    state.category = checkedCategory ? checkedCategory.value : 'Все категории';

    certInputs.forEach(function (input) {
      if (input.checked && state.certs.indexOf(input.value) === -1) {
        state.certs.push(input.value);
      } else if (!input.checked && state.certs.indexOf(input.value) !== -1) {
        state.certs.splice(state.certs.indexOf(input.value), 1);
      }
    });

    state.min = parsePrice(priceInputs[0]);
    state.max = parsePrice(priceInputs[1]);
  }

  // Пустое или некорректное поле цены = граница не задана
  function parsePrice(input) {
    if (!input) return null;
    var value = parseFloat(String(input.value).replace(',', '.'));
    return isFinite(value) ? value : null;
  }

  /* ---------- Отбор и сортировка ---------- */
  function priceOf(card) {
    return parseFloat(card.getAttribute('data-price')) || 0;
  }

  function popularOf(card) {
    return parseInt(card.getAttribute('data-popular'), 10) || 0;
  }

  function passes(card) {
    // Категория
    if (state.category !== 'Все категории' &&
        card.getAttribute('data-category') !== state.category) return false;

    // Эко-маркировка: отмеченные чипы остаются в выдаче
    var onBadges = chipButtons
      .filter(function (chip) { return chip.classList.contains('on'); })
      .map(function (chip) { return chip.getAttribute('data-badge'); });
    if (onBadges.length) {
      var cardBadge = card.getAttribute('data-badges') || '';
      if (onBadges.indexOf(cardBadge) === -1) return false;
    }

    // Диапазон цены
    var price = priceOf(card);
    if (state.min !== null && price < state.min) return false;
    if (state.max !== null && price > state.max) return false;

    // Сертификация: достаточно любого из выбранных документов
    if (state.certs.length) {
      var cardCerts = (card.getAttribute('data-certs') || '').split(',');
      var hasAny = state.certs.some(function (cert) {
        return cardCerts.indexOf(cert) !== -1;
      });
      if (!hasAny) return false;
    }

    // Поиск по названию (без учёта регистра)
    var query = state.query.trim().toLowerCase();
    if (query) {
      var name = (card.getAttribute('data-name') || '').toLowerCase();
      if (name.indexOf(query) === -1) return false;
    }

    return true;
  }

  function sortCards(list) {
    list.sort(function (a, b) {
      switch (state.sort) {
        case 'price-asc':  return priceOf(a) - priceOf(b);
        case 'price-desc': return priceOf(b) - priceOf(a);
        case 'new':
          // Сначала новинки, внутри группы — по популярности
          var aNew = a.getAttribute('data-new') === '1' ? 0 : 1;
          var bNew = b.getAttribute('data-new') === '1' ? 0 : 1;
          return (aNew - bNew) || (popularOf(a) - popularOf(b));
        default:           return popularOf(a) - popularOf(b);   // «Сначала популярные»
      }
    });
    return list;
  }

  /* ---------- Показ результата ---------- */
  function apply() {
    readFilters();

    var list = sortCards(cards.filter(passes));

    // Неподходящие карточки скрываются, подходящие переставляются в нужном порядке
    cards.forEach(function (card) {
      card.hidden = list.indexOf(card) === -1;
    });
    list.forEach(function (card) { grid.appendChild(card); });

    var n = list.length;
    if (foundLine) {
      foundLine.textContent = 'Найдено ' + n + ' ' +
        E.plural(n, 'товар', 'товара', 'товаров') + ' · показано ' + n;
    }
    if (emptyBox) emptyBox.hidden = n > 0;
    grid.hidden = n === 0;
  }

  /* ---------- Сброс к заводским настройкам ---------- */
  function resetFilters() {
    categoryInputs.forEach(function (input) {
      input.checked = input.value === defaults.category;
    });
    certInputs.forEach(function (input) { input.checked = false; });
    chipButtons.forEach(function (chip, i) {
      chip.classList.toggle('on', defaults.chips[i]);
    });
    if (priceInputs[0]) priceInputs[0].value = defaults.min;
    if (priceInputs[1]) priceInputs[1].value = defaults.max;
    if (searchInput) searchInput.value = '';
    if (sortSelect) sortSelect.selectedIndex = defaults.sortIndex;

    state.query = '';
    state.sort = SORTS[defaults.sortIndex];
    apply();
  }

  /* ---------- События ---------- */
  categoryInputs.forEach(function (input) {
    input.addEventListener('change', apply);
  });

  certInputs.forEach(function (input) {
    input.addEventListener('change', apply);
  });

  chipButtons.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chip.classList.toggle('on');   // отметили / сняли маркировку
      apply();
    });
  });

  priceInputs.forEach(function (input) {
    input.addEventListener('input', apply);
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      state.query = searchInput.value;
      apply();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      state.sort = SORTS[sortSelect.selectedIndex] || 'popular';
      apply();
    });
  }

  if (resetButton) resetButton.addEventListener('click', resetFilters);
  if (emptyReset) emptyReset.addEventListener('click', resetFilters);

  /* ---------- Поисковая фраза из адресной строки (?search=...) ---------- */
  try {
    var urlQuery = new URLSearchParams(window.location.search);
    var initial = (urlQuery.get('search') || urlQuery.get('q') || '').trim();
    if (initial && searchInput) searchInput.value = initial;
  } catch (e) { /* старые браузеры — просто без подстановки */ }

  /* ---------- Старт ---------- */
  // Весь каталог (9 товаров) показывается на одной странице,
  // поэтому декоративная пагинация макета скрывается
  if (pagination) pagination.hidden = true;

  if (searchInput) state.query = searchInput.value;
  apply();
})();
