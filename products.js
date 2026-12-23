/* ============================================================
   Эко-маркет — каталог товаров (данные для страницы товара)
   Файл подключается только на product.html ПЕРЕД js/main.js:
   рендерер ниже заполняет страницу по параметру ?id=…
   Без параметра (или с неизвестным id) показывается первый товар.
   ============================================================ */
(function () {
  'use strict';

  var BADGES = {
    eco: { label: 'БИО', cls: 'badge-eco' },
    recycle: { label: 'Переработка', cls: 'badge-recycle' },
    vegan: { label: 'Веган', cls: 'badge-vegan' }
  };

  var CERT_SHORT = {
    'ЕС органик-сертификат': 'Сертификат ЕС',
    'ГОСТ Р': 'ГОСТ Р',
    'Vegan Society': 'Vegan Society'
  };

  var PRODUCTS = [
    {
      id: 'em-001',
      img: 'img/ovsyanoe-moloko.png',
      alt: 'Овсяное молоко «Луговое» в картонной упаковке 1 л',
      name: 'Овсяное молоко «Луговое»',
      article: 'EM-0001',
      category: 'Продукты питания',
      price: 189,
      oldPrice: 229,
      rating: 4.8,
      reviews: 124,
      badge: 'eco',
      certs: ['ЕС органик-сертификат', 'ГОСТ Р'],
      certCard: 'ЕС Эко, ГОСТ Р',
      composition: '12% овёс, вода',
      short: 'Натуральное овсяное молоко из отборного зерна. Без добавленного сахара, лактозы и консервантов. Подходит для веганов и людей с непереносимостью лактозы.',
      desc: [
        'Овсяное молоко «Луговое» производится из отборного овса, выращенного без использования пестицидов. Напиток имеет мягкий сливочный вкус и кремовую текстуру. Идеально подходит для кофе, каш, выпечки и употребления в чистом виде.',
        'Продукт не содержит лактозы, молочного белка, добавленного сахара и искусственных ароматизаторов. Подходит для веганского питания и людей с аллергией на молочные продукты.'
      ],
      tableCol: 'На 100 мл',
      table: [
        ['Энергетическая ценность', '45 ккал'],
        ['Белки', '1,2 г'],
        ['Жиры', '1,5 г'],
        ['Углеводы', '6,8 г'],
        ['Пищевые волокна', '0,9 г']
      ],
      reviewsList: [
        { name: 'Анна К.', date: '12 декабря 2026', stars: 5,
          text: 'Покупаю второй раз. Молоко не сворачивается в кофе, вкус мягкий, упаковка пришла целой.' },
        { name: 'Дмитрий П.', date: '3 декабря 2026', stars: 4,
          text: 'Хороший состав, всё понятно на этикетке. Хотелось бы больший объём упаковки.' }
      ]
    },
    {
      id: 'em-002',
      img: 'img/eco-gel-posuda.png',
      alt: 'Эко-гель для посуды «Чистый» с апельсиновым ароматом, 500 мл',
      name: 'Эко-гель для посуды «Чистый»',
      article: 'EM-0002',
      category: 'Бытовая химия',
      price: 245,
      oldPrice: null,
      rating: 4.7,
      reviews: 98,
      badge: 'recycle',
      certs: ['ЕС органик-сертификат'],
      certCard: 'ЕС Эко',
      composition: 'АПГ ≤30%, эфирное масло апельсина',
      short: 'Концентрированный гель для посуды на растительной основе. Отмывает жир даже в холодной воде и полностью смывается, не оставляя плёнки.',
      desc: [
        'Гель «Чистый» сделан на основе алкилполиглюкозида — мягкого ПАВ из кокосового масла. Формула биоразлагается за 28 дней, не содержит фосфатов, хлора и синтетических отдушек. Аромат даёт натуральное эфирное масло апельсина.',
        'Одной капли хватает на целую раковину посуды: концентрат экономится примерно втрое по сравнению с обычными средствами. Гель подходит для мытья детской посуды, фруктов и овощей.'
      ],
      tableCol: 'Характеристика',
      table: [
        ['Объём', '500 мл'],
        ['Назначение', 'мытьё посуды, фруктов и овощей'],
        ['Расход', 'до 250 порций мытья'],
        ['Срок годности', '24 месяца']
      ],
      reviewsList: [
        { name: 'Марина С.', date: '18 декабря 2026', stars: 5,
          text: 'Жир отмывает мгновенно даже в прохладной воде. Руки после мытья сухие, без стянутости.' },
        { name: 'Игорь Н.', date: '7 декабря 2026', stars: 4,
          text: 'Запах апельсина приятный, не химический. Пенится слабее привычных гелей, но отмывает лучше.' }
      ]
    },
    {
      id: 'em-003',
      img: 'img/bamboo-salfetki.png',
      alt: 'Стопка розовых бамбуковых салфеток, 50 штук',
      name: 'Бамбуковые салфетки, 50 шт',
      article: 'EM-0003',
      category: 'Товары для дома',
      price: 159,
      oldPrice: 189,
      rating: 4.6,
      reviews: 57,
      badge: 'recycle',
      certs: ['ГОСТ Р'],
      certCard: 'ГОСТ Р',
      composition: '100% бамбуковое волокно',
      short: 'Плотные салфетки из бамбукового волокна для кухни и уборки. Впитывают втрое больше воды, чем бумажные, и подходят для повторного использования.',
      desc: [
        'Салфетки изготовлены из быстрорастущего бамбука без отбеливания хлором. Каждая выдерживает до 40 стирок: используйте их как многоразовые салфетки для посуды, а затем — как компостируемое сырьё.',
        'Плотность 80 г/м²: салфетка не расползается при влажной уборке и не оставляет ворса на стекле. В упаковке 50 штук — запас на два месяца активной кухни.'
      ],
      tableCol: 'Характеристика',
      table: [
        ['Количество', '50 шт'],
        ['Размер', '20 × 20 см'],
        ['Материал', '100% бамбуковое волокно'],
        ['Срок хранения', '36 месяцев']
      ],
      reviewsList: [
        { name: 'Ольга В.', date: '15 декабря 2026', stars: 5,
          text: 'Отлично полируют стекло и хром без разводов. Стираю в машинке вместе с полотенцами.' },
        { name: 'Павел Р.', date: '28 ноября 2026', stars: 4,
          text: 'Плотные, не рвутся мокрыми. Хотелось бы размер побольше — для пола маловаты.' }
      ]
    },
    {
      id: 'em-004',
      img: 'img/mylo-lavanda.png',
      alt: 'Кусок натурального мыла «Лаванда» на деревянной подставке',
      name: 'Натуральное мыло «Лаванда»',
      article: 'EM-0004',
      category: 'Аксессуары',
      price: 129,
      oldPrice: null,
      rating: 4.9,
      reviews: 143,
      badge: 'vegan',
      certs: ['Vegan Society'],
      certCard: 'Vegan Society',
      composition: 'Оливковое и кокосовое масла, лаванда',
      short: 'Кусок мыла ручной работы с эфирным маслом лаванды. Мягко очищает кожу, не пересушивает и подходит для ежедневного умывания.',
      desc: [
        'Мыло сварено холодным способом из оливкового и кокосового масел с добавлением цветов лаванды. Без пальмового масла, сульфатов и искусственных красителей — подходит для чувствительной кожи.',
        'Кусок 100 г экономично расходуется и хранится на деревянной подставке: так он не размокает и служит до полугода. Сертифицировано Vegan Society — полностью растительный состав.'
      ],
      tableCol: 'Характеристика',
      table: [
        ['Вес', '100 г'],
        ['Аромат', 'лаванда'],
        ['Масла в составе', 'оливковое, кокосовое'],
        ['Срок годности', '18 месяцев']
      ],
      reviewsList: [
        { name: 'Светлана Т.', date: '20 декабря 2026', stars: 5,
          text: 'Аромат лаванды настоящий, не парфюмерный. Кожа после душа мягкая, крем не нужен.' },
        { name: 'Екатерина М.', date: '2 декабря 2026', stars: 5,
          text: 'Беру третьим куском. Пенится умеренно, смывается чисто, в мыльнице не раскисает.' }
      ]
    },
    {
      id: 'em-005',
      img: 'img/grechnevaya-krupa.png',
      alt: 'Пачка гречневой крупы 900 г в крафт-упаковке',
      name: 'Гречневая крупа, 900 г',
      article: 'EM-0005',
      category: 'Продукты питания',
      price: 199,
      oldPrice: null,
      rating: 4.8,
      reviews: 76,
      badge: 'eco',
      certs: ['ГОСТ Р'],
      certCard: 'ГОСТ Р',
      composition: '100% цельнозерновая гречка',
      short: 'Цельнозерновая гречневая крупа высшего сорта с Кубани. Пропарена и отобрана — варится 15 минут и не слипается.',
      desc: [
        'Крупа выращена на семейном хозяйстве в Краснодарском крае без химических обработок. Зерно первого класса пропарено для яркого вкуса и рассыпчатости: каша получается одинаково хороша на воде и молоке.',
        'Упаковка — крафт-бумага с окном: видно качество каждой партии. Внутри — регулируемая застёжка, крупа не отсыревает до конца пачки.'
      ],
      tableCol: 'На 100 г',
      table: [
        ['Энергетическая ценность', '330 ккал'],
        ['Белки', '12,6 г'],
        ['Жиры', '3,3 г'],
        ['Углеводы', '62,1 г'],
        ['Пищевые волокна', '4,1 г']
      ],
      reviewsList: [
        { name: 'Игорь Н.', date: '14 декабря 2026', stars: 5,
          text: 'Чистая крупа без мусора, варится ровно 15 минут. Вкус насыщенный, как из детства.' },
        { name: 'Анна К.', date: '30 ноября 2026', stars: 4,
          text: 'Удобная пачка с застёжкой. Пару зёрен не пропарено, но в целом качество отличное.' }
      ]
    },
    {
      id: 'em-006',
      img: 'img/mnogorazovye-pakety.png',
      alt: 'Многоразовые сумки-пакеты из переработанной ткани, 3 штуки',
      name: 'Многоразовые пакеты, 3 шт',
      article: 'EM-0006',
      category: 'Товары для дома',
      price: 349,
      oldPrice: null,
      rating: 4.7,
      reviews: 64,
      badge: 'recycle',
      certs: ['ГОСТ Р'],
      certCard: 'ГОСТ Р',
      composition: '100% переработанный ПЭТ',
      short: 'Комплект из трёх сумок-пакетов из переработанного пластика. Выдерживают до 15 кг и складываются до размера кошелька.',
      desc: [
        'Каждая сумка сшита из ткани, произведённой из 12 пластиковых бутылок. Ткань плотная, но лёгкая: пакет весит 48 г и выдерживает 15 кг овощей или банок.',
        'Комплект из трёх размеров закрывает ежедневные сценарии: большой — для супермаркета, средний — для рынка, компактный — для хлеба и мелочей. Сумки стираются в машинке при 30°C.'
      ],
      tableCol: 'Характеристика',
      table: [
        ['Количество', '3 шт (S, M, L)'],
        ['Размер', '38 × 45 см'],
        ['Материал', '100% переработанный ПЭТ (rPET)'],
        ['Нагрузка', 'до 15 кг']
      ],
      reviewsList: [
        { name: 'Марина С.', date: '11 декабря 2026', stars: 5,
          text: 'Нослю в них покупки третий месяц. Швы держат пятилитровки воды, молния у кармана не заедает.' },
        { name: 'Павел Р.', date: '22 ноября 2026', stars: 4,
          text: 'Складываются действительно компактно. Хотелось бы ещё кармашек внутри большого размера.' }
      ]
    },
    {
      id: 'em-007',
      img: 'img/chay-lesnoy.png',
      alt: 'Банка травяного чая «Лесной» с орегано, 200 г',
      name: 'Чай травяной «Лесной»',
      article: 'EM-0007',
      category: 'Продукты питания',
      price: 279,
      oldPrice: null,
      rating: 4.9,
      reviews: 112,
      badge: 'eco',
      certs: ['ЕС органик-сертификат'],
      certCard: 'ЕС Эко',
      composition: 'Иван-чай, орегано, мята',
      short: 'Травяной сбор с иван-чаем, орегано и мятой — без кофеина. Успокаивает и подходит для вечернего чаепития.',
      desc: [
        'Сбор собран вручную в предгорьях Кавказа и высушен в тени, поэтому травы сохраняют эфирные масла. Основа — ферментированный иван-чай с медовыми нотами, орегано и мята добавляют свежесть.',
        'Чай не содержит кофеина и сахара: вкус мягкий, без горечи, настой насыщенно-янтарный. Одной банки 200 г хватает на 80 чашек.'
      ],
      tableCol: 'На 100 г',
      table: [
        ['Энергетическая ценность', '2 ккал'],
        ['Белки', '0,1 г'],
        ['Жиры', '0 г'],
        ['Углеводы', '0,4 г'],
        ['Кофеин', '0 г']
      ],
      reviewsList: [
        { name: 'Светлана Т.', date: '17 декабря 2026', stars: 5,
          text: 'Вечерний ритуал: настой красивого цвета, аромат лесной мяты. Спокойно засыпаю после чашки.' },
        { name: 'Сергей Л.', date: '5 декабря 2026', stars: 5,
          text: 'Брал в подарок родителям — попросили ещё. Не сравнить с пакетированным из супермаркета.' }
      ]
    },
    {
      id: 'em-008',
      img: 'img/derevyannaya-shchetka.png',
      alt: 'Деревянная щётка для посуды с сизалевой щетиной',
      name: 'Деревянная щётка для посуды',
      article: 'EM-0008',
      category: 'Товары для дома',
      price: 119,
      oldPrice: null,
      rating: 4.6,
      reviews: 39,
      badge: 'recycle',
      certs: ['ГОСТ Р'],
      certCard: 'ГОСТ Р',
      composition: 'Бук FSC, щетина — сизаль',
      short: 'Щётка для посуды из бука с натуральной сизалевой щетиной. Заменяет до шести губок и полностью компостируется.',
      desc: [
        'Рукоять выточена из бука, заготовленного в сертифицированных лесах FSC, щетина — жёсткое волокно сизаль из листьев агавы. Щётка справляется с пригоревшими сковородками, не царапая антипригарное покрытие.',
        'Деревянная головка не впитывает запахи, в отличие от поролоновых губок. Когда щётка отслужит свой срок, её можно отправить в компост — ни одного пластикового элемента.'
      ],
      tableCol: 'Характеристика',
      table: [
        ['Материал рукояти', 'бук, сертификация FSC'],
        ['Щетина', 'натуральный сизаль'],
        ['Размер', '9 × 6 см'],
        ['Срок службы', '6–12 месяцев']
      ],
      reviewsList: [
        { name: 'Ольга В.', date: '9 декабря 2026', stars: 5,
          text: 'Пригоревшая каша отходит без усилий, а чугун не царапается. Красиво стоит в раковине.' },
        { name: 'Дмитрий П.', date: '25 ноября 2026', stars: 4,
          text: 'Щетина жёсткая, к ней надо привыкнуть. Держатель удобный, рука не скользит.' }
      ]
    },
    {
      id: 'em-009',
      img: 'img/kokosovoe-maslo.png',
      alt: 'Стеклянная банка кокосового масла, 500 мл',
      name: 'Кокосовое масло, 500 мл',
      article: 'EM-0009',
      category: 'Продукты питания',
      price: 459,
      oldPrice: null,
      rating: 4.8,
      reviews: 87,
      badge: 'vegan',
      certs: ['ЕС органик-сертификат', 'Vegan Society'],
      certCard: 'ЕС Эко, Vegan Society',
      composition: '100% масло кокоса первого отжима',
      short: 'Кокосовое масло первого отжима без рафинации и дезодорации. Подходит для еды, выпечки и домашней косметики.',
      desc: [
        'Масло отжято механическим способом из свежей мякоти кокоса и разлито в стекло без рафинации. При температуре ниже 25°C застывает в белую массу — это природное свойство, а не дефект.',
        'Точка дымления 177°C: масло подходит для выпечки и обжарки, а также для домашних бальзамов, масок и ухода за кожей. Сертификаты ЕС Эко и Vegan Society подтверждают чистоту сырья.'
      ],
      tableCol: 'На 100 г',
      table: [
        ['Энергетическая ценность', '884 ккал'],
        ['Жиры', '99 г'],
        ['в т. ч. насыщенные', '82 г'],
        ['Углеводы', '0 г']
      ],
      reviewsList: [
        { name: 'Екатерина М.', date: '19 декабря 2026', stars: 5,
          text: 'Аромат свежего кокоса, в выпечке идеально. Стеклянная банка с крышкой — удобно хранить.' },
        { name: 'Анна К.', date: '1 декабря 2026', stars: 4,
          text: 'Использую как маску для волос и для жарки оладий. Ложка в банке есть, приятный бонус.' }
      ]
    }
  ];

  var INDEX = {};
  PRODUCTS.forEach(function (p) { INDEX[p.id] = p; });

  function badgeOf(p) { return BADGES[p.badge]; }

  function chipsOf(p) {
    var chips = [badgeOf(p).label];
    p.certs.forEach(function (cert) {
      var label = CERT_SHORT[cert] || cert;
      if (chips.indexOf(label) === -1) chips.push(label);
    });
    return chips;
  }

  function certTextOf(p) {
    if (p.certs.length === 1) {
      return 'Товар подтверждён сертификатом ' + p.certs[0] +
        '. Копию документа выдаём вместе с заказом по запросу.';
    }
    return 'Товар подтверждён документами: ' + p.certs.join(' и ').toLowerCase().replace('ес органик-сертификат', 'европейский органик-сертификат ЕС Эко') +
      '. Копии документов выдаём вместе с заказом по запросу.';
  }

  /* ---------- Рендер страницы товара ---------- */
  function byId(id) {
    return INDEX[id] || PRODUCTS[0];   // неизвестный id → первый товар
  }

  function currentProduct() {
    var requested = null;
    try {
      requested = new URLSearchParams(window.location.search).get('id');
    } catch (e) { /* старые браузеры — показываем первый товар */ }
    return byId(requested);
  }

  function renderSimilar(grid, product) {
    // Сначала — товары той же категории, затем остальные по порядку каталога
    var others = PRODUCTS.filter(function (p) { return p.id !== product.id; });
    var sameCategory = others.filter(function (p) { return p.category === product.category; });
    var rest = others.filter(function (p) { return p.category !== product.category; });
    var similar = sameCategory.concat(rest).slice(0, 4);

    grid.innerHTML = similar.map(function (p) {
      var b = badgeOf(p);
      var oldPrice = p.oldPrice
        ? '<span class="price-old">' + p.oldPrice + ' ₽</span>'
        : '';
      return '<article class="product-card">' +
        '<div class="card-media">' +
          '<span class="badge ' + b.cls + '">' + b.label + '</span>' +
          '<a href="product.html?id=' + p.id + '" aria-label="' + p.name + ' — перейти к товару">' +
            '<img src="' + p.img + '" alt="' + p.alt + '" width="800" height="800" loading="lazy">' +
          '</a>' +
        '</div>' +
        '<div class="card-body">' +
          '<span class="card-category">' + p.category + '</span>' +
          '<a class="card-title" href="product.html?id=' + p.id + '">' + p.name + '</a>' +
          '<div class="card-price-row"><span class="card-price">' + p.price + ' ₽</span>' + oldPrice + '</div>' +
          '<button class="btn btn-dark card-btn" type="button" data-add-to-cart data-id="' + p.id +
            '" data-name="' + p.name + '" data-price="' + p.price + '" data-img="' + p.img + '">В корзину</button>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function render(product) {
    var b = badgeOf(product);

    document.title = product.name + ' — Эко-маркет';
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', product.name + ': состав, сертификаты, отзывы и цена ' +
        product.price + ' ₽ в Эко-маркете.');
    }

    // Хлебные крошки и верхняя строка
    var crumbCat = document.getElementById('breadcrumb-category');
    if (crumbCat) crumbCat.textContent = product.category;
    var crumbName = document.getElementById('breadcrumb-name');
    if (crumbName) crumbName.textContent = product.name;
    var topline = document.getElementById('product-topline');
    if (topline) topline.textContent = product.category + ' · Артикул: ' + product.article;

    var h1 = document.getElementById('product-name');
    if (h1) h1.textContent = product.name;

    var rating = document.getElementById('product-rating');
    if (rating) rating.textContent = product.rating + ' · ' + product.reviews + ' отзывов';

    // Цена, старая цена и скидка
    var price = document.getElementById('product-price');
    if (price) price.textContent = product.price + ' ₽';
    var oldPrice = document.getElementById('product-price-old');
    if (oldPrice) {
      oldPrice.hidden = !product.oldPrice;
      if (product.oldPrice) oldPrice.textContent = product.oldPrice + ' ₽';
    }
    var discount = document.getElementById('product-discount');
    if (discount) {
      var has = !!product.oldPrice;
      discount.hidden = !has;
      if (has) {
        discount.textContent = '−' + Math.round((1 - product.price / product.oldPrice) * 100) + '%';
      }
    }

    // Чипы сертификатов
    var chipRow = document.getElementById('product-chips');
    if (chipRow) {
      chipRow.textContent = '';
      chipsOf(product).forEach(function (label) {
        var chip = document.createElement('span');
        chip.className = 'chip';
        chip.textContent = label;
        chipRow.appendChild(chip);
      });
    }

    var desc = document.getElementById('product-desc');
    if (desc) desc.textContent = product.short;

    // Кнопка покупки и избранное — под текущий товар
    var buy = document.getElementById('buy-button');
    if (buy) {
      buy.setAttribute('data-id', product.id);
      buy.setAttribute('data-name', product.name);
      buy.setAttribute('data-price', product.price);
      buy.setAttribute('data-img', product.img);
      var label = buy.querySelector('.add-label');
      if (label) label.textContent = 'В корзину · ' + product.price + ' ₽';
    }
    var fav = document.getElementById('fav-button');
    if (fav) fav.setAttribute('data-id', product.id);

    // Мета-карточки
    var metaCert = document.getElementById('meta-cert');
    if (metaCert) metaCert.textContent = product.certCard;
    var metaComp = document.getElementById('meta-composition');
    if (metaComp) metaComp.textContent = product.composition;

    // Галерея: главное фото + 3 следующие фотографии каталога
    var badge = document.getElementById('product-badge');
    if (badge) {
      badge.className = 'badge ' + b.cls;
      badge.textContent = b.label;
    }
    var photo = document.getElementById('product-photo');
    if (photo) {
      photo.src = product.img;
      photo.alt = product.alt;
    }
    var thumbs = document.getElementById('gallery-thumbs');
    if (thumbs) {
      var order = PRODUCTS.map(function (p) { return p.img; });
      var start = order.indexOf(product.img);
      var imgs = [product];
      for (var i = 1; i <= 3; i++) {
        imgs.push(PRODUCTS[(start + i) % PRODUCTS.length]);
      }
      thumbs.textContent = '';
      imgs.forEach(function (p, index) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', 'Фотография ' + (index + 1) + ' — увеличить');
        var img = document.createElement('img');
        img.src = p.img;
        img.alt = p.alt;
        img.width = 800;
        img.height = 800;
        if (index === 0) img.className = 'thumb-active';
        else img.loading = 'lazy';
        btn.appendChild(img);
        thumbs.appendChild(btn);
      });
    }

    // Вкладки
    var descBody = document.getElementById('product-desc-body');
    if (descBody) {
      descBody.textContent = '';
      product.desc.forEach(function (text) {
        var p = document.createElement('p');
        p.textContent = text;
        descBody.appendChild(p);
      });
    }
    var nutritionCol = document.getElementById('nutrition-col');
    if (nutritionCol) nutritionCol.textContent = product.tableCol;
    var nutritionBody = document.getElementById('nutrition-body');
    if (nutritionBody) {
      nutritionBody.textContent = '';
      product.table.forEach(function (row) {
        var tr = document.createElement('tr');
        var td1 = document.createElement('td');
        td1.textContent = row[0];
        var td2 = document.createElement('td');
        td2.textContent = row[1];
        tr.appendChild(td1);
        tr.appendChild(td2);
        nutritionBody.appendChild(tr);
      });
    }
    var certText = document.getElementById('product-cert-text');
    if (certText) certText.textContent = certTextOf(product);
    var reviewsCount = document.getElementById('reviews-count');
    if (reviewsCount) reviewsCount.textContent = product.reviews;
    var navCount = document.getElementById('reviews-nav-count');
    if (navCount) navCount.textContent = product.reviews;
    var reviewsBody = document.getElementById('reviews-body');
    if (reviewsBody) {
      reviewsBody.textContent = '';
      product.reviewsList.forEach(function (r) {
        var p = document.createElement('p');
        var stars = '';
        for (var i = 0; i < 5; i++) stars += i < r.stars ? '★' : '☆';
        p.innerHTML = '<strong>' + r.name + '</strong>, ' + r.date +
          ' — <span class="stars" aria-hidden="true">' + stars + '</span><br>' + r.text;
        reviewsBody.appendChild(p);
      });
    }

    // Похожие товары
    var similar = document.getElementById('similar-grid');
    if (similar) renderSimilar(similar, product);
  }

  /* ---------- Экспорт и запуск ---------- */
  window.EcomartProducts = {
    list: PRODUCTS,
    byId: byId,
    current: currentProduct
  };

  if (document.getElementById('product-name')) {
    render(currentProduct());
  }
})();
