const { readJson, writeJson } = require('./jsonStore');

const PRODUCTS_FILE = 'products.json';

function getAllProducts() {
  return readJson(PRODUCTS_FILE, []);
}

function saveAllProducts(products) {
  try {
    if (!Array.isArray(products)) return { success: false, message: 'Formato de catálogo inválido' };
    writeJson(PRODUCTS_FILE, products);
    return { success: true, count: products.length, products };
  } catch (err) {
    console.error('Error al guardar products.json:', err);
    return { success: false, error: err.message };
  }
}

function getProductById(id) {
  const products = getAllProducts();
  return products.find(p => p.id === id || p.sku === id);
}

function updateStock(productId, size, quantityPurchased) {
  try {
    const products = getAllProducts();
    const prod = products.find(p => p.id === productId);
    if (!prod) return { success: false, message: 'Producto no encontrado' };

    if (!prod.stock || typeof prod.stock[size] !== 'number') {
      return { success: false, message: `Talle ${size} no encontrado` };
    }

    if (prod.stock[size] < quantityPurchased) {
      return { success: false, message: `Stock insuficiente en talle ${size}. Disponible: ${prod.stock[size]}` };
    }

    prod.stock[size] -= quantityPurchased;
    writeJson(PRODUCTS_FILE, products);
    return { success: true, updatedStock: prod.stock[size] };
  } catch (err) {
    console.error('Error al actualizar stock:', err);
    return { success: false, error: err.message };
  }
}

function setProductStock(productId, newStockObject) {
  try {
    const products = getAllProducts();
    const prod = products.find(p => p.id === productId);
    if (!prod) return { success: false, message: 'Producto no encontrado' };

    prod.stock = { ...prod.stock, ...newStockObject };
    writeJson(PRODUCTS_FILE, products);
    return { success: true, product: prod };
  } catch (err) {
    console.error('Error al modificar stock:', err);
    return { success: false, error: err.message };
  }
}

function updateProduct(productId, fields) {
  try {
    const products = getAllProducts();
    const idx = products.findIndex(p => p.id === productId || p.sku === productId);
    if (idx === -1) return { success: false, message: 'Producto no encontrado' };

    const current = products[idx];
    const updated = {
      ...current,
      ...(fields.name !== undefined && { name: String(fields.name).trim() }),
      ...(fields.sku !== undefined && { sku: String(fields.sku).trim() }),
      ...(fields.gender !== undefined && { gender: fields.gender }),
      ...(fields.category !== undefined && { category: fields.category }),
      ...(fields.categoryLabel !== undefined && { categoryLabel: fields.categoryLabel }),
      ...(fields.price !== undefined && { price: Math.max(0, Number(fields.price) || 0) }),
      ...(fields.oldPrice !== undefined && { oldPrice: fields.oldPrice ? Number(fields.oldPrice) : null }),
      ...(fields.badge !== undefined && { badge: fields.badge ? String(fields.badge).trim() : null }),
      ...(fields.img !== undefined && { img: fields.img }),
      ...(fields.desc !== undefined && { desc: fields.desc }),
      ...(fields.stock !== undefined && { stock: { ...current.stock, ...fields.stock } })
    };

    products[idx] = updated;
    writeJson(PRODUCTS_FILE, products);
    return { success: true, product: updated, products };
  } catch (err) {
    console.error('Error al actualizar producto:', err);
    return { success: false, error: err.message };
  }
}

function createProduct(data) {
  try {
    const products = getAllProducts();
    const id = data.id || `nep-custom-${Date.now().toString().slice(-4)}`;
    const sku = (data.sku || `NEP-${Math.floor(1000 + Math.random() * 9000)}`).toUpperCase();
    const defaultColor = (data.defaultColor || 'Negro Espacial').trim();
    const defaultHex = data.defaultHex || '#14161B';
    const imgPath = (data.img || 'assets/remera_boxy_eclipse.jpg?v=4').trim();

    const newProduct = {
      id,
      sku,
      name: (data.name || 'NUEVA PRENDA NEPTUNE™').toUpperCase(),
      gender: data.gender || 'hombre',
      category: data.category || 'remeras',
      categoryLabel: data.categoryLabel || 'Edición Archivo',
      price: Math.max(1000, Number(data.price) || 35000),
      oldPrice: data.oldPrice ? Number(data.oldPrice) : null,
      img: imgPath,
      badge: data.badge !== undefined ? data.badge : 'NUEVO DROP',
      colors: Array.isArray(data.colors) && data.colors.length ? data.colors : [defaultColor],
      colorImages: data.colorImages || { [defaultColor]: imgPath },
      colorHex: data.colorHex || { [defaultColor]: defaultHex },
      stock: data.stock || { S: 4, M: 6, L: 4, XL: 2 },
      desc: data.desc || 'Prenda confeccionada bajo estándares de archivo NEPTUNE™ con algodón pesado peinado y terminaciones de alta densidad.'
    };

    products.unshift(newProduct);
    writeJson(PRODUCTS_FILE, products);
    return { success: true, product: newProduct, products };
  } catch (err) {
    console.error('Error al crear producto:', err);
    return { success: false, error: err.message };
  }
}

function deleteProduct(productId) {
  try {
    const products = getAllProducts();
    const filtered = products.filter(p => p.id !== productId);
    if (filtered.length === products.length) {
      return { success: false, message: 'Producto no encontrado' };
    }
    writeJson(PRODUCTS_FILE, filtered);
    return { success: true, products: filtered };
  } catch (err) {
    console.error('Error al eliminar producto:', err);
    return { success: false, error: err.message };
  }
}

function bulkAdjustPrices({ percent = 0, category = 'all', gender = 'all' }) {
  try {
    const pct = Number(percent);
    if (isNaN(pct) || pct === 0) {
      return { success: false, message: 'Porcentaje inválido' };
    }
    const products = getAllProducts();
    let updatedCount = 0;

    products.forEach(p => {
      const matchCat = category === 'all' || p.category === category;
      const matchGen = gender === 'all' || p.gender === gender;
      if (matchCat && matchGen) {
        const factor = 1 + pct / 100;
        p.price = Math.max(500, Math.round((p.price * factor) / 500) * 500);
        if (p.oldPrice) {
          p.oldPrice = Math.max(500, Math.round((p.oldPrice * factor) / 500) * 500);
        }
        updatedCount++;
      }
    });

    writeJson(PRODUCTS_FILE, products);
    return { success: true, updatedCount, products };
  } catch (err) {
    console.error('Error en ajuste masivo de precios:', err);
    return { success: false, error: err.message };
  }
}

module.exports = {
  getAllProducts,
  saveAllProducts,
  getProductById,
  updateStock,
  setProductStock,
  updateProduct,
  createProduct,
  deleteProduct,
  bulkAdjustPrices
};
