// Sprylo — light interaction (no framework)
(function () {
  // Mobile drawer
  const drawer = document.getElementById('drawer');
  const toggle = document.querySelector('.nav-toggle');
  const close  = document.querySelector('.drawer-close');

  function setDrawer(open) {
    if (!drawer || !toggle) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle && toggle.addEventListener('click', () => setDrawer(!drawer.classList.contains('is-open')));
  close  && close.addEventListener('click', () => setDrawer(false));
  drawer && drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) setDrawer(false);
  });

  // Category tabs (just visual switch)
  document.querySelectorAll('.tabs').forEach((tablist) => {
    tablist.querySelectorAll('.tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        tablist.querySelectorAll('.tab').forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
      });
    });
  });

  // Product gallery thumbnails
  const thumbs = document.querySelectorAll('.gallery-thumbs button');
  const mainImg = document.querySelector('.gallery-main img');
  thumbs.forEach((t) => {
    t.addEventListener('click', () => {
      thumbs.forEach((x) => x.classList.remove('is-active'));
      t.classList.add('is-active');
      const src = t.querySelector('img')?.src;
      if (src && mainImg) mainImg.src = src.replace(/w=\d+/, 'w=900');
    });
  });

  // Qty +/- buttons
  document.querySelectorAll('.qty').forEach((q) => {
    const input = q.querySelector('input');
    const minus = q.querySelector('[data-act="-"]');
    const plus  = q.querySelector('[data-act="+"]');
    minus && minus.addEventListener('click', () => { input.value = Math.max(1, parseInt(input.value || 1) - 1); });
    plus  && plus.addEventListener('click', () => { input.value = parseInt(input.value || 1) + 1; });
  });

  // Color swatches & option pills (visual switch)
  document.querySelectorAll('.color-swatches, .option-pills').forEach((group) => {
    group.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        group.querySelectorAll('button').forEach((x) => x.classList.remove('is-active'));
        b.classList.add('is-active');
      });
    });
  });
})();

// ===== Події для Google Analytics (симульована воронка) =====
(function () {
  function track(name, params) { if (typeof gtag === 'function') gtag('event', name, params || {}); }
  var count = 0, counter = document.getElementById('cart-count');
  // Крок 1: додавання товару в кошик
  document.querySelectorAll('a[data-item]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      count += 1; if (counter) counter.textContent = count;
      track('add_to_cart', { items: [{ item_name: btn.dataset.item }], currency: 'UAH' });
    });
  });
  // Крок 2: перехід до оформлення (клік по кошику)
  var cart = document.getElementById('cart-link');
  cart && cart.addEventListener('click', function () { track('begin_checkout', { currency: 'UAH' }); });
  // Крок 3: надсилання форми (навчальна симуляція)
  var form = document.getElementById('order-form');
  form && form.addEventListener('submit', function (e) {
    e.preventDefault(); track('generate_lead', { form: 'order' });
    form.querySelector('button').textContent = 'Дякуємо ✓'; form.reset();
  });
})();
