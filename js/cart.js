/* ============================================================
   Эко-маркет — корзина: полный цикл учебного магазина
   - состав корзины хранится в localStorage (ecomart-cart-v1);
   - пересчёт строк и итогов при изменении количества;
   - удаление позиции и очистка корзины без перезагрузки;
   - оформление заказа: проверка полей, экран подтверждения
     с номером заказа, очистка корзины после отправки.
   Логика доставки — как в макете: 199 ₽, бесплатно от 1 500 ₽.
   ============================================================ */
(function () {
  'use strict';

  var E = window.Ecomart;
  if (!E) return;

  var cardBox = document.querySelector('.cart-card');
  if (!cardBox) return;   // скрипт нужен только на странице корзины

  var FREE_FROM = 1500;       // бесплатная доставка от этой суммы, ₽
  var DELIVERY_PRICE = 199;   // otherwise стоимость доставки, ₽

  /* ---------- Демонстрационный набор при первом открытии ----------
     Совпадает с исходным макетом корзины: 3 позиции, 4 шт, 878 ₽. */
  var SEED = [
    { id: 'em-001', name: 'Овсяное молоко «Луговое»',
      price: 189, img: 'img/ovsyanoe-moloko.png',
      alt: 'Овсяное молоко «Луговое» в картонной упаковке 1 л', qty: 1 },
    { id: 'em-002', name: 'Эко-гель для посуды «Чистый»',
      price: 245, img: 'img/eco-gel-posuda.png',
      alt: 'Эко-гель для посуды «Чистый» с апельсиновым ароматом, 500 мл', qty: 2 },
    { id: 'em-005', name: 'Гречневая крупа, 900 г',
      price: 199, img: 'img/grechnevaya-krupa.png',
      alt: 'Пачка гречневой крупы 900 г в крафт-упаковке', qty: 1 }
  ];

  if (E.storageGet(E.CartStore.KEY) === null) {
    E.CartStore.write(SEED);
  }

  /* ---------- Элементы страницы ---------- */
  var summary = {
    root: document.querySelector('.cart-summary'),
    count: document.getElementById('cart-count-goods'),
    goods: document.getElementById('cart-goods-sum'),
    delivery: document.getElementById('cart-delivery'),
    left: document.getElementById('cart-left'),
    progress: document.getElementById('cart-progress'),
    progressWrap: document.querySelector('.delivery-progress'),
    total: document.getElementById('cart-total'),
    orderBtn: document.querySelector('.order-submit .btn'),
    mobileSum: document.querySelector('.mobile-total-bar .sum-value')
  };

  var form = document.getElementById('order-form');
  var steps = Array.prototype.slice.call(document.querySelectorAll('.cart-step'));
  var emptyBox = document.getElementById('cart-empty');
  var successBox = document.getElementById('order-success');
  var successNumber = document.getElementById('order-number');
  var successList = document.getElementById('order-success-list');
  var mobileBar = document.querySelector('.mobile-total-bar');

  var mode = 'cart';   // cart | empty | success

  /* ---------- Расчёты ---------- */
  function totals() {
    var items = E.CartStore.read();
    var count = 0;
    var goods = 0;
    items.forEach(function (item) {
      var qty = parseInt(item.qty, 10) || 0;
      count += qty;
      goods += (parseFloat(item.price) || 0) * qty;
    });
    var delivery = (goods >= FREE_FROM || goods === 0) ? 0 : DELIVERY_PRICE;
    var left = Math.max(0, FREE_FROM - goods);
    return { count: count, goods: goods, delivery: delivery, left: left, total: goods + delivery };
  }

  /* ---------- Строки корзины ---------- */
  function renderRows() {
    var items = E.CartStore.read();

    cardBox.querySelectorAll('.cart-row').forEach(function (row) { row.remove(); });

    var clearRow = cardBox.querySelector('.cart-clear');
    items.forEach(function (item) {
      var row = document.createElement('div');
      row.className = 'cart-row';
      row.setAttribute('data-id', item.id);
      row.setAttribute('data-price', item.price);

      var img = document.createElement('img');
      img.src = item.img;
      img.alt = item.alt || item.name;
      img.width = 800;
      img.height = 800;
      img.loading = 'lazy';
      row.appendChild(img);

      var info = document.createElement('div');
      var name = document.createElement('p');
      name.className = 'cart-item-name';
      var link = document.createElement('a');
      link.href = 'product.html';
      link.textContent = item.name;
      name.appendChild(link);
      var unit = document.createElement('p');
      unit.className = 'cart-item-price';
      unit.textContent = E.rub(item.price) + ' / шт';
      info.appendChild(name);
      info.appendChild(unit);
      row.appendChild(info);

      var stepper = document.createElement('div');
      stepper.className = 'qty-stepper';
      stepper.setAttribute('aria-label', 'Количество товара');
      var minus = document.createElement('button');
      minus.type = 'button';
      minus.setAttribute('aria-label', 'Уменьшить количество');
      minus.textContent = '−';
      var out = document.createElement('output');
      out.textContent = item.qty;
      var plus = document.createElement('button');
      plus.type = 'button';
      plus.setAttribute('aria-label', 'Увеличить количество');
      plus.textContent = '+';
      stepper.appendChild(minus);
      stepper.appendChild(out);
      stepper.appendChild(plus);
      row.appendChild(stepper);

      var total = document.createElement('span');
      total.className = 'cart-row-total';
      total.textContent = E.rub(item.price * item.qty);
      row.appendChild(total);

      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'remove-link';
      remove.textContent = 'Удалить';
      row.appendChild(remove);

      cardBox.insertBefore(row, clearRow);
    });
  }

  /* ---------- Итоги ---------- */
  function updateSummary() {
    var t = totals();

    if (summary.count) summary.count.textContent = t.count;
    if (summary.goods) summary.goods.textContent = E.rub(t.goods);
    if (summary.delivery) {
      summary.delivery.textContent = t.delivery === 0 ? 'бесплатно' : E.rub(t.delivery);
    }
    if (summary.left) {
      summary.left.textContent = t.left > 0
        ? 'До бесплатной доставки осталось ' + E.rub(t.left)
        : 'Доставка бесплатная';
    }
    if (summary.progress) {
      summary.progress.style.width = Math.min(100, (t.goods / FREE_FROM) * 100) + '%';
    }
    if (summary.progressWrap) {
      summary.progressWrap.setAttribute('aria-label',
        'До бесплатной доставки: ' + t.goods + ' из 1 500 рублей');
    }
    if (summary.total) summary.total.textContent = 'К оплате: ' + E.rub(t.total);
    if (summary.orderBtn) {
      summary.orderBtn.textContent = 'Оформить заказ · ' + E.rub(t.total);
    }
    if (summary.mobileSum) summary.mobileSum.textContent = E.rub(t.total);
  }

  /* ---------- Режимы: корзина / пусто / заказ оформлен ---------- */
  function setStep(index) {
    steps.forEach(function (step, i) {
      step.classList.toggle('active', i === index);
    });
  }

  function setMode(next) {
    mode = next;

    var showCart = mode === 'cart';
    [cardBox, summary.root, form, mobileBar].forEach(function (el) {
      if (el) el.hidden = !showCart;
    });

    if (emptyBox) emptyBox.hidden = mode !== 'empty';
    if (successBox) successBox.hidden = mode !== 'success';

    // Шапка-«шаги» видна в корзине и на экране подтверждения
    var stepsVisible = mode !== 'empty';
    steps.forEach(function (step) {
      step.parentElement && (step.parentElement.hidden = !stepsVisible);
    });
    if (mode === 'success') setStep(2);        // «Подтверждение»
    else if (mode === 'cart') setStep(0);      // «Корзина»
  }

  /* ---------- Полный перерендер ---------- */
  function render() {
    var items = E.CartStore.read();
    renderRows();
    updateSummary();
    setMode(items.length ? (mode === 'success' ? 'success' : 'cart') : 'empty');
    E.updateCartBadge(false);
  }

  /* ---------- Действия со строками (делегирование) ---------- */
  cardBox.addEventListener('click', function (e) {
    var button = e.target.closest ? e.target.closest('button') : null;
    if (!button) return;

    var row = button.closest('.cart-row');
    if (!row) return;

    var id = row.getAttribute('data-id');
    var items = E.CartStore.read();
    var item = null;
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id) { item = items[i]; break; }
    }
    if (!item) return;

    if (button.classList.contains('remove-link')) {
      E.CartStore.remove(id);
      render();
      return;
    }

    if (button.parentElement && button.parentElement.classList.contains('qty-stepper')) {
      var isPlus = button.textContent.indexOf('+') !== -1;
      item.qty = isPlus
        ? (parseInt(item.qty, 10) || 0) + 1
        : Math.max(1, (parseInt(item.qty, 10) || 1) - 1);
      E.CartStore.write(items);
      render();
    }
  });

  var clearButton = cardBox.querySelector('.cart-clear button');
  if (clearButton) {
    clearButton.addEventListener('click', function () {
      E.CartStore.clear();
      render();
    });
  }

  /* ---------- Оформление заказа ---------- */
  // Адрес обязателен только для доставки курьером
  var addressInput = form ? form.querySelector('#of-address') : null;

  function syncAddressRequired() {
    if (!form || !addressInput) return;
    var checked = form.querySelector('input[name="delivery"]:checked');
    addressInput.required = !checked || checked.value === 'courier';
  }

  if (form) {
    form.querySelectorAll('input[name="delivery"]').forEach(function (radio) {
      radio.addEventListener('change', syncAddressRequired);
    });
    syncAddressRequired();
  }

  function addSuccessLine(text) {
    var li = document.createElement('li');
    li.textContent = text;
    successList.appendChild(li);
  }

  function showSuccess() {
    var t = totals();
    var items = E.CartStore.read();
    var data = new FormData(form);

    var name = (data.get('name') || '').toString().trim();
    var phone = (data.get('phone') || '').toString().trim();
    var email = (data.get('email') || '').toString().trim();
    var address = (data.get('address') || '').toString().trim();
    var when = (data.get('date') || '').toString().trim();
    var deliveryLabel = form.querySelector('input[name="delivery"]:checked').value === 'pickup'
      ? 'Самовывоз из пункта выдачи'
      : 'Курьером к удобному времени';
    var paymentLabel = form.querySelector('input[name="payment"]:checked').value === 'on-receive'
      ? 'При получении заказа'
      : 'Онлайн-оплата картой';

    if (successNumber) {
      successNumber.textContent = 'EM-' + (1000 + Math.floor(Math.random() * 9000));
    }
    if (successList) {
      successList.textContent = '';
      addSuccessLine('Получатель: ' + name + ', ' + phone);
      if (email) addSuccessLine('E-mail: ' + email);
      var deliveryLine = 'Доставка: ' + deliveryLabel;
      if (address) deliveryLine += ', ' + address;
      if (when) deliveryLine += ', ' + when;
      addSuccessLine(deliveryLine);
      addSuccessLine('Оплата: ' + paymentLabel);
      addSuccessLine('В заказе: ' + t.count + ' ' +
        E.plural(t.count, 'товар', 'товара', 'товаров') + ' на ' + E.rub(t.goods) +
        (t.delivery === 0 ? ', доставка бесплатная' : ', доставка ' + E.rub(t.delivery)));
    }

    setMode('success');

    // Корзина очищается — заказ «передан в обработку»
    E.CartStore.clear();
    E.updateCartBadge(false);

    window.scrollTo(0, 0);
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!E.CartStore.read().length) return;   // страховка от пустого заказа
      showSuccess();
    });
  }

  /* ---------- Старт ---------- */
  render();
})();
