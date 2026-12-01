const { updateStock } = require('./stockService');
const { readJson, writeJson } = require('./jsonStore');

const ORDERS_FILE = 'orders.json';

function getAllOrders() {
  return readJson(ORDERS_FILE, []);
}

function getOrderById(orderId) {
  const orders = getAllOrders();
  const normalized = (orderId || '').trim().toUpperCase();
  return orders.find(o => (o.id || '').toUpperCase() === normalized);
}

function generateOrderId() {
  const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `NEP-${dateStr}-${randomNum}`;
}

function createOrder(orderData) {
  try {
    const orders = getAllOrders();
    const orderId = orderData.id || generateOrderId();

    const newOrder = {
      id: orderId,
      createdAt: new Date().toISOString(),
      status: orderData.status || 'PENDIENTE', // PENDIENTE, PAGADO, EN_PREPARACION, DESPACHADO, ENTREGADO, CANCELADO
      paymentMethod: orderData.paymentMethod || 'mercadopago', // mercadopago, tarjeta, transferencia, efectivo
      paymentStatus: orderData.paymentStatus || 'pending', // pending, approved, rejected
      paymentId: orderData.paymentId || null,
      authorizationCode: orderData.authorizationCode || null,
      customer: {
        name: orderData.customer?.name || '',
        email: orderData.customer?.email || '',
        phone: orderData.customer?.phone || '',
        dni: orderData.customer?.dni || '',
        address: orderData.customer?.address || '',
        city: orderData.customer?.city || '',
        postalCode: orderData.customer?.postalCode || '',
        notes: orderData.customer?.notes || ''
      },
      shipping: {
        method: orderData.shipping?.method || 'Envío Estándar',
        cost: Number(orderData.shipping?.cost) || 0,
        trackingCode: orderData.shipping?.trackingCode || null
      },
      items: (orderData.items || []).map(item => ({
        id: item.id,
        name: item.name || item.title,
        price: Number(item.price || item.unit_price) || 0,
        quantity: Number(item.quantity) || 1,
        size: item.size || 'M',
        color: item.color || 'Default',
        img: item.img || item.picture_url || ''
      })),
      pricing: {
        subtotal: Number(orderData.pricing?.subtotal) || 0,
        discount: Number(orderData.pricing?.discount) || 0,
        shippingCost: Number(orderData.shipping?.cost) || 0,
        total: Number(orderData.pricing?.total) || 0,
        installments: orderData.pricing?.installments || '1 pago'
      }
    };

    // If payment is approved, deduct real stock
    if (newOrder.paymentStatus === 'approved') {
      newOrder.items.forEach(item => {
        updateStock(item.id, item.size, item.quantity);
      });
    }

    orders.unshift(newOrder); // Most recent first
    writeJson(ORDERS_FILE, orders);

    return { success: true, order: newOrder };
  } catch (err) {
    console.error('Error al crear orden:', err);
    return { success: false, error: err.message };
  }
}

function updateOrderStatus(orderId, updateFields) {
  try {
    const orders = getAllOrders();
    const normalized = (orderId || '').trim().toUpperCase();
    const index = orders.findIndex(o => (o.id || '').toUpperCase() === normalized);
    if (index === -1) return { success: false, message: 'Orden no encontrada' };

    const current = orders[index];
    const wasPending = current.paymentStatus !== 'approved';

    const nextStatus = updateFields.status || current.status;
    let nextPaymentStatus = updateFields.paymentStatus || current.paymentStatus;
    if (['PAGADO', 'EN_PREPARACION', 'DESPACHADO', 'ENTREGADO'].includes(nextStatus)) {
      nextPaymentStatus = 'approved';
    } else if (nextStatus === 'PENDIENTE' && !updateFields.paymentStatus) {
      nextPaymentStatus = 'pending';
    }

    const isNowApproved = nextPaymentStatus === 'approved';

    // If order was just approved, decrement stock
    if (wasPending && isNowApproved) {
      (current.items || []).forEach(item => {
        updateStock(item.id, item.size, item.quantity);
      });
    }

    const updatedShipping = {
      ...(current.shipping || {}),
      ...(updateFields.trackingCode !== undefined && { trackingCode: updateFields.trackingCode || null }),
      ...(updateFields.shippingMethod !== undefined && { method: updateFields.shippingMethod })
    };

    orders[index] = {
      ...current,
      status: nextStatus,
      paymentStatus: nextPaymentStatus,
      shipping: updatedShipping,
      updatedAt: new Date().toISOString()
    };

    writeJson(ORDERS_FILE, orders);
    return { success: true, order: orders[index] };
  } catch (err) {
    console.error('Error al actualizar orden:', err);
    return { success: false, error: err.message };
  }
}

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrderStatus
};

