/* ============================================================
   Эко-маркет — общий скрипт всех страниц
   - Корзина: хранилище в localStorage + счётчик в шапке
   - Кнопки «В корзину» на карточках товаров
   - Степпер количества и подпись с ценой на карточке товара
   - Избранное, галерея и вкладки в карточке товара
   - Баннер-слайдер с автопрокруткой (перенос из однофайловой версии)
   - Форма обратной связи на странице «Контакты»
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Безопасный доступ к localStorage ---------- */
  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* приватный режим — игнорируем */ }
  }

  /* ---------- Форматирование ---------- */
  function rub(n) {
    return Math.round(n).toLocaleString('ru-RU').replace(/\u00A0/g, ' ') + ' ₽';
  }

  // Выбор формы слова: plural(2, 'товар', 'товара', 'товаров') → «товара»
  function plural(n, one, few, many) {
    var mod10 = n % 10;
    var mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  /* ---------- Корзина: хранилище ---------- */
  var CartStore = {
    KEY: 'ecomart-cart-v1',

    read: function () {
      try {
        var items = JSON.parse(storageGet(this.KEY) || '[]');
        return Array.isArray(items) ? items : [];
      } catch (e) { return []; }
    },

    write: function (items) {
      storageSet(this.KEY, JSON.stringify(items));
    },

    add: function (product, qty) {
      var items = this.read();
      var existing = null;
      for (var i = 0; i < items.length; i++) {
        if (items[i].id === product.id) { existing = items[i]; break; }
      }
      if (existing) {
        existing.qty = (parseInt(existing.qty, 10) || 0) + qty;
      } else {
        items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          img: product.img,
          qty: qty
        });
      }
      this.write(items);
    },

    remove: function (id) {
      var items = this.read().filter(function (item) { return item.id !== id; });
      this.write(items);
    },

    clear: function () {
      this.write([]);
    },

    // Сколько штук всего лежит в корзине
    count: function () {
      return this.read().reduce(function (sum, item) {
        return sum + (parseInt(item.qty, 10) || 0);
      }, 0);
    }
  };

  /* ---------- Счётчик корзины в шапке ---------- */
  function updateCartBadge(animate) {
    var badge = document.querySelector('.cart-count');
    var count = CartStore.count();

    if (badge) {
      badge.textContent = count;
      badge.hidden = count === 0;
      if (animate && count > 0) {
        badge.classList.remove('bump');
        void badge.offsetWidth;            // перезапуск анимации
        badge.classList.add('bump');
      }
    }

    var link = document.querySelector('.header-actions a[href="cart.html"]');
    if (link) {
      link.setAttribute('aria-label', count > 0
        ? 'Корзина, ' + count + ' ' + plural(count, 'товар', 'товара', 'товаров')
        : 'Корзина пуста');
    }
  }

  /* ---------- Кнопки «В корзину» ---------- */
  function syncBuyButtonLabel(buyRow) {
    var btn = buyRow.querySelector('[data-add-to-cart]');
    var out = buyRow.querySelector('output');
    var label = btn && btn.querySelector('.add-label');
    if (!btn || !out || !label || btn.classList.contains('is-added')) return;

    var price = parseFloat(btn.getAttribute('data-price')) || 0;
    var qty = parseInt(out.textContent, 10) || 1;
    label.textContent = 'В корзину · ' + rub(price * qty);
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-add-to-cart]') : null;
    if (!btn) return;

    e.preventDefault();

    // На карточке товара учитываем выбранное в степпере количество
    var qty = 1;
    var buyRow = btn.closest('.buy-row');
    if (buyRow) {
      var out = buyRow.querySelector('output');
      if (out) qty = Math.max(1, parseInt(out.textContent, 10) || 1);
    }

    CartStore.add({
      id: btn.getAttribute('data-id'),
      name: btn.getAttribute('data-name'),
      price: parseFloat(btn.getAttribute('data-price')) || 0,
      img: btn.getAttribute('data-img') || ''
    }, qty);

    updateCartBadge(true);

    // Короткий отклик на кнопке: «Добавлено ✓», потом исходная подпись
    var label = btn.querySelector('.add-label') || btn;
    if (!label.getAttribute('data-default-label')) {
      label.setAttribute('data-default-label', label.textContent);
    }
    label.textContent = 'Добавлено ✓';
    btn.classList.add('is-added');
    clearTimeout(btn._feedbackTimer);
    btn._feedbackTimer = setTimeout(function () {
      label.textContent = label.getAttribute('data-default-label');
      btn.classList.remove('is-added');
      if (buyRow) syncBuyButtonLabel(buyRow);
    }, 1200);
  });

  /* ---------- Степпер количества на карточке товара ---------- */
  // Степперы внутри строк корзины ведёт js/cart.js
  document.querySelectorAll('.buy-row .qty-stepper').forEach(function (stepper) {
    stepper.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('button') : null;
      if (!btn) return;

      var out = stepper.querySelector('output');
      if (!out) return;

      var current = parseInt(out.textContent, 10) || 1;
      var next = btn.textContent.indexOf('+') !== -1
        ? current + 1
        : Math.max(1, current - 1);
      out.textContent = next;

      var buyRow = stepper.closest('.buy-row');
      if (buyRow) syncBuyButtonLabel(buyRow);
    });
  });

  /* ---------- Избранное на карточке товара ---------- */
  var favBtn = document.querySelector('.fav-btn');
  if (favBtn) {
    var FAV_KEY = 'ecomart-fav-' + (favBtn.getAttribute('data-id') || 'product');

    var applyFav = function () {
      var on = storageGet(FAV_KEY) === '1';
      favBtn.classList.toggle('is-active', on);
      favBtn.textContent = on ? '♥' : '♡';
      favBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      favBtn.setAttribute('aria-label', on ? 'Убрать из избранного' : 'Добавить в избранное');
    };

    favBtn.addEventListener('click', function () {
      storageSet(FAV_KEY, storageGet(FAV_KEY) === '1' ? '0' : '1');
      applyFav();
    });

    applyFav();
  }

  /* ---------- Галерея товара: миниатюры меняют главное фото ---------- */
  /* ---------- Галерея товара: миниатюры-кнопки меняют главное фото ---------- */
  var thumbButtons = document.querySelectorAll('.gallery-thumbs button');
  var galleryMain = document.querySelector('.gallery-main img');
  thumbButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var img = btn.querySelector('img');
      if (!img || !galleryMain) return;
      galleryMain.src = img.getAttribute('src');
      galleryMain.alt = img.getAttribute('alt') || '';
      thumbButtons.forEach(function (other) {
        var otherImg = other.querySelector('img');
        if (otherImg) otherImg.classList.toggle('thumb-active', other === btn);
      });
    });
  });

  /* ---------- Вкладки описания товара: активная ссылка ---------- */
  var tabLinks = document.querySelectorAll('.tabs-nav a');
  tabLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      tabLinks.forEach(function (l) { l.classList.toggle('is-active', l === link); });
    });
  });

  /* ---------- Баннер-слайдер (перенос из однофайловой версии) ----------
     Элемент: рекламный слайдер на главной странице (3 слайда-акции).
     Действие пользователя: клик (или Enter с клавиатуры) по точке-
     переключателю внизу баннера. Скрипт сдвигает ленту слайдов,
     подсвечивает активную точку и управляет автопрокруткой. */
  var sliderTrack = document.querySelector('.banner-track');
  var sliderBox = document.querySelector('.banner-slider');
  var sliderDots = document.querySelectorAll('.banner-dots .dot');
  var sliderTimer = null;      // id таймера автопрокрутки
  var sliderHovered = false;   // курсор находится над слайдером
  var SLIDE_DELAY = 6000;      // пауза автопрокрутки между слайдами, мс

  // Показать слайд с номером index: сдвинуть ленту по оси X
  // и перенести подсветку на соответствующую точку-переключатель
  function goToSlide(index) {
    if (!sliderTrack || !sliderDots.length) return;

    if (index < 0) index = sliderDots.length - 1;   // зацикливание назад
    if (index >= sliderDots.length) index = 0;      // зацикливание вперёд

    sliderTrack.style.transform = 'translateX(' + (-100 * index) + '%)';

    sliderDots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === index);
      if (i === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  // Номер текущего слайда определяем по активной точке
  function currentSlide() {
    var index = 0;
    sliderDots.forEach(function (dot, i) {
      if (dot.classList.contains('is-active')) index = i;
    });
    return index;
  }

  function startAutoplay() {
    stopAutoplay();
    sliderTimer = setInterval(function () {
      goToSlide(currentSlide() + 1);   // следующий слайд по кругу
    }, SLIDE_DELAY);
  }

  function stopAutoplay() {
    if (sliderTimer) {
      clearInterval(sliderTimer);
      sliderTimer = null;
    }
  }

  if (sliderTrack && sliderDots.length) {
    // Клик по точке: показать слайд сразу и начать отсчёт заново
    sliderDots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        goToSlide(i);
        if (!sliderHovered) startAutoplay();
      });
    });

    // Автопрокрутка останавливается, пока пользователь навёл курсор
    // или перевёл фокус на слайдер клавиатурой (клавишей Tab)
    sliderBox.addEventListener('mouseenter', function () {
      sliderHovered = true;
      stopAutoplay();
    });
    sliderBox.addEventListener('mouseleave', function () {
      sliderHovered = false;
      startAutoplay();
    });
    sliderBox.addEventListener('focusin', stopAutoplay);
    sliderBox.addEventListener('focusout', startAutoplay);

    goToSlide(0);      // стартовое состояние: первый слайд активен
    startAutoplay();
  }

  /* ---------- Форма обратной связи (страница «Контакты») ---------- */
  var contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var email = contactForm.querySelector('#cf-email');
      var note = contactForm.querySelector('.note-line');
      var success = contactForm.querySelector('.form-success');

      if (!success) {
        success = document.createElement('p');
        success.className = 'form-success';
        contactForm.insertBefore(success, note);
      }

      var emailText = email && email.value
        ? ' — ответим на ' + email.value + ' в течение рабочего дня'
        : ' — ответим в течение рабочего дня';
      success.textContent = 'Сообщение отправлено' + emailText + '.';
      contactForm.reset();
    });
  }

  /* ---------- Старт ---------- */
  updateCartBadge(false);

  /* ---------- Наружу для страниц каталога и корзины ---------- */
  window.Ecomart = {
    CartStore: CartStore,
    rub: rub,
    plural: plural,
    storageGet: storageGet,
    storageSet: storageSet,
    updateCartBadge: updateCartBadge
  };
})();
