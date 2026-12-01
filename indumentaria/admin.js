/* ==========================================================================
   NEPTUNE™ — PANEL DE ADMINISTRACIÓN SIMPLIFICADO (admin.js v2.0)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const INVENTORY_STORAGE_KEY = 'neptune_inventory_v6';
  const LOCAL_ORDERS_KEY = 'neptune_local_orders_v1';
  const ADMIN_SESSION_KEY = 'neptune_admin_session_v1';
  const AUTH_USER_KEY = 'neptune_auth_user_v1';
  const TRANSFER_DISCOUNT_PERCENT = 15;

  let products = [];
  let orders = [];
  let users = [];
  let factorySnapshot = [];
  let hasUnsavedCatalogChanges = false;
  let uploadedImageDataUrl = null;

  const STATUS_LABELS = {
    PENDIENTE: 'Pendiente de pago',
    PAGADO: 'Pago acreditado',
    EN_PREPARACION: 'En preparación',
    DESPACHADO: 'En camino',
    ENTREGADO: 'Entregado',
    CANCELADO: 'Cancelado'
  };

  // =========================================================================
  // LOGIN DE ADMINISTRADOR
  // =========================================================================
  const adminGate = document.getElementById('admin-auth-gate');
  const gateErrorMsg = document.getElementById('gate-error-msg');
  const operatorBadge = document.getElementById('admin-operator-name');

  function unlockAdminGate(adminUser) {
    try {
      localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(adminUser));
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(adminUser));
    } catch (e) {}

    adminGate?.classList.add('unlocked');
    if (operatorBadge) {
      operatorBadge.innerHTML = `
        <i data-lucide="user-check" style="width: 14px; height: 14px; color: #38BDF8;"></i>
        <span>${adminUser.name || 'Administrador'}</span>
      `;
    }
    if (window.lucide) lucide.createIcons();
  }

  function checkInitialAdminSession() {
    try {
      const savedAdmin = JSON.parse(localStorage.getItem(ADMIN_SESSION_KEY) || 'null');
      if (savedAdmin && savedAdmin.role === 'admin') {
        unlockAdminGate(savedAdmin);
        return;
      }
      const savedStoreUser = JSON.parse(localStorage.getItem(AUTH_USER_KEY) || 'null');
      if (savedStoreUser && (savedStoreUser.role === 'admin' || ['lucas@neptune.com', 'admin@neptune.com'].includes((savedStoreUser.email || '').toLowerCase()))) {
        savedStoreUser.role = 'admin';
        unlockAdminGate(savedStoreUser);
        return;
      }
    } catch (e) {}
    adminGate?.classList.remove('unlocked');
    if (window.lucide) lucide.createIcons();
  }

  document.getElementById('btn-gate-demo-unlock')?.addEventListener('click', () => {
    const ownerUser = {
      id: 'usr-1001',
      name: 'Lucas Zambiazzo',
      email: 'lucas@neptune.com',
      phone: '+54 9 336 431-2691',
      address: 'Av. Savio 450, San Nicolás',
      postalCode: '2900',
      role: 'admin',
      vipMember: true,
      vipCoupon: 'NEPTUNE10'
    };
    unlockAdminGate(ownerUser);
    showToast('Sesión iniciada como administrador.');
  });

  document.getElementById('form-admin-gate')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = (document.getElementById('gate-email')?.value || '').trim().toLowerCase();
    const password = document.getElementById('gate-password')?.value || '';
    if (gateErrorMsg) gateErrorMsg.style.display = 'none';

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok && data.success && data.user) {
        if (data.user.role === 'admin' || ['lucas@neptune.com', 'admin@neptune.com'].includes(email)) {
          data.user.role = 'admin';
          unlockAdminGate(data.user);
          showToast(`Bienvenido, ${data.user.name}.`);
          return;
        } else {
          if (gateErrorMsg) {
            gateErrorMsg.textContent = 'Esta cuenta es de cliente y no tiene permisos de administración.';
            gateErrorMsg.style.display = 'block';
          }
          return;
        }
      }
    } catch (err) {}

    if ((email === 'lucas@neptune.com' && password === 'neptune123') || (email === 'admin@neptune.com' && password === 'admin123')) {
      unlockAdminGate({
        id: 'usr-1001',
        name: email === 'lucas@neptune.com' ? 'Lucas Zambiazzo' : 'Administrador NEPTUNE™',
        email,
        role: 'admin',
        vipMember: true
      });
      showToast('Sesión iniciada.');
    } else {
      if (gateErrorMsg) {
        gateErrorMsg.textContent = 'Correo o contraseña incorrectos. Podés usar el acceso rápido de arriba.';
        gateErrorMsg.style.display = 'block';
      }
    }
  });

  document.getElementById('btn-admin-logout')?.addEventListener('click', () => {
    try {
      localStorage.removeItem(ADMIN_SESSION_KEY);
      localStorage.removeItem(AUTH_USER_KEY);
    } catch (e) {}
    adminGate?.classList.remove('unlocked');
    showToast('Sesión cerrada.');
  });

  checkInitialAdminSession();

  // =========================================================================
  // STATE & HELPERS
  // =========================================================================
  let orderStatusFilter = 'all';
  let orderSearchQuery = '';
  let catalogGenderFilter = 'all';
  let catalogCategoryFilter = 'all';
  let catalogSearchQuery = '';
  let customerSearchQuery = '';

  function formatMoney(amount) {
    return '$' + Math.round(Number(amount) || 0).toLocaleString('es-AR');
  }

  function showToast(msg) {
    const toast = document.getElementById('admin-toast');
    const text = document.getElementById('admin-toast-text');
    if (!toast || !text) return;
    text.textContent = msg;
    toast.classList.add('show');
    if (window.lucide) lucide.createIcons();
    clearTimeout(window.__adminToastTimer);
    window.__adminToastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  function formatArgentinePhone(phone) {
    if (!phone) return '5493364312691';
    let digits = phone.replace(/[^0-9]/g, '');
    if (digits.startsWith('0')) digits = digits.slice(1);
    if (!digits.startsWith('54')) digits = '549' + digits;
    return digits;
  }

  function syncProductsToLocal(prodList) {
    try {
      localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(prodList));
    } catch (e) {}
  }

  function setUnsavedState(dirty) {
    hasUnsavedCatalogChanges = dirty;
    const bar = document.getElementById('unsaved-changes-bar');
    if (bar) bar.classList.toggle('visible', dirty);
  }

  // =========================================================================
  // CONFIRMATION MODAL (EVITA ERRORES ACCIDENTALES)
  // =========================================================================
  const confirmModal = document.getElementById('admin-confirm-modal');
  const confirmTitle = document.getElementById('confirm-modal-title');
  const confirmMsg = document.getElementById('confirm-modal-message');
  const confirmAcceptBtn = document.getElementById('btn-confirm-accept');
  const confirmCancelBtn = document.getElementById('btn-confirm-cancel');
  const confirmIconWrap = document.getElementById('confirm-icon-wrap');
  let confirmCallback = null;

  function openConfirmModal({ title, message, confirmLabel = 'Confirmar', danger = false, onConfirm }) {
    if (confirmTitle) confirmTitle.textContent = title;
    if (confirmMsg) confirmMsg.textContent = message;
    if (confirmAcceptBtn) {
      confirmAcceptBtn.textContent = confirmLabel;
      confirmAcceptBtn.className = danger ? 'btn-danger' : 'btn-primary';
    }
    if (confirmIconWrap) {
      confirmIconWrap.classList.toggle('danger', danger);
    }
    confirmCallback = onConfirm;
    confirmModal?.classList.add('open');
    if (window.lucide) lucide.createIcons();
  }

  function closeConfirmModal() {
    confirmModal?.classList.remove('open');
    confirmCallback = null;
  }

  confirmCancelBtn?.addEventListener('click', closeConfirmModal);
  confirmAcceptBtn?.addEventListener('click', async () => {
    const fn = confirmCallback;
    closeConfirmModal();
    if (typeof fn === 'function') await fn();
  });

  // =========================================================================
  // TAB SWITCHING (4 SECCIONES)
  // =========================================================================
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  const panels = document.querySelectorAll('.admin-panel');

  function switchTab(tabId) {
    sidebarLinks.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });
    panels.forEach(panel => {
      panel.classList.toggle('active', panel.id === `panel-${tabId}`);
    });
    if (tabId !== 'catalog') {
      setUnsavedState(false);
    }
    if (window.lucide) lucide.createIcons();
  }

  sidebarLinks.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });

  document.querySelectorAll('[data-jump-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-jump-tab')));
  });

  document.getElementById('dash-btn-go-orders')?.addEventListener('click', () => switchTab('orders'));
  document.getElementById('dash-btn-new-prod')?.addEventListener('click', () => openProductEditor(null));
  document.getElementById('btn-open-new-product')?.addEventListener('click', () => openProductEditor(null));

  // Toggle Collapsible Bulk Price Panel
  document.getElementById('btn-toggle-bulk-panel')?.addEventListener('click', () => {
    const panel = document.getElementById('bulk-pricing-panel');
    if (!panel) return;
    panel.style.display = panel.style.display === 'none' ? 'flex' : 'none';
  });

  // =========================================================================
  // DATA LOADING & SYNC
  // =========================================================================
  async function loadAllData(silent = false) {
    try {
      const [prodRes, ordRes, usrRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/admin/orders'),
        fetch('/api/admin/users')
      ]);

      if (prodRes.ok) {
        const pData = await prodRes.json();
        if (Array.isArray(pData.products)) {
          products = pData.products;
          if (factorySnapshot.length === 0) {
            factorySnapshot = JSON.parse(JSON.stringify(products));
          }
          syncProductsToLocal(products);
        }
      }

      if (ordRes.ok) {
        const oData = await ordRes.json();
        if (Array.isArray(oData.orders)) {
          orders = oData.orders;
          try {
            localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
          } catch (e) {}
        }
      }

      if (usrRes.ok) {
        const uData = await usrRes.json();
        if (Array.isArray(uData.users)) {
          users = uData.users;
        }
      }
    } catch (err) {
      try {
        const savedProds = JSON.parse(localStorage.getItem(INVENTORY_STORAGE_KEY) || '[]');
        if (savedProds.length) products = savedProds;
        const savedOrds = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || '[]');
        if (savedOrds.length) orders = savedOrds;
      } catch (e) {}
    }

    setUnsavedState(false);
    renderAll();
    if (!silent) {
      showToast('Datos actualizados.');
    }
  }

  document.getElementById('btn-sync-all')?.addEventListener('click', () => loadAllData(false));

  function renderAll() {
    renderDashboard();
    renderOrders();
    renderCatalogTable();
    renderUsersTable();

    const badgeOrders = document.getElementById('nav-badge-orders');
    const badgeProds = document.getElementById('nav-badge-products');
    const badgeUsers = document.getElementById('nav-badge-users');
    if (badgeOrders) badgeOrders.textContent = orders.length;
    if (badgeProds) badgeProds.textContent = products.length;
    if (badgeUsers) badgeUsers.textContent = users.length;

    if (window.lucide) lucide.createIcons();
  }

  // =========================================================================
  // 1. INICIO (RESUMEN)
  // =========================================================================
  function renderDashboard() {
    const validOrders = orders.filter(o => o.status !== 'CANCELADO');
    const totalRevenue = validOrders.reduce((sum, o) => sum + (Number(o.pricing?.total) || 0), 0);
    const avgTicket = validOrders.length ? Math.round(totalRevenue / validOrders.length) : 0;

    const inPrepCount = orders.filter(o => ['PENDIENTE', 'PAGADO', 'EN_PREPARACION'].includes(o.status)).length;
    const shippedCount = orders.filter(o => o.status === 'DESPACHADO').length;

    let totalUnits = 0;
    let totalStockVal = 0;
    let criticalSizes = [];

    products.forEach(p => {
      Object.entries(p.stock || {}).forEach(([sz, qty]) => {
        const n = Number(qty) || 0;
        totalUnits += n;
        totalStockVal += n * (Number(p.price) || 0);
        if (n <= 1) {
          criticalSizes.push({ prod: p, size: sz, qty: n });
        }
      });
    });

    document.getElementById('kpi-revenue').textContent = formatMoney(totalRevenue);
    document.getElementById('kpi-avg-ticket').textContent = `Promedio por pedido: ${formatMoney(avgTicket)}`;
    document.getElementById('kpi-orders-total').textContent = orders.length;
    document.getElementById('kpi-orders-breakdown').textContent = `${inPrepCount} por despachar · ${shippedCount} en camino`;
    document.getElementById('kpi-stock-units-main').textContent = `${totalUnits} u.`;
    document.getElementById('kpi-stock-value-sub').textContent = `Valor total: ${formatMoney(totalStockVal)}`;
    document.getElementById('kpi-low-stock').textContent = criticalSizes.length;

    const recentContainer = document.getElementById('dash-recent-orders');
    if (recentContainer) {
      const topOrders = orders.slice(0, 5);
      if (!topOrders.length) {
        recentContainer.innerHTML = `<p style="color:var(--text-muted);font-size:0.82rem;">Todavía no hay pedidos registrados.</p>`;
      } else {
        recentContainer.innerHTML = topOrders.map(o => `
          <div class="mini-order-row">
            <div>
              <strong style="color:#38BDF8;font-family:var(--font-mono);font-size:0.82rem;">#${o.id}</strong>
              <span style="display:block;font-size:0.82rem;color:#fff;margin-top:2px;">${o.customer?.name || 'Cliente'} · ${formatMoney(o.pricing?.total || 0)}</span>
              <span style="font-size:0.74rem;color:var(--text-muted);">${(o.items || []).map(i => `${i.quantity || 1}x ${i.name}`).join(', ')}</span>
            </div>
            <span class="order-status-pill ${o.status}">${STATUS_LABELS[o.status] || o.status}</span>
          </div>
        `).join('');
      }
    }

    const lowStockContainer = document.getElementById('dash-low-stock-list');
    if (lowStockContainer) {
      if (!criticalSizes.length) {
        lowStockContainer.innerHTML = `<p style="color:#34D399;font-size:0.82rem;">Todo el catálogo tiene stock disponible.</p>`;
      } else {
        lowStockContainer.innerHTML = criticalSizes.slice(0, 6).map(item => `
          <div class="low-stock-row">
            <div>
              <strong style="font-size:0.83rem;color:#fff;">${item.prod.name}</strong>
              <span style="display:block;font-size:0.74rem;margin-top:2px;color:${item.qty === 0 ? '#F87171' : '#FBBF24'};">
                Talle ${item.size}: ${item.qty === 0 ? 'Sin stock (0 u.)' : 'Última unidad (1 u.)'}
              </span>
            </div>
            <button type="button" class="btn-restock-quick" data-quick-prod="${item.prod.id}" data-quick-size="${item.size}">
              +5 u.
            </button>
          </div>
        `).join('');

        lowStockContainer.querySelectorAll('[data-quick-prod]').forEach(btn => {
          btn.addEventListener('click', async () => {
            const pid = btn.getAttribute('data-quick-prod');
            const sz = btn.getAttribute('data-quick-size');
            const prod = products.find(p => p.id === pid);
            if (!prod) return;
            prod.stock[sz] = (Number(prod.stock[sz]) || 0) + 5;
            syncProductsToLocal(products);
            try {
              await fetch(`/api/admin/products/${pid}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ stock: prod.stock })
              });
            } catch (e) {}
            renderAll();
            showToast(`Se sumaron 5 unidades en talle ${sz} (${prod.name}).`);
          });
        });
      }
    }
  }

  // =========================================================================
  // 2. PEDIDOS Y ENVÍOS
  // =========================================================================
  const statusFilterBtns = document.querySelectorAll('#order-status-filters .filter-pill');
  statusFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      statusFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      orderStatusFilter = btn.getAttribute('data-status') || 'all';
      renderOrders();
    });
  });

  document.getElementById('order-search-input')?.addEventListener('input', (e) => {
    orderSearchQuery = (e.target.value || '').trim().toLowerCase();
    renderOrders();
  });

  function renderOrders() {
    const container = document.getElementById('admin-orders-list');
    if (!container) return;

    const filtered = orders.filter(o => {
      if (orderStatusFilter !== 'all') {
        if (orderStatusFilter === 'EN_PREPARACION') {
          if (!['PAGADO', 'EN_PREPARACION'].includes(o.status)) return false;
        } else if (o.status !== orderStatusFilter) {
          return false;
        }
      }
      if (orderSearchQuery) {
        const hay = `${o.id} ${o.customer?.name || ''} ${o.customer?.phone || ''} ${o.customer?.email || ''}`.toLowerCase();
        if (!hay.includes(orderSearchQuery)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      container.innerHTML = `
        <div class="admin-card" style="text-align:center;padding:36px;color:var(--text-muted);">
          No hay pedidos para mostrar con este filtro.
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(o => {
      const dateStr = new Date(o.createdAt).toLocaleString('es-AR', { dateStyle: 'medium', timeStyle: 'short' });
      const itemsHtml = (o.items || []).map(i => `
        <div class="order-item-line">
          <strong>${i.quantity || 1}x</strong> ${i.name}
          <span class="order-item-variant">Talle ${i.size || 'M'} · ${i.color || 'Único'}</span>
        </div>
      `).join('');

      const cleanPhone = formatArgentinePhone(o.customer?.phone || '');
      const statusText = STATUS_LABELS[o.status] || o.status;
      const waText = `Hola ${o.customer?.name || ''}, te escribimos de NEPTUNE™ por tu pedido #${o.id}. Estado actual: ${statusText}${o.shipping?.trackingCode ? ` (Código de seguimiento: ${o.shipping.trackingCode})` : ''}.`;
      const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waText)}`;

      return `
        <article class="order-dispatch-card" data-order-card="${o.id}">
          <div class="order-card-top">
            <div class="order-id-group">
              <span class="order-code-badge">#${o.id}</span>
              <span class="order-date">${dateStr}</span>
              <span style="font-size:0.78rem;color:var(--text-muted);">· ${o.paymentMethod || 'Tarjeta'}</span>
            </div>
            <div style="display:flex;align-items:center;gap:12px;">
              <strong style="font-family:var(--font-display);font-size:1.1rem;color:#fff;">${formatMoney(o.pricing?.total || 0)}</strong>
              <span class="order-status-pill ${o.status}">${statusText}</span>
            </div>
          </div>

          <div class="order-card-grid">
            <div class="order-col-block">
              <h4>Cliente y entrega</h4>
              <div class="order-customer-name">${o.customer?.name || 'Cliente'}</div>
              <div class="order-meta-list">
                <div class="order-meta-item">
                  <i data-lucide="map-pin" style="width:14px;height:14px;"></i>
                  <span>${o.customer?.address || 'Retiro en Showroom'} ${o.customer?.postalCode ? `(CP ${o.customer.postalCode})` : ''}</span>
                </div>
                <div class="order-meta-item">
                  <i data-lucide="phone" style="width:14px;height:14px;"></i>
                  <span>${o.customer?.phone || 'Sin teléfono'}</span>
                </div>
                <div class="order-meta-item">
                  <i data-lucide="truck" style="width:14px;height:14px;"></i>
                  <span>${o.shipping?.method || 'Correo Argentino'}</span>
                </div>
              </div>
            </div>

            <div class="order-col-block">
              <h4>Prendas (${(o.items || []).length})</h4>
              <div class="order-items-chips">
                ${itemsHtml}
              </div>
            </div>

            <div class="order-controls-box">
              <div class="order-controls-row">
                <div>
                  <label class="control-mini-label">Estado del pedido</label>
                  <select class="admin-select order-status-select" data-oid="${o.id}" style="width:100%;">
                    <option value="PENDIENTE" ${o.status === 'PENDIENTE' ? 'selected' : ''}>Pendiente de pago</option>
                    <option value="PAGADO" ${o.status === 'PAGADO' ? 'selected' : ''}>Pago acreditado</option>
                    <option value="EN_PREPARACION" ${o.status === 'EN_PREPARACION' ? 'selected' : ''}>En preparación</option>
                    <option value="DESPACHADO" ${o.status === 'DESPACHADO' ? 'selected' : ''}>Despachado</option>
                    <option value="ENTREGADO" ${o.status === 'ENTREGADO' ? 'selected' : ''}>Entregado</option>
                    <option value="CANCELADO" ${o.status === 'CANCELADO' ? 'selected' : ''}>Cancelado</option>
                  </select>
                </div>
                <div>
                  <label class="control-mini-label">Código de seguimiento</label>
                  <input type="text" class="admin-input order-tracking-input" data-oid="${o.id}" value="${o.shipping?.trackingCode || ''}" placeholder="Ej: AND-8839201-AR" style="width:100%;">
                </div>
              </div>

              <div class="order-actions-bottom">
                <div style="display:flex;gap:6px;">
                  <a href="${waUrl}" target="_blank" class="btn-wa-customer">
                    <i data-lucide="message-circle" style="width:14px;height:14px;"></i>
                    <span>WhatsApp</span>
                  </a>
                  <a href="order-success.html?orderId=${o.id}&status=${o.paymentStatus}" target="_blank" class="btn-ghost-subtle" style="padding:6px 10px;font-size:0.76rem;">
                    <span>Ver recibo</span>
                  </a>
                </div>
                <button type="button" class="btn-primary btn-save-order" data-oid="${o.id}" style="padding:7px 13px;font-size:0.78rem;">
                  <i data-lucide="check" style="width:14px;height:14px;"></i>
                  <span>Guardar</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('.btn-save-order').forEach(btn => {
      btn.addEventListener('click', async () => {
        const oid = btn.getAttribute('data-oid');
        const card = btn.closest('.order-dispatch-card');
        const statusSel = card?.querySelector('.order-status-select');
        const trackInp = card?.querySelector('.order-tracking-input');
        const newStatus = statusSel?.value || 'PAGADO';
        const newTrack = trackInp?.value.trim() || '';

        const ord = orders.find(x => x.id === oid);
        if (ord) {
          ord.status = newStatus;
          if (!ord.shipping) ord.shipping = {};
          ord.shipping.trackingCode = newTrack || null;
          if (['PAGADO', 'EN_PREPARACION', 'DESPACHADO', 'ENTREGADO'].includes(newStatus)) {
            ord.paymentStatus = 'approved';
          }
        }

        try {
          await fetch(`/api/admin/orders/${encodeURIComponent(oid)}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus, trackingCode: newTrack })
          });
        } catch (e) {}

        try {
          localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
        } catch (e) {}

        renderAll();
        showToast(`Pedido #${oid} actualizado a "${STATUS_LABELS[newStatus] || newStatus}".`);
      });
    });

    if (window.lucide) lucide.createIcons();
  }

  document.getElementById('btn-simulate-order')?.addEventListener('click', async () => {
    const sampleNames = ['Valentín Rossi', 'Martina Gómez', 'Tomás Benítez', 'Camila Pellegrini'];
    const pickName = sampleNames[Math.floor(Math.random() * sampleNames.length)];
    const randProd = products[Math.floor(Math.random() * products.length)] || {
      id: 'nep-1',
      name: 'REMERA BOXY "TRITON ORBIT" 280 GSM',
      price: 34000,
      img: 'assets/remera_boxy_eclipse.jpg?v=4'
    };

    const payload = {
      customer: {
        name: pickName,
        email: `${pickName.split(' ')[0].toLowerCase()}@gmail.com`,
        phone: '+54 9 336 455 8812',
        address: 'Av. Moreno 340, San Nicolás',
        postalCode: '2900'
      },
      shipping: {
        method: 'Andreani Domicilio Express',
        cost: 0,
        trackingCode: `AND-${Math.floor(1000000 + Math.random() * 9000000)}-AR`
      },
      items: [
        {
          id: randProd.id,
          name: randProd.name,
          price: randProd.price,
          quantity: 1,
          size: 'L',
          color: (randProd.colors && randProd.colors[0]) || 'Negro Espacial',
          img: randProd.img
        }
      ],
      pricing: {
        subtotal: randProd.price,
        discount: 0,
        shippingCost: 0,
        total: randProd.price
      },
      paymentMethod: 'Mercado Pago'
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success && data.order) {
        orders.unshift(data.order);
      }
    } catch (e) {}

    renderAll();
    showToast(`Pedido de prueba de ${pickName} creado.`);
  });

  // =========================================================================
  // 3. PRODUCTOS, PRECIOS Y STOCK (TABLA LIMPIA + BARRA DE GUARDADO)
  // =========================================================================
  const genderBtns = document.querySelectorAll('#catalog-gender-filters .filter-pill');
  genderBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      genderBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      catalogGenderFilter = btn.getAttribute('data-gender') || 'all';
      renderCatalogTable();
    });
  });

  document.getElementById('catalog-category-filter')?.addEventListener('change', (e) => {
    catalogCategoryFilter = e.target.value || 'all';
    renderCatalogTable();
  });

  document.getElementById('catalog-search-input')?.addEventListener('input', (e) => {
    catalogSearchQuery = (e.target.value || '').trim().toLowerCase();
    renderCatalogTable();
  });

  function renderCatalogTable() {
    const tbody = document.getElementById('admin-catalog-tbody');
    const countNote = document.getElementById('catalog-count-note');
    if (!tbody) return;

    const filtered = products.filter(p => {
      if (catalogGenderFilter !== 'all' && p.gender !== catalogGenderFilter) return false;
      if (catalogCategoryFilter !== 'all' && p.category !== catalogCategoryFilter) return false;
      if (catalogSearchQuery) {
        const hay = `${p.name} ${p.sku} ${p.categoryLabel || ''}`.toLowerCase();
        if (!hay.includes(catalogSearchQuery)) return false;
      }
      return true;
    });

    if (countNote) {
      countNote.textContent = `Mostrando ${filtered.length} de ${products.length} prendas`;
    }

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:34px;color:var(--text-muted);">No se encontraron prendas con ese filtro.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(p => {
      const sizesHtml = Object.entries(p.stock || {}).map(([sz, qty]) => {
        const n = Number(qty) || 0;
        const statusClass = n === 0 ? 'out' : (n <= 1 ? 'low' : '');
        return `
          <label class="size-stock-pill ${statusClass}">
            <span>${sz}</span>
            <input type="number" min="0" max="999" class="cat-stock-inp" data-pid="${p.id}" data-size="${sz}" value="${n}">
          </label>
        `;
      }).join('');

      return `
        <tr data-prod-row="${p.id}">
          <td>
            <div class="prod-cell">
              <img src="${p.img}" alt="${p.name}" class="prod-thumb">
              <div>
                <div class="prod-title-text">${p.name}</div>
                <div class="prod-meta-row">
                  <span>${p.gender === 'mujer' ? 'Mujer' : 'Hombre'}</span>
                  <span>·</span>
                  <span>${p.sku}</span>
                  ${p.badge ? `<span class="prod-badge-mini">${p.badge}</span>` : ''}
                </div>
              </div>
            </div>
          </td>
          <td>
            <div class="price-cell-stack">
              <input type="number" min="500" step="500" class="table-num-inp cat-price-inp" data-pid="${p.id}" value="${p.price}" aria-label="Precio de ${p.name}">
              ${p.oldPrice ? `<span class="old-price-note">Antes: <del>${formatMoney(p.oldPrice)}</del></span>` : ''}
            </div>
          </td>
          <td>
            <div class="sizes-editor-group">
              ${sizesHtml}
            </div>
          </td>
          <td>
            <div class="row-actions">
              <button type="button" class="btn-row-edit" data-edit-pid="${p.id}">
                <i data-lucide="pencil" style="width: 13px; height: 13px;"></i>
                <span>Editar</span>
              </button>
              <button type="button" class="btn-icon-only delete" data-del-pid="${p.id}" title="Eliminar prenda">
                <i data-lucide="trash-2" style="width: 15px; height: 15px;"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    // Mark unsaved changes when editing price or stock inline
    tbody.querySelectorAll('.cat-price-inp, .cat-stock-inp').forEach(inp => {
      inp.addEventListener('input', () => setUnsavedState(true));
    });

    // Open Product Editor Modal
    tbody.querySelectorAll('[data-edit-pid]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-edit-pid');
        const prod = products.find(x => x.id === pid);
        if (prod) openProductEditor(prod);
      });
    });

    // Delete with Confirmation Modal
    tbody.querySelectorAll('[data-del-pid]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-del-pid');
        const prod = products.find(x => x.id === pid);
        if (!prod) return;

        openConfirmModal({
          title: '¿Eliminar esta prenda?',
          message: `"${prod.name}" se quitará del catálogo público de la tienda.`,
          confirmLabel: 'Sí, eliminar',
          danger: true,
          onConfirm: async () => {
            products = products.filter(x => x.id !== pid);
            syncProductsToLocal(products);
            try {
              await fetch(`/api/admin/products/${encodeURIComponent(pid)}`, { method: 'DELETE' });
            } catch (e) {}
            renderAll();
            showToast(`Prenda eliminada del catálogo.`);
          }
        });
      });
    });

    if (window.lucide) lucide.createIcons();
  }

  function collectCatalogInputsFromDOM() {
    document.querySelectorAll('.cat-price-inp').forEach(inp => {
      const p = products.find(x => x.id === inp.getAttribute('data-pid'));
      const val = parseInt(inp.value, 10);
      if (p && !isNaN(val) && val > 0) p.price = val;
    });

    document.querySelectorAll('.cat-stock-inp').forEach(inp => {
      const p = products.find(x => x.id === inp.getAttribute('data-pid'));
      const sz = inp.getAttribute('data-size');
      const val = Math.max(0, parseInt(inp.value, 10) || 0);
      if (p && sz) p.stock[sz] = val;
    });
  }

  async function persistFullCatalog(toastMessage) {
    syncProductsToLocal(products);
    try {
      await fetch('/api/admin/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ products })
      });
    } catch (e) {}
    setUnsavedState(false);
    renderAll();
    showToast(toastMessage || 'Cambios guardados en la tienda.');
  }

  document.getElementById('btn-save-all-catalog')?.addEventListener('click', () => {
    collectCatalogInputsFromDOM();
    persistFullCatalog('Precios y stock actualizados en la tienda.');
  });

  document.getElementById('btn-discard-catalog')?.addEventListener('click', () => {
    setUnsavedState(false);
    renderCatalogTable();
    showToast('Cambios descartados.');
  });

  // Bulk Price Adjuster WITH Confirmation
  function requestBulkPercentage(pctValue) {
    const pct = Number(pctValue);
    if (isNaN(pct) || pct === 0) {
      showToast('Ingresá un porcentaje distinto de 0.');
      return;
    }

    const scopeSelect = document.getElementById('bulk-scope-select');
    const scope = scopeSelect?.value || 'all';
    const scopeLabel = scopeSelect?.options[scopeSelect.selectedIndex]?.text || 'Toda la tienda';

    const matching = products.filter(p => {
      if (scope.startsWith('gender:')) return p.gender === scope.split(':')[1];
      if (scope.startsWith('cat:')) return p.category === scope.split(':')[1];
      return true;
    });

    const sign = pct > 0 ? `+${pct}%` : `${pct}%`;
    openConfirmModal({
      title: `¿Aplicar ${sign} a ${matching.length} prendas?`,
      message: `Se actualizarán los precios de "${scopeLabel}" redondeando a $500.`,
      confirmLabel: `Aplicar ${sign}`,
      danger: false,
      onConfirm: async () => {
        collectCatalogInputsFromDOM();
        const factor = 1 + pct / 100;
        matching.forEach(p => {
          p.price = Math.max(500, Math.round((p.price * factor) / 500) * 500);
          if (p.oldPrice) {
            p.oldPrice = Math.max(500, Math.round((p.oldPrice * factor) / 500) * 500);
          }
        });
        await persistFullCatalog(`Precios actualizados (${sign}) en ${matching.length} prendas.`);
      }
    });
  }

  document.querySelectorAll('[data-bulk-pct]').forEach(btn => {
    btn.addEventListener('click', () => requestBulkPercentage(btn.getAttribute('data-bulk-pct')));
  });

  document.getElementById('btn-apply-bulk-pct')?.addEventListener('click', () => {
    requestBulkPercentage(document.getElementById('bulk-percent-input')?.value);
  });

  // Factory Reset WITH Confirmation
  document.getElementById('btn-factory-reset')?.addEventListener('click', () => {
    if (!factorySnapshot.length) return;
    openConfirmModal({
      title: '¿Restaurar el catálogo original?',
      message: 'Se volverán a cargar los precios y el stock iniciales de demostración. Los cambios actuales se perderán.',
      confirmLabel: 'Sí, restaurar',
      danger: true,
      onConfirm: async () => {
        products = JSON.parse(JSON.stringify(factorySnapshot));
        await persistFullCatalog('Catálogo restaurado a los valores originales.');
      }
    });
  });

  // =========================================================================
  // 4. MODAL ÚNICO: CREAR O EDITAR PRENDA
  // =========================================================================
  const editorModal = document.getElementById('product-editor-modal');
  const peForm = document.getElementById('form-product-editor');
  const peId = document.getElementById('pe-id');
  const peName = document.getElementById('pe-name');
  const peGender = document.getElementById('pe-gender');
  const peCategory = document.getElementById('pe-category');
  const pePrice = document.getElementById('pe-price');
  const peOldPrice = document.getElementById('pe-old-price');
  const peColorName = document.getElementById('pe-color-name');
  const peColorHex = document.getElementById('pe-color-hex');
  const peBadge = document.getElementById('pe-badge');
  const peDesc = document.getElementById('pe-desc');
  const peSku = document.getElementById('pe-sku');
  const peCatLabel = document.getElementById('pe-cat-label');
  const peImgPreset = document.getElementById('pe-img-preset');
  const peFileUpload = document.getElementById('pe-file-upload');
  const peFileLabel = document.getElementById('pe-file-label');

  function updateEditorPreview() {
    const nameVal = peName?.value.trim() || 'Nombre de la prenda';
    const priceVal = Number(pePrice?.value) || 0;
    const oldVal = Number(peOldPrice?.value) || 0;
    const badgeVal = peBadge?.value.trim() || '';
    const imgSrc = uploadedImageDataUrl || peImgPreset?.value || 'assets/remera_boxy_eclipse.jpg?v=4';

    const previewImg = document.getElementById('pe-preview-img');
    const previewName = document.getElementById('pe-preview-name');
    const previewPrice = document.getElementById('pe-preview-price');
    const previewOld = document.getElementById('pe-preview-old');
    const previewBadge = document.getElementById('pe-preview-badge');
    const priceHelper = document.getElementById('pe-price-helper');

    if (previewImg) previewImg.src = imgSrc;
    if (previewName) previewName.textContent = nameVal;
    if (previewPrice) previewPrice.textContent = formatMoney(priceVal);
    if (previewOld) {
      previewOld.style.display = oldVal > priceVal ? 'inline' : 'none';
      previewOld.textContent = formatMoney(oldVal);
    }
    if (previewBadge) {
      previewBadge.style.display = badgeVal ? 'inline-block' : 'none';
      previewBadge.textContent = badgeVal;
    }
    if (priceHelper) {
      const transf = Math.round(priceVal * (1 - TRANSFER_DISCOUNT_PERCENT / 100));
      const cuota = Math.round(priceVal / 6);
      priceHelper.innerHTML = `Con 15% OFF por transferencia: <strong>${formatMoney(transf)}</strong> · 6 cuotas sin interés de <strong>${formatMoney(cuota)}</strong>`;
    }
  }

  function openProductEditor(prod) {
    uploadedImageDataUrl = null;
    if (peFileUpload) peFileUpload.value = '';
    if (peFileLabel) peFileLabel.textContent = 'Elegir imagen (JPG, PNG o WebP)';

    const isEdit = Boolean(prod);
    document.getElementById('pe-modal-title').textContent = isEdit ? 'Editar prenda' : 'Nueva prenda';
    document.getElementById('pe-modal-subtitle').textContent = isEdit
      ? 'Modificá los datos que necesites y guardá los cambios.'
      : 'Completá los datos básicos para publicarla en la tienda.';
    document.getElementById('pe-submit-label').textContent = isEdit ? 'Guardar cambios' : 'Publicar prenda';
    const exampleBtn = document.getElementById('btn-fill-example');
    if (exampleBtn) exampleBtn.style.display = isEdit ? 'none' : 'inline';

    if (isEdit) {
      peId.value = prod.id;
      peName.value = prod.name || '';
      peGender.value = prod.gender || 'hombre';
      peCategory.value = prod.category || 'remeras';
      pePrice.value = prod.price || '';
      peOldPrice.value = prod.oldPrice || '';
      peColorName.value = (prod.colors && prod.colors[0]) || 'Negro';
      peColorHex.value = (prod.colorHex && prod.colors && prod.colorHex[prod.colors[0]]) || '#14161B';
      peBadge.value = prod.badge || '';
      peDesc.value = prod.desc || '';
      peSku.value = prod.sku || '';
      peCatLabel.value = prod.categoryLabel || '';

      // Stock inputs
      document.getElementById('pe-stock-s').value = prod.stock?.S ?? prod.stock?.['ÚNICO'] ?? 0;
      document.getElementById('pe-stock-m').value = prod.stock?.M ?? 0;
      document.getElementById('pe-stock-l').value = prod.stock?.L ?? 0;
      document.getElementById('pe-stock-xl').value = prod.stock?.XL ?? 0;

      // Match preset or keep current image URL
      const hasOption = Array.from(peImgPreset.options).some(opt => opt.value === prod.img);
      if (hasOption) {
        peImgPreset.value = prod.img;
      } else {
        uploadedImageDataUrl = prod.img;
      }
    } else {
      peForm?.reset();
      peId.value = '';
      peColorHex.value = '#14161B';
      document.getElementById('pe-stock-s').value = 4;
      document.getElementById('pe-stock-m').value = 6;
      document.getElementById('pe-stock-l').value = 5;
      document.getElementById('pe-stock-xl').value = 3;
    }

    updateEditorPreview();
    editorModal?.classList.add('open');
    if (window.lucide) lucide.createIcons();
  }

  function closeProductEditor() {
    editorModal?.classList.remove('open');
  }

  document.getElementById('btn-close-product-modal')?.addEventListener('click', closeProductEditor);
  document.getElementById('btn-cancel-product-modal')?.addEventListener('click', closeProductEditor);

  document.getElementById('btn-fill-example')?.addEventListener('click', () => {
    peName.value = 'REMERA BOXY "SUPERNOVA" 300 GSM';
    peGender.value = 'hombre';
    peCategory.value = 'remeras';
    pePrice.value = 39500;
    peOldPrice.value = 46000;
    peColorName.value = 'Negro Espacial';
    peBadge.value = 'NUEVO DROP';
    peDesc.value = 'Confeccionada en algodón peinado pesado 300 GSM con costuras reforzadas y calce boxy.';
    updateEditorPreview();
  });

  [peName, pePrice, peOldPrice, peBadge, peImgPreset].forEach(el => {
    el?.addEventListener('input', () => {
      if (el === peImgPreset) uploadedImageDataUrl = null;
      updateEditorPreview();
    });
    el?.addEventListener('change', () => {
      if (el === peImgPreset) uploadedImageDataUrl = null;
      updateEditorPreview();
    });
  });

  // Local image upload preview
  peFileUpload?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (peFileLabel) peFileLabel.textContent = file.name;
    const reader = new FileReader();
    reader.onload = () => {
      uploadedImageDataUrl = reader.result;
      updateEditorPreview();
    };
    reader.readAsDataURL(file);
  });

  peForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const editingId = peId.value.trim();
    const colorName = peColorName.value.trim() || 'Negro';
    const colorHex = peColorHex.value || '#14161B';
    const imgPath = uploadedImageDataUrl || peImgPreset.value || 'assets/remera_boxy_eclipse.jpg?v=4';
    const category = peCategory.value || 'remeras';

    const autoCatLabels = {
      remeras: 'Algodón Peinado 280 GSM',
      hoodies: 'Frisa Pesada 450 GSM',
      pantalones: 'Corte Relajado',
      camperas: 'Abrigo Técnico',
      accesorios: 'Accesorio Oficial'
    };

    const stockObj = category === 'accesorios'
      ? { 'ÚNICO': Math.max(0, parseInt(document.getElementById('pe-stock-s').value, 10) || 5) }
      : {
          S: Math.max(0, parseInt(document.getElementById('pe-stock-s').value, 10) || 0),
          M: Math.max(0, parseInt(document.getElementById('pe-stock-m').value, 10) || 0),
          L: Math.max(0, parseInt(document.getElementById('pe-stock-l').value, 10) || 0),
          XL: Math.max(0, parseInt(document.getElementById('pe-stock-xl').value, 10) || 0)
        };

    const skuVal = peSku.value.trim().toUpperCase() || `NEP-${Math.floor(1000 + Math.random() * 9000)}`;
    const priceVal = Number(pePrice.value) || 35000;
    const oldPriceVal = Number(peOldPrice.value) || null;

    if (editingId) {
      const target = products.find(p => p.id === editingId);
      if (target) {
        target.name = peName.value.trim();
        target.sku = skuVal;
        target.gender = peGender.value;
        target.category = category;
        target.categoryLabel = peCatLabel.value.trim() || target.categoryLabel || autoCatLabels[category];
        target.price = priceVal;
        target.oldPrice = oldPriceVal && oldPriceVal > priceVal ? oldPriceVal : null;
        target.badge = peBadge.value.trim() || null;
        target.img = imgPath;
        target.desc = peDesc.value.trim();
        target.stock = stockObj;
        if (!target.colors || !target.colors.length) {
          target.colors = [colorName];
          target.colorImages = { [colorName]: imgPath };
          target.colorHex = { [colorName]: colorHex };
        }
      }
      await persistFullCatalog(`"${peName.value.trim()}" actualizada correctamente.`);
    } else {
      const payload = {
        name: peName.value.trim(),
        sku: skuVal,
        gender: peGender.value,
        category,
        categoryLabel: peCatLabel.value.trim() || autoCatLabels[category],
        price: priceVal,
        oldPrice: oldPriceVal && oldPriceVal > priceVal ? oldPriceVal : null,
        badge: peBadge.value.trim() || null,
        img: imgPath,
        colors: [colorName],
        colorImages: { [colorName]: imgPath },
        colorHex: { [colorName]: colorHex },
        stock: stockObj,
        desc: peDesc.value.trim() || 'Prenda de colección oficial NEPTUNE™.'
      };

      try {
        const res = await fetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (data.success && Array.isArray(data.products)) {
          products = data.products;
        } else {
          products.unshift({ id: `nep-custom-${Date.now().toString().slice(-4)}`, ...payload });
        }
      } catch (err) {
        products.unshift({ id: `nep-custom-${Date.now().toString().slice(-4)}`, ...payload });
      }

      syncProductsToLocal(products);
      renderAll();
      showToast(`"${payload.name}" publicada en la tienda.`);
    }

    closeProductEditor();
    switchTab('catalog');
  });

  // =========================================================================
  // 5. CLIENTES
  // =========================================================================
  document.getElementById('customer-search-input')?.addEventListener('input', (e) => {
    customerSearchQuery = (e.target.value || '').trim().toLowerCase();
    renderUsersTable();
  });

  function renderUsersTable() {
    const tbody = document.getElementById('admin-users-tbody');
    if (!tbody) return;

    const filtered = users.filter(u => {
      if (!customerSearchQuery) return true;
      const hay = `${u.name || ''} ${u.email || ''} ${u.phone || ''}`.toLowerCase();
      return hay.includes(customerSearchQuery);
    });

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--text-muted);">No hay clientes para mostrar.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(u => {
      const cleanPhone = formatArgentinePhone(u.phone || '');
      const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hola ${u.name || ''}, te escribimos de NEPTUNE™.`)}`;
      return `
        <tr>
          <td>
            <strong style="color:#fff;">${u.name || 'Miembro VIP'}</strong>
          </td>
          <td style="color:#38BDF8;">${u.email}</td>
          <td>${u.phone || '<span style="color:var(--text-muted);">—</span>'}</td>
          <td>${u.address ? `${u.address} (CP ${u.postalCode || '2900'})` : '<span style="color:var(--text-muted);">Suscriptor Newsletter</span>'}</td>
          <td>
            <span style="font-size:0.74rem;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(16,185,129,0.12);color:#34D399;border:1px solid rgba(16,185,129,0.28);">
              ${u.vipCoupon || 'NEPTUNE10'} (10% OFF)
            </span>
          </td>
          <td style="text-align:right;">
            ${u.phone ? `<a href="${waUrl}" target="_blank" class="btn-wa-customer">WhatsApp</a>` : '<span style="font-size:0.76rem;color:var(--text-muted);">Solo email</span>'}
          </td>
        </tr>
      `;
    }).join('');
  }

  // Close modals with Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductEditor();
      closeConfirmModal();
    }
  });

  // Initial Load
  loadAllData(true);
});
