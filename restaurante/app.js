/* ==========================================================================
   LUZAM BURGERS & PIZZAS - DIGITAL MENU & ORDER SYSTEM
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // CATEGORIES DEFINITION
  const CATEGORIES = [
    { id: 'all', name: 'Todos', icon: 'utensils' },
    { id: 'burgers', name: 'Smash Burgers', icon: 'sandwich' },
    { id: 'pizzas', name: 'Pizzas de Molde', icon: 'pizza' },
    { id: 'papas', name: 'Papas & Entradas', icon: 'popcorn' },
    { id: 'promos', name: 'Promos & Combos', icon: 'tag' },
    { id: 'bebidas', name: 'Bebidas', icon: 'cup-soda' }
  ];

  // UNIQUE PRODUCT CATALOG FOR LUZAM BURGERS & PIZZAS
  const PRODUCTS = [
    // SMASH BURGERS
    {
      id: 'burg-1',
      name: 'LUZAM SMASH DOUBLE',
      category: 'burgers',
      price: 14500,
      img: 'assets/burger_smash_double.jpg',
      desc: 'Dos medallones de res ultra-smash con bordes crispy, 4 fetas de cheddar fundido, cebolla grillada, pepinillos encurtidos y salsa secreta Luzam en pan brioche.'
    },
    {
      id: 'burg-2',
      name: 'LA CAPITANA BACON & CHEDDAR',
      category: 'burgers',
      price: 16800,
      img: 'assets/burger_gourmet.jpg',
      desc: 'Doble medallón 160g, fetas de queso cheddar artesanal, abundante panceta ahumada crujiente, salsa barbacoa bourbon en pan brioche tostado.'
    },
    {
      id: 'burg-3',
      name: 'OKLAHOMA ONION SMASH',
      category: 'burgers',
      price: 13900,
      img: 'assets/burger_oklahoma.jpg',
      desc: 'Doble medallón caramelizado a la chapa sobre colchón fino de cebolla morada, queso dambo gratinado, alioli de ajo asado y papas rústicas.'
    },
    {
      id: 'burg-4',
      name: 'LUZAM CRISPY CHICKEN',
      category: 'burgers',
      price: 12500,
      img: 'assets/burger_crispy_chicken.jpg',
      desc: 'Pechuga maridada super crujiente estilo sureño, queso cheddar, ensaladilla coleslaw fresca, pepinillos y salsa honey mustard.'
    },

    // PIZZAS DE MOLDE
    {
      id: 'pizz-1',
      name: 'PIZZA LUZAM SUPREME',
      category: 'pizzas',
      price: 22500,
      img: 'assets/pizza_supreme.jpg',
      desc: 'Salsa de tomate casera, 350g de mozzarella pura, panceta ahumada, morrones asados al quebracho, aceitunas negras y toque de pesto de albahaca.'
    },
    {
      id: 'pizz-2',
      name: 'FUGAZZETA NAPOLITANA RELLENA',
      category: 'pizzas',
      price: 20900,
      img: 'assets/pizza_fugazza.jpg',
      desc: 'Masa alta estilo molde rellena de abundante mozzarella fundida y jamón cocido, cubierta con cebolla caramelizada al orégano y oliva.'
    },
    {
      id: 'pizz-3',
      name: 'PROVOLONE & OREGANATO',
      category: 'pizzas',
      price: 18500,
      img: 'assets/pizza_provolone.jpg',
      desc: 'Base de mozzarella crocante, generosa capa de provolone gratinado a la leña, especias criollas y aceitunas negras maceradas.'
    },
    {
      id: 'pizz-4',
      name: 'PEPPERONI & MIEL PICANTE',
      category: 'pizzas',
      price: 21000,
      img: 'assets/pizza_pepperoni.jpg',
      desc: 'Salsa de tomate aromática, mozzarella, pepperoni ahumado crujiente y un toque final de hilo de miel picante especiada.'
    },

    // PAPAS & ENTRADAS
    {
      id: 'pap-1',
      name: 'PAPAS LUZAM LOADED',
      category: 'papas',
      price: 8200,
      img: 'assets/papas_cheddar.jpg',
      desc: 'Porción gigante de papas bastón rústicas, baño espeso de crema cheddar, panceta ahumada dorada y ciboulette fresco.'
    },
    {
      id: 'pap-2',
      name: 'BASTONCITOS DE MOZZARELLA (6 uds)',
      category: 'papas',
      price: 6500,
      img: 'assets/bastoncitos_mozzarella.jpg',
      desc: 'Bastones crocantes de mozzarella empanados a las finas hierbas acompañados con dip de salsa fileto casera.'
    },

    // PROMOS & COMBOS
    {
      id: 'prom-1',
      name: 'COMBO SMASH X2 + PAPAS + GASEOSA',
      category: 'promos',
      price: 26500,
      img: 'assets/combo_smash_x2.jpg',
      desc: '2 Hamburguesas Luzam Smash Double + 1 porción grande de papas cheddar & bacon + 1 Coca Cola 1.5L.'
    },
    {
      id: 'prom-2',
      name: 'PROMO NOCHE DE PIZZAS (2 GRANDES)',
      category: 'promos',
      price: 31900,
      img: 'assets/promo_pizzas_x2.jpg',
      desc: '1 Pizza Luzam Supreme + 1 Fugazzeta Napolitana Rellena + 1 Coca Cola 1.5L de regalo.'
    },

    // BEBIDAS
    {
      id: 'beb-1',
      name: 'COCA COLA 1.5L',
      category: 'bebidas',
      price: 3500,
      img: 'assets/bebida_coca_cola.jpg',
      desc: 'Gaseosa Coca Cola Sabor Original 1.5 Litros helada.'
    },
    {
      id: 'beb-2',
      name: 'CERVEZA ARTESANAL IPA 473cc',
      category: 'bebidas',
      price: 3800,
      img: 'assets/bebida_cerveza_ipa.jpg',
      desc: 'Lata de cerveza artesanal IPA bien fría.'
    }
  ];

  // OPTIONAL EXTRAS BY CATEGORY (BURGERS & PAPAS)
  const PRODUCT_EXTRAS = {
    burgers: [
      { id: 'extra-medallon', name: 'Medallón Smash Extra', price: 2500, maxQty: 4 },
      { id: 'extra-bacon', name: 'Panceta Crispy Extra', price: 1400, maxQty: 3 },
      { id: 'extra-cheddar', name: 'Cheddar Fundido Extra', price: 1200, maxQty: 3 },
      { id: 'extra-huevo', name: 'Huevo a la Plancha', price: 900, maxQty: 2 },
      { id: 'extra-alioli', name: 'Dip Salsa Alioli Casera', price: 900, maxQty: 3 }
    ],
    papas: [
      { id: 'extra-papa-cheddar', name: 'Crema Cheddar Fundido Extra', price: 1200, maxQty: 3 },
      { id: 'extra-papa-bacon', name: 'Panceta Ahumada Dorada', price: 1200, maxQty: 3 },
      { id: 'extra-papa-bbq', name: 'Dip Salsa Barbacoa Bourbon', price: 900, maxQty: 3 }
    ]
  };

  const CART_STORAGE_KEY = 'luzam_cart_v2';
  const CUSTOMER_STORAGE_KEY = 'luzam_customer_v2';

  // STATE MANAGEMENT
  let state = {
    orderType: 'delivery',
    cart: [],
    selectedCategory: 'all',
    searchQuery: '',
    currentModalProduct: null,
    modalQty: 1,
    selectedExtras: [],
    appliedCoupon: null
  };

  const DELIVERY_FEE = 1500;

  function formatMoney(amount) {
    return '$' + amount.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  }

  // RENDER CATEGORIES SLIDER
  const categoriesSlider = document.getElementById('categories-slider');
  if (categoriesSlider) {
    categoriesSlider.innerHTML = CATEGORIES.map(cat => `
      <div class="category-chip ${cat.id === 'all' ? 'active' : ''}" data-cat="${cat.id}">
        <i data-lucide="${cat.icon}"></i>
        <span>${cat.name}</span>
      </div>
    `).join('');

    categoriesSlider.querySelectorAll('.category-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        categoriesSlider.querySelectorAll('.category-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.selectedCategory = chip.getAttribute('data-cat');
        renderMenu();
      });
    });
  }

  // RENDER PRODUCTS LIST
  const menuProductsContainer = document.getElementById('menu-products-container');
  
  function renderMenu() {
    if (!menuProductsContainer) return;

    let filtered = PRODUCTS.filter(prod => {
      const matchesCategory = state.selectedCategory === 'all' || prod.category === state.selectedCategory;
      const matchesSearch = !state.searchQuery || 
        prod.name.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
        prod.desc.toLowerCase().includes(state.searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      menuProductsContainer.innerHTML = `
        <div style="text-align: center; padding: 40px 0; color: var(--text-muted);">
          <i data-lucide="utensils-crossed" style="width: 48px; height: 48px; margin-bottom: 12px; color: var(--text-light);"></i>
          <p>No encontramos platos que coincidan con tu búsqueda.</p>
        </div>
      `;
      if (window.lucide) lucide.createIcons();
      return;
    }

    if (state.selectedCategory === 'all') {
      const categoriesPresent = [...new Set(filtered.map(p => p.category))];
      
      menuProductsContainer.innerHTML = categoriesPresent.map(catId => {
        const catInfo = CATEGORIES.find(c => c.id === catId) || { name: catId, icon: 'utensils' };
        const catProducts = filtered.filter(p => p.category === catId);

        return `
          <div class="menu-category-section" id="cat-section-${catId}">
            <h3 class="category-header-title">
              <i data-lucide="${catInfo.icon}" style="color: var(--primary-red);"></i>
              ${catInfo.name}
            </h3>
            <div class="products-list">
              ${catProducts.map(p => renderProductCardHtml(p)).join('')}
            </div>
          </div>
        `;
      }).join('');
    } else {
      const catInfo = CATEGORIES.find(c => c.id === state.selectedCategory);
      menuProductsContainer.innerHTML = `
        <div class="menu-category-section">
          <h3 class="category-header-title">
            <i data-lucide="${catInfo.icon}" style="color: var(--primary-red);"></i>
            ${catInfo.name}
          </h3>
          <div class="products-list">
            ${filtered.map(p => renderProductCardHtml(p)).join('')}
          </div>
        </div>
      `;
    }

    menuProductsContainer.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', () => {
        const prodId = card.getAttribute('data-id');
        const prod = PRODUCTS.find(p => p.id === prodId);
        if (prod) openItemModal(prod);
      });
    });

    if (window.lucide) lucide.createIcons();
  }

  function renderProductCardHtml(p) {
    return `
      <div class="product-card" data-id="${p.id}">
        <div class="product-details">
          <h4 class="product-title">${p.name}</h4>
          <p class="product-desc">${p.desc}</p>
          <div class="product-bottom">
            <span class="product-price">${formatMoney(p.price)}</span>
            <span class="add-btn">+ Pedir</span>
          </div>
        </div>
        <div class="product-img-wrapper">
          <img src="${p.img}" alt="${p.name}" class="product-img">
        </div>
      </div>
    `;
  }

  // SEARCH INPUT
  const searchInput = document.getElementById('search-input');
  searchInput?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim();
    renderMenu();
  });

  // ORDER TYPE PILL TOGGLE
  const btnTypeDelivery = document.getElementById('btn-type-delivery');
  const btnTypeTakeaway = document.getElementById('btn-type-takeaway');
  const deliveryTimeLabel = document.getElementById('delivery-time-label');
  const deliveryAddressGroup = document.getElementById('delivery-address-group');
  const summaryDeliveryRow = document.getElementById('summary-delivery-row');

  btnTypeDelivery?.addEventListener('click', () => setOrderType('delivery'));
  btnTypeTakeaway?.addEventListener('click', () => setOrderType('takeaway'));

  function setOrderType(type, persist = true) {
    state.orderType = type;
    if (type === 'delivery') {
      btnTypeDelivery?.classList.add('active');
      btnTypeTakeaway?.classList.remove('active');
      if (deliveryTimeLabel) deliveryTimeLabel.textContent = '30 - 45 min';
      if (deliveryAddressGroup) deliveryAddressGroup.style.display = 'block';
      if (summaryDeliveryRow) summaryDeliveryRow.style.display = 'flex';
    } else {
      btnTypeTakeaway?.classList.add('active');
      btnTypeDelivery?.classList.remove('active');
      if (deliveryTimeLabel) deliveryTimeLabel.textContent = '15 - 25 min';
      if (deliveryAddressGroup) deliveryAddressGroup.style.display = 'none';
      if (summaryDeliveryRow) summaryDeliveryRow.style.display = 'none';
    }
    if (persist) {
      saveCartToStorage();
    }
    updateCartSummary();
  }

  // PRODUCT DETAIL MODAL LOGIC
  const productDetailModal = document.getElementById('product-detail-modal');
  const closeDetailModalBtn = document.getElementById('close-detail-modal');
  const modalImg = document.getElementById('modal-product-img');
  const modalTitle = document.getElementById('modal-product-title');
  const modalDesc = document.getElementById('modal-product-desc');
  const modalPrice = document.getElementById('modal-product-price');
  const modalQtyVal = document.getElementById('modal-qty-val');
  const modalQtyMinus = document.getElementById('modal-qty-minus');
  const modalQtyPlus = document.getElementById('modal-qty-plus');
  const modalExtrasSection = document.getElementById('modal-extras-section');
  const modalExtrasList = document.getElementById('modal-extras-list');
  const modalComments = document.getElementById('modal-comments');
  const btnAddToOrder = document.getElementById('btn-add-to-order');
  const modalAddTotalPrice = document.getElementById('modal-add-total-price');

  function openItemModal(prod) {
    state.currentModalProduct = prod;
    state.modalQty = 1;
    state.selectedExtras = [];
    
    if (modalImg) modalImg.src = prod.img;
    if (modalTitle) modalTitle.textContent = prod.name;
    if (modalDesc) modalDesc.textContent = prod.desc;
    if (modalQtyVal) modalQtyVal.textContent = '1';
    if (modalComments) modalComments.value = '';

    // Render extras if available for this category (with quantity steppers)
    const categoryExtras = PRODUCT_EXTRAS[prod.category] || [];
    if (categoryExtras.length > 0 && modalExtrasSection && modalExtrasList) {
      modalExtrasSection.style.display = 'block';
      modalExtrasList.innerHTML = categoryExtras.map(extra => `
        <div class="extra-item-card" data-extra-id="${extra.id}">
          <div class="extra-item-left">
            <span class="extra-item-name">${extra.name}</span>
            <span class="extra-item-price">+${formatMoney(extra.price)} c/u</span>
          </div>
          <div class="extra-qty-stepper">
            <button type="button" class="extra-qty-btn minus" data-id="${extra.id}" disabled>-</button>
            <span class="extra-qty-val" id="extra-qty-${extra.id}">0</span>
            <button type="button" class="extra-qty-btn plus" data-id="${extra.id}">+</button>
          </div>
        </div>
      `).join('');

      const updateExtraQty = (extraObj, delta) => {
        const existing = state.selectedExtras.find(item => item.id === extraObj.id);
        const currentQty = existing ? existing.qty : 0;
        const maxQty = extraObj.maxQty || 4;
        const newQty = Math.max(0, Math.min(maxQty, currentQty + delta));

        if (newQty === 0) {
          state.selectedExtras = state.selectedExtras.filter(item => item.id !== extraObj.id);
        } else if (existing) {
          existing.qty = newQty;
        } else {
          state.selectedExtras.push({
            id: extraObj.id,
            name: extraObj.name,
            price: extraObj.price,
            qty: newQty
          });
        }

        const card = modalExtrasList.querySelector(`.extra-item-card[data-extra-id="${extraObj.id}"]`);
        const valSpan = document.getElementById(`extra-qty-${extraObj.id}`);
        const minusBtn = card?.querySelector('.extra-qty-btn.minus');
        const plusBtn = card?.querySelector('.extra-qty-btn.plus');

        if (valSpan) valSpan.textContent = newQty;
        if (card) card.classList.toggle('selected', newQty > 0);
        if (minusBtn) minusBtn.disabled = newQty === 0;
        if (plusBtn) plusBtn.disabled = newQty >= maxQty;

        updateModalTotalPrice();
      };

      categoryExtras.forEach(extra => {
        const card = modalExtrasList.querySelector(`.extra-item-card[data-extra-id="${extra.id}"]`);
        const minusBtn = card?.querySelector('.extra-qty-btn.minus');
        const plusBtn = card?.querySelector('.extra-qty-btn.plus');

        minusBtn?.addEventListener('click', (e) => {
          e.stopPropagation();
          updateExtraQty(extra, -1);
        });

        plusBtn?.addEventListener('click', (e) => {
          e.stopPropagation();
          updateExtraQty(extra, 1);
        });
      });
    } else {
      if (modalExtrasSection) modalExtrasSection.style.display = 'none';
      if (modalExtrasList) modalExtrasList.innerHTML = '';
    }
    
    updateModalTotalPrice();
    productDetailModal?.classList.add('active');
  }

  function updateModalTotalPrice() {
    if (!state.currentModalProduct) return;
    const extrasUnitSum = state.selectedExtras.reduce((sum, e) => sum + (e.price * (e.qty || 1)), 0);
    const unitPrice = state.currentModalProduct.price + extrasUnitSum;
    const total = unitPrice * state.modalQty;

    if (modalPrice) {
      if (extrasUnitSum > 0) {
        modalPrice.innerHTML = `${formatMoney(unitPrice)} <span style="font-size: 0.8rem; font-weight: 500; color: var(--text-muted);">(base ${formatMoney(state.currentModalProduct.price)} + extras)</span>`;
      } else {
        modalPrice.textContent = formatMoney(state.currentModalProduct.price);
      }
    }
    if (modalAddTotalPrice) modalAddTotalPrice.textContent = formatMoney(total);
  }

  modalQtyMinus?.addEventListener('click', () => {
    if (state.modalQty > 1) {
      state.modalQty--;
      if (modalQtyVal) modalQtyVal.textContent = state.modalQty;
      updateModalTotalPrice();
    }
  });

  modalQtyPlus?.addEventListener('click', () => {
    state.modalQty++;
    if (modalQtyVal) modalQtyVal.textContent = state.modalQty;
    updateModalTotalPrice();
  });

  closeDetailModalBtn?.addEventListener('click', () => {
    productDetailModal?.classList.remove('active');
  });

  btnAddToOrder?.addEventListener('click', () => {
    if (!state.currentModalProduct) return;

    const comments = modalComments ? modalComments.value.trim() : '';
    const extrasUnitSum = state.selectedExtras.reduce((sum, e) => sum + (e.price * (e.qty || 1)), 0);
    const unitPrice = state.currentModalProduct.price + extrasUnitSum;
    const sortedExtras = [...state.selectedExtras].map(e => ({ ...e })).sort((a, b) => a.id.localeCompare(b.id));
    const extrasKey = sortedExtras.map(e => `${e.id}:${e.qty || 1}`).join(',');

    const existingIndex = state.cart.findIndex(
      item => item.product.id === state.currentModalProduct.id && 
              item.comments === comments && 
              (item.extrasKey || '') === extrasKey
    );

    if (existingIndex > -1) {
      state.cart[existingIndex].quantity += state.modalQty;
    } else {
      state.cart.push({
        product: state.currentModalProduct,
        quantity: state.modalQty,
        comments: comments,
        unitPrice: unitPrice,
        selectedExtras: sortedExtras,
        extrasKey: extrasKey
      });
    }

    productDetailModal?.classList.remove('active');
    updateCartUI();
  });

  // CART UI & FLOATING BAR
  const floatingCartBar = document.getElementById('floating-cart-bar');
  const cartBarCount = document.getElementById('cart-bar-count');
  const cartBarTotal = document.getElementById('cart-bar-total');
  const cartDrawer = document.getElementById('cart-drawer');
  const closeCartDrawerBtn = document.getElementById('close-cart-drawer');
  const cartItemsContainer = document.getElementById('cart-items-container');

  // LOCAL STORAGE PERSISTENCE
  function saveCartToStorage() {
    try {
      const data = {
        cart: state.cart,
        orderType: state.orderType,
        appliedCoupon: state.appliedCoupon
      };
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.warn('No se pudo guardar el carrito en localStorage:', err);
    }
  }

  function saveCustomerToStorage() {
    try {
      const nameInput = document.getElementById('checkout-name');
      const phoneInput = document.getElementById('checkout-phone');
      const addressInput = document.getElementById('checkout-address');
      const paymentSelect = document.getElementById('checkout-payment');

      const customer = {
        name: nameInput ? nameInput.value.trim() : '',
        phone: phoneInput ? phoneInput.value.trim() : '',
        address: addressInput ? addressInput.value.trim() : '',
        payment: paymentSelect ? paymentSelect.value : 'Efectivo al recibir'
      };
      localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
    } catch (err) {
      console.warn('No se pudieron guardar los datos de cliente en localStorage:', err);
    }
  }

  function loadCustomerFromStorage() {
    try {
      const saved = localStorage.getItem(CUSTOMER_STORAGE_KEY);
      if (!saved) return;
      const customer = JSON.parse(saved);
      const nameInput = document.getElementById('checkout-name');
      const phoneInput = document.getElementById('checkout-phone');
      const addressInput = document.getElementById('checkout-address');
      const paymentSelect = document.getElementById('checkout-payment');

      if (nameInput && customer.name) nameInput.value = customer.name;
      if (phoneInput && customer.phone) phoneInput.value = customer.phone;
      if (addressInput && customer.address) addressInput.value = customer.address;
      if (paymentSelect && customer.payment) {
        paymentSelect.value = customer.payment;
        handlePaymentChange(customer.payment);
      }
    } catch (err) {
      console.warn('No se pudieron cargar los datos de cliente:', err);
    }
  }

  function loadCartFromStorage() {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return;
      const data = JSON.parse(saved);
      if (Array.isArray(data.cart)) {
        state.cart = data.cart.map(item => {
          const freshProd = PRODUCTS.find(p => p.id === item.product?.id);
          return freshProd ? { ...item, product: freshProd } : item;
        });
      }
      if (data.orderType) {
        setOrderType(data.orderType, false);
      }
      if (data.appliedCoupon) {
        state.appliedCoupon = data.appliedCoupon;
        if (couponInput) couponInput.value = data.appliedCoupon.code;
        if (couponFeedback) {
          couponFeedback.style.display = 'block';
          couponFeedback.style.color = '#16a34a';
          couponFeedback.textContent = `¡Cupón del ${data.appliedCoupon.discountPercent}% OFF aplicado!`;
        }
      }
    } catch (err) {
      console.warn('No se pudo restaurar el carrito guardado:', err);
    }
  }

  function updateCartUI() {
    saveCartToStorage();

    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);

    if (totalItems > 0) {
      if (floatingCartBar) floatingCartBar.style.display = 'flex';
      if (cartBarCount) cartBarCount.textContent = totalItems;
      if (cartBarTotal) cartBarTotal.textContent = formatMoney(subtotal);
    } else {
      if (floatingCartBar) floatingCartBar.style.display = 'none';
      if (cartDrawer) cartDrawer.classList.remove('active');
    }

    renderCartDrawerItems();
    updateCartSummary();
  }

  floatingCartBar?.addEventListener('click', () => {
    cartDrawer?.classList.add('active');
    if (floatingCartBar) floatingCartBar.style.display = 'none';
  });

  closeCartDrawerBtn?.addEventListener('click', () => {
    cartDrawer?.classList.remove('active');
    if (floatingCartBar && state.cart.length > 0) {
      floatingCartBar.style.display = 'flex';
    }
  });

  function renderCartDrawerItems() {
    if (!cartItemsContainer) return;

    if (state.cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 30px 0;">
          <p>Tu pedido está vacío.</p>
        </div>
      `;
      return;
    }

    cartItemsContainer.innerHTML = state.cart.map((item, idx) => {
      const extrasHtml = item.selectedExtras && item.selectedExtras.length > 0
        ? `<div class="cart-item-extras"><strong>Extras:</strong> <em>${item.selectedExtras.map(e => {
            const q = e.qty || 1;
            return `${q > 1 ? `${q}x ` : ''}${e.name} (+${formatMoney(e.price * q)})`;
          }).join(', ')}</em></div>`
        : '';
      const notesHtml = item.comments
        ? `<div style="color: var(--text-heading); font-size: 0.8rem; margin-top: 4px;"><strong>Nota:</strong> <em>"${item.comments}"</em></div>`
        : '';

      return `
        <div class="cart-item-row">
          <div style="flex: 1; padding-right: 10px;">
            <div class="cart-item-title">${item.product.name}</div>
            <div class="cart-item-meta">
              (x${item.quantity}) • ${formatMoney(item.unitPrice)} c/u
            </div>
            ${extrasHtml}
            ${notesHtml}
          </div>
          <div style="text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 6px;">
            <span class="cart-item-price">${formatMoney(item.unitPrice * item.quantity)}</span>
            <button class="remove-cart-item-btn" data-idx="${idx}" style="color: var(--primary-red); font-size: 0.8rem; text-decoration: underline; background: none; border: none; cursor: pointer;">
              Eliminar
            </button>
          </div>
        </div>
      `;
    }).join('');

    cartItemsContainer.querySelectorAll('.remove-cart-item-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.getAttribute('data-idx'), 10);
        state.cart.splice(idx, 1);
        updateCartUI();
      });
    });
  }

  function updateCartSummary() {
    const subtotal = state.cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    
    let discountAmount = 0;
    if (state.appliedCoupon) {
      discountAmount = Math.round(subtotal * (state.appliedCoupon.discountPercent / 100));
    }

    const deliveryFee = state.orderType === 'delivery' ? DELIVERY_FEE : 0;
    const finalTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryDiscountRow = document.getElementById('summary-discount-row');
    const summaryDiscount = document.getElementById('summary-discount');
    const summaryDeliveryFee = document.getElementById('summary-delivery-fee');
    const summaryTotal = document.getElementById('summary-total');

    if (summarySubtotal) summarySubtotal.textContent = formatMoney(subtotal);
    
    if (summaryDiscountRow && summaryDiscount) {
      if (discountAmount > 0) {
        summaryDiscountRow.style.display = 'flex';
        summaryDiscount.textContent = `-${formatMoney(discountAmount)}`;
      } else {
        summaryDiscountRow.style.display = 'none';
      }
    }

    if (summaryDeliveryFee) {
      summaryDeliveryFee.textContent = deliveryFee > 0 ? formatMoney(deliveryFee) : 'GRATIS';
    }

    if (summaryTotal) summaryTotal.textContent = formatMoney(finalTotal);
  }

  // COUPON HANDLER
  const btnApplyCoupon = document.getElementById('btn-apply-coupon');
  const couponInput = document.getElementById('coupon-input');
  const couponFeedback = document.getElementById('coupon-feedback');

  btnApplyCoupon?.addEventListener('click', () => {
    const code = couponInput ? couponInput.value.trim().toUpperCase() : '';
    if (code === 'LUZAM10' || code === 'PROMO10') {
      state.appliedCoupon = { code, discountPercent: 10 };
      if (couponFeedback) {
        couponFeedback.style.display = 'block';
        couponFeedback.style.color = '#16a34a';
        couponFeedback.textContent = '¡Cupón del 10% OFF aplicado con éxito!';
      }
    } else if (code === '') {
      state.appliedCoupon = null;
      if (couponFeedback) couponFeedback.style.display = 'none';
    } else {
      if (couponFeedback) {
        couponFeedback.style.display = 'block';
        couponFeedback.style.color = '#dc2626';
        couponFeedback.textContent = 'Cupón no válido o vencido.';
      }
    }
    updateCartUI();
  });

  // ARGENTINE PHONE NORMALIZATION HELPER
  function formatArgentinePhone(phone) {
    if (!phone) return '';
    let digits = phone.replace(/[^0-9]/g, '');
    if (!digits) return '';

    if (digits.startsWith('0')) {
      digits = digits.slice(1);
    }
    if (digits.startsWith('54')) {
      if (!digits.startsWith('549') && digits.length >= 12) {
        digits = '549' + digits.slice(2);
      }
    } else {
      if (digits.length === 12 && digits.includes('15')) {
        digits = digits.replace(/(\d{2,4})15(\d{6,8})/, '$1$2');
      }
      digits = '549' + digits;
    }
    return digits;
  }

  // PAYMENT CHANGE & DRAWER ALIAS TOGGLE
  const checkoutPaymentSelect = document.getElementById('checkout-payment');
  const drawerAliasContainer = document.getElementById('drawer-alias-container');

  function handlePaymentChange(value) {
    if (drawerAliasContainer) {
      if (value === 'MercadoPago / Transferencia') {
        drawerAliasContainer.style.display = 'block';
        if (window.lucide) lucide.createIcons();
      } else {
        drawerAliasContainer.style.display = 'none';
      }
    }
  }

  checkoutPaymentSelect?.addEventListener('change', (e) => {
    handlePaymentChange(e.target.value);
    saveCustomerToStorage();
  });

  // CUSTOMER DETAILS PERSISTENCE LISTENERS
  ['checkout-name', 'checkout-phone', 'checkout-address'].forEach(id => {
    const el = document.getElementById(id);
    el?.addEventListener('input', saveCustomerToStorage);
    el?.addEventListener('change', saveCustomerToStorage);
  });

  // COPIAR ALIAS FUNCTIONALITY
  async function copyAliasToClipboard(btnElement, textElement) {
    const aliasText = 'luzam.burgers.mp';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(aliasText);
      } else {
        const temp = document.createElement('textarea');
        temp.value = aliasText;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.focus();
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }

      if (textElement) textElement.textContent = '¡Copiado! ✓';
      if (btnElement) btnElement.style.background = '#16a34a';

      setTimeout(() => {
        if (textElement) textElement.textContent = 'Copiar';
        if (btnElement) btnElement.style.background = '#2563eb';
      }, 2500);
    } catch (err) {
      console.error('Error copying alias:', err);
      alert(`Alias: ${aliasText}`);
    }
  }

  // Drawer Alias Copy Button
  const btnCopyAliasDrawer = document.getElementById('btn-copy-alias-drawer');
  const btnCopyAliasDrawerText = document.getElementById('btn-copy-alias-drawer-text');
  btnCopyAliasDrawer?.addEventListener('click', () => {
    copyAliasToClipboard(btnCopyAliasDrawer, btnCopyAliasDrawerText);
  });

  // Modal Alias Copy Button
  const btnCopyAliasModal = document.getElementById('btn-copy-alias');
  const btnCopyAliasModalText = document.getElementById('btn-copy-alias-text');
  btnCopyAliasModal?.addEventListener('click', () => {
    copyAliasToClipboard(btnCopyAliasModal, btnCopyAliasModalText);
  });

  // ORDER SUCCESS MODAL
  const orderSuccessModal = document.getElementById('order-success-modal');
  const modalOrderType = document.getElementById('modal-order-type');
  const modalOrderName = document.getElementById('modal-order-name');
  const modalOrderPayment = document.getElementById('modal-order-payment');
  const modalOrderTotal = document.getElementById('modal-order-total');
  const modalOrderWaBtn = document.getElementById('modal-order-wa-btn');
  const modalAliasContainer = document.getElementById('modal-alias-container');
  const btnCloseOrderSuccess = document.getElementById('btn-close-order-success');

  function showOrderSuccessModal(data) {
    if (modalOrderType) modalOrderType.textContent = data.type;
    if (modalOrderName) modalOrderName.textContent = data.clientName;
    if (modalOrderPayment) modalOrderPayment.textContent = data.payment;
    if (modalOrderTotal) modalOrderTotal.textContent = data.total;
    if (modalOrderWaBtn) modalOrderWaBtn.href = data.waUrl;

    if (modalAliasContainer) {
      if (data.payment === 'MercadoPago / Transferencia') {
        modalAliasContainer.style.display = 'block';
      } else {
        modalAliasContainer.style.display = 'none';
      }
    }

    orderSuccessModal?.classList.add('active');

    if (window.lucide) {
      lucide.createIcons();
    }
  }

  function closeOrderSuccessModal() {
    orderSuccessModal?.classList.remove('active');
  }

  btnCloseOrderSuccess?.addEventListener('click', closeOrderSuccessModal);

  // CONFIRM ORDER VIA WHATSAPP
  const btnConfirmWhatsapp = document.getElementById('btn-confirm-whatsapp');
  btnConfirmWhatsapp?.addEventListener('click', () => {
    if (state.cart.length === 0) {
      alert('Tu pedido está vacío.');
      return;
    }

    const nameInput = document.getElementById('checkout-name');
    const phoneInput = document.getElementById('checkout-phone');
    const addressInput = document.getElementById('checkout-address');
    const paymentSelect = document.getElementById('checkout-payment');

    const name = nameInput ? nameInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const address = addressInput ? addressInput.value.trim() : '';
    const payment = paymentSelect ? paymentSelect.value : 'Efectivo al recibir';

    if (!name) {
      alert('Por favor ingresá tu Nombre y Apellido.');
      nameInput?.focus();
      return;
    }
    if (!phone) {
      alert('Por favor ingresá tu Teléfono de contacto.');
      phoneInput?.focus();
      return;
    }
    if (state.orderType === 'delivery' && !address) {
      alert('Por favor ingresá la Dirección de Entrega.');
      addressInput?.focus();
      return;
    }

    // Save customer details for future orders
    saveCustomerToStorage();

    const subtotal = state.cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    const discountAmount = state.appliedCoupon ? Math.round(subtotal * (state.appliedCoupon.discountPercent / 100)) : 0;
    const deliveryFee = state.orderType === 'delivery' ? DELIVERY_FEE : 0;
    const finalTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

    let itemsText = state.cart.map(item => {
      let line = `• x${item.quantity} ${item.product.name} - ${formatMoney(item.unitPrice * item.quantity)}`;
      if (item.selectedExtras && item.selectedExtras.length > 0) {
        const extrasStr = item.selectedExtras.map(e => {
          const q = e.qty || 1;
          return `${q > 1 ? `${q}x ` : ''}${e.name} (+${formatMoney(e.price * q)})`;
        }).join(', ');
        line += `\n   ➕ _Extras:_ ${extrasStr}`;
      }
      if (item.comments) {
        line += `\n   📝 _Nota:_ "${item.comments}"`;
      }
      return line;
    }).join('\n');

    let waMessage = `¡Hola Luzam Burgers & Pizzas! 🍔🍕 Quisiera realizar el siguiente pedido:\n\n`;
    waMessage += `📌 *Modalidad:* ${state.orderType === 'delivery' ? '🛵 Delivery a domicilio' : '🛍️ Retiro en local (Take Away)'}\n`;
    waMessage += `👤 *Cliente:* ${name}\n`;
    waMessage += `📞 *Teléfono:* ${phone}\n`;
    if (state.orderType === 'delivery') {
      waMessage += `📍 *Dirección de Entrega:* ${address}\n`;
    }
    waMessage += `💳 *Forma de Pago:* ${payment}\n\n`;
    waMessage += `🛒 *DETALLE DEL PEDIDO:*\n${itemsText}\n\n`;
    waMessage += `------------------------------\n`;
    waMessage += `Subtotal: ${formatMoney(subtotal)}\n`;
    if (discountAmount > 0) {
      waMessage += `Descuento (10% OFF): -${formatMoney(discountAmount)}\n`;
    }
    if (state.orderType === 'delivery') {
      waMessage += `Costo de Envío: ${deliveryFee > 0 ? formatMoney(deliveryFee) : 'GRATIS'}\n`;
    }
    waMessage += `*TOTAL A PAGAR: ${formatMoney(finalTotal)}*\n\n`;
    waMessage += `¿Me confirman la demora aproximada? ¡Muchas gracias!`;

    // Target WhatsApp number (Default to test phone)
    const overrideInput = document.getElementById('admin-whatsapp-override');
    const customPhone = overrideInput ? overrideInput.value.trim() : '+54 9 336 431-2691';
    const cleanPhoneForUrl = formatArgentinePhone(customPhone) || '5493364312691';

    const waUrl = `https://wa.me/${cleanPhoneForUrl}?text=${encodeURIComponent(waMessage)}`;

    // Show Success Modal
    showOrderSuccessModal({
      type: state.orderType === 'delivery' ? 'Delivery a domicilio' : 'Retiro en local (Take Away)',
      clientName: name,
      payment: payment,
      total: formatMoney(finalTotal),
      waUrl: waUrl
    });

    // Clear cart in state & storage
    state.cart = [];
    state.appliedCoupon = null;
    if (couponInput) couponInput.value = '';
    if (couponFeedback) couponFeedback.style.display = 'none';
    saveCartToStorage();
    updateCartUI();

    // Redirect to WhatsApp
    try {
      const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(navigator.userAgent);
      if (isMobile) {
        window.location.href = waUrl;
      } else {
        window.open(waUrl, '_blank');
      }
    } catch (err) {
      console.error('Error opening WhatsApp:', err);
    }
  });

  // INITIAL RESTORE & RENDER
  loadCartFromStorage();
  loadCustomerFromStorage();
  renderMenu();
  updateCartUI();

});
