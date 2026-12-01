const express = require('express');
const router = express.Router();
const stockService = require('../services/stockService');
const orderService = require('../services/orderService');
const mpService = require('../services/mercadoPagoService');
const userService = require('../services/userService');

/**
 * Health check & configuration status
 */
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'NEPTUNE™ E-Commerce Backend Engine',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    mercadoPago: {
      configured: mpService.isConfigured(),
      mode: mpService.isConfigured() ? 'live_credentials' : 'sandbox_simulation'
    }
  });
});

/**
 * Get all catalog products with real stock
 */
router.get('/products', (req, res) => {
  const products = stockService.getAllProducts();
  res.json({ success: true, count: products.length, products });
});

/**
 * Get single product by ID or SKU
 */
router.get('/products/:id', (req, res) => {
  const product = stockService.getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Producto no encontrado' });
  }
  res.json({ success: true, product });
});

/**
 * Create Mercado Pago Checkout Preference (Checkout Pro)
 */
router.post('/checkout/preference', async (req, res) => {
  try {
    const { items, customer, shipping, pricing } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ success: false, message: 'El carrito no contiene productos' });
    }

    // 1. Create order in PENDIENTE status
    const orderResult = orderService.createOrder({
      customer,
      shipping,
      items,
      pricing,
      paymentMethod: 'mercadopago',
      paymentStatus: 'pending',
      status: 'PENDIENTE'
    });

    if (!orderResult.success) {
      return res.status(500).json({ success: false, message: 'Error al registrar orden inicial' });
    }

    const order = orderResult.order;

    // 2. Request preference from Mercado Pago service
    const mpResult = await mpService.createCheckoutPreference({
      items,
      payer: customer,
      shippingCost: shipping?.cost || 0,
      discount: pricing?.discount || 0,
      orderId: order.id
    });

    res.json({
      success: true,
      orderId: order.id,
      preferenceId: mpResult.preferenceId,
      initPoint: mpResult.initPoint,
      sandboxInitPoint: mpResult.sandboxInitPoint,
      mode: mpResult.mode
    });
  } catch (err) {
    console.error('Error en /checkout/preference:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * Process Direct Card Payment (Seamless Checkout)
 */
router.post('/checkout/process-card', async (req, res) => {
  try {
    const { card, customer, shipping, items, pricing } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ success: false, message: 'El carrito se encuentra vacío' });
    }

    // Process payment through gateway
    const paymentResult = await mpService.processDirectCardPayment({
      card,
      payer: customer,
      items,
      shipping,
      total: pricing?.total || 0,
      orderId: null
    });

    if (!paymentResult.success) {
      return res.status(400).json(paymentResult);
    }

    // Payment succeeded -> Create order with status 'approved' and auto-deduct inventory
    const orderResult = orderService.createOrder({
      customer,
      shipping,
      items,
      pricing: {
        ...pricing,
        installments: `${card.installments} cuota${Number(card.installments) > 1 ? 's' : ''}`
      },
      paymentMethod: `Tarjeta ${paymentResult.cardBrand} (terminada en ${paymentResult.lastFour})`,
      paymentStatus: 'approved',
      paymentId: paymentResult.paymentId,
      authorizationCode: paymentResult.authorizationCode,
      status: 'PAGADO'
    });

    res.json({
      success: true,
      status: 'approved',
      order: orderResult.order,
      paymentId: paymentResult.paymentId,
      authorizationCode: paymentResult.authorizationCode,
      receiptUrl: `/indumentaria/order-success.html?orderId=${orderResult.order.id}&status=approved`
    });
  } catch (err) {
    console.error('Error en /checkout/process-card:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * Create Manual Order (Transferencia con 15% OFF o Efectivo)
 */
router.post('/orders', (req, res) => {
  try {
    const { customer, shipping, items, pricing, paymentMethod } = req.body;

    const result = orderService.createOrder({
      customer,
      shipping,
      items,
      pricing,
      paymentMethod: paymentMethod || 'transferencia',
      paymentStatus: 'pending',
      status: 'PENDIENTE'
    });

    if (!result.success) {
      return res.status(500).json({ success: false, message: result.error });
    }

    res.json({
      success: true,
      order: result.order,
      receiptUrl: `/indumentaria/order-success.html?orderId=${result.order.id}&status=pending`
    });
  } catch (err) {
    console.error('Error al crear orden manual:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * Get Orders by Customer Email
 */
router.get('/orders/user/:email', (req, res) => {
  const email = (req.params.email || '').trim().toLowerCase();
  const allOrders = orderService.getAllOrders();
  const userOrders = allOrders.filter(o => (o.customer?.email || '').toLowerCase() === email);
  res.json({ success: true, count: userOrders.length, orders: userOrders });
});

/**
 * Get Order by ID (Customer Receipt & Status Tracking)
 */
router.get('/orders/:id', (req, res) => {
  const order = orderService.getOrderById(req.params.id.trim().toUpperCase());
  if (!order) {
    return res.status(404).json({ success: false, message: 'Orden no encontrada' });
  }
  res.json({ success: true, order });
});

/**
 * User Authentication: Register
 */
router.post('/auth/register', (req, res) => {
  const result = userService.registerUser(req.body || {});
  if (!result.success) {
    return res.status(400).json(result);
  }
  res.json(result);
});

/**
 * User Authentication: Login
 */
router.post('/auth/login', (req, res) => {
  const result = userService.loginUser(req.body || {});
  if (!result.success) {
    return res.status(401).json(result);
  }
  res.json(result);
});

/**
 * User Profile Update
 */
router.put('/auth/profile', (req, res) => {
  const { id, ...fields } = req.body || {};
  const result = userService.updateUserProfile(id, fields);
  if (!result.success) {
    return res.status(400).json(result);
  }
  res.json(result);
});

/**
 * Club Neptune VIP Subscription (10% OFF Coupon)
 */
router.post('/vip/subscribe', (req, res) => {
  const { email } = req.body || {};
  if (!email || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'Ingresá un email válido.' });
  }
  userService.subscribeVipEmail(email);
  res.json({
    success: true,
    couponCode: 'NEPTUNE10',
    discountPercent: 10,
    message: '¡Bienvenido al Club Neptune VIP! Tu cupón del 10% OFF está listo.'
  });
});

/**
 * Admin: Get all orders
 */
router.get('/admin/orders', (req, res) => {
  const orders = orderService.getAllOrders();
  res.json({ success: true, count: orders.length, orders });
});

/**
 * Admin: Update Order Status & Tracking Code
 */
router.patch('/admin/orders/:id', (req, res) => {
  const { status, paymentStatus, trackingCode, shippingMethod } = req.body || {};
  const result = orderService.updateOrderStatus(req.params.id, {
    ...(status !== undefined && { status }),
    ...(paymentStatus !== undefined && { paymentStatus }),
    ...(trackingCode !== undefined && { trackingCode }),
    ...(shippingMethod !== undefined && { shippingMethod })
  });

  if (!result.success) {
    return res.status(400).json(result);
  }

  res.json(result);
});

/**
 * Admin: Update Product Stock
 */
router.post('/admin/stock', (req, res) => {
  const { productId, stock } = req.body;
  if (!productId || !stock) {
    return res.status(400).json({ success: false, message: 'productId y stock son requeridos' });
  }
  const result = stockService.setProductStock(productId, stock);
  res.json(result);
});

/**
 * Admin: Update single product (price, oldPrice, badge, name, stock, etc.)
 */
router.put('/admin/products/:id', (req, res) => {
  const result = stockService.updateProduct(req.params.id, req.body || {});
  if (!result.success) {
    return res.status(400).json(result);
  }
  res.json(result);
});

/**
 * Admin: Create new product
 */
router.post('/admin/products', (req, res) => {
  const result = stockService.createProduct(req.body || {});
  if (!result.success) {
    return res.status(400).json(result);
  }
  res.json(result);
});

/**
 * Admin: Delete product
 */
router.delete('/admin/products/:id', (req, res) => {
  const result = stockService.deleteProduct(req.params.id);
  if (!result.success) {
    return res.status(400).json(result);
  }
  res.json(result);
});

/**
 * Admin: Bulk adjust prices by percentage
 */
router.post('/admin/products/bulk-price', (req, res) => {
  const result = stockService.bulkAdjustPrices(req.body || {});
  if (!result.success) {
    return res.status(400).json(result);
  }
  res.json(result);
});

/**
 * Admin: Replace/Sync full catalog
 */
router.put('/admin/products', (req, res) => {
  const { products } = req.body || {};
  const result = stockService.saveAllProducts(products);
  if (!result.success) {
    return res.status(400).json(result);
  }
  res.json(result);
});

/**
 * Admin: Get all registered users & VIP subscribers
 */
router.get('/admin/users', (req, res) => {
  const users = userService.getAllSafeUsers();
  res.json({ success: true, count: users.length, users });
});

/**
 * Admin: Dashboard Summary KPIs
 */
router.get('/admin/summary', (req, res) => {
  const orders = orderService.getAllOrders();
  const products = stockService.getAllProducts();
  const users = userService.getAllSafeUsers();

  const totalRevenue = orders
    .filter(o => o.status !== 'CANCELADO')
    .reduce((sum, o) => sum + (Number(o.pricing?.total) || 0), 0);

  let totalUnits = 0;
  let totalStockValuation = 0;
  let lowStockSizes = 0;

  products.forEach(p => {
    Object.values(p.stock || {}).forEach(qty => {
      const n = Number(qty) || 0;
      totalUnits += n;
      totalStockValuation += n * (Number(p.price) || 0);
      if (n <= 1) lowStockSizes++;
    });
  });

  res.json({
    success: true,
    kpis: {
      ordersCount: orders.length,
      totalRevenue,
      avgTicket: orders.length ? Math.round(totalRevenue / orders.length) : 0,
      pendingOrders: orders.filter(o => o.status === 'PENDIENTE' || o.status === 'PAGADO' || o.status === 'EN_PREPARACION').length,
      shippedOrders: orders.filter(o => o.status === 'DESPACHADO').length,
      deliveredOrders: orders.filter(o => o.status === 'ENTREGADO').length,
      productsCount: products.length,
      totalUnits,
      totalStockValuation,
      lowStockSizes,
      usersCount: users.length
    }
  });
});

/**
 * Mercado Pago IPN / Webhook Handler
 */
router.post('/webhook/mercadopago', async (req, res) => {
  try {
    const { type, data } = req.body;
    console.log('[Mercado Pago Webhook Received]:', type, data?.id);

    // If payment event, we could verify with Mercado Pago API and update order status
    if (type === 'payment' && data?.id) {
      // In production with token, fetch payment and update corresponding order
      console.log(`Pago ${data.id} notificado por Mercado Pago.`);
    }

    res.status(200).send('OK');
  } catch (err) {
    console.error('Error en webhook Mercado Pago:', err);
    res.status(500).send('Error');
  }
});

module.exports = router;

