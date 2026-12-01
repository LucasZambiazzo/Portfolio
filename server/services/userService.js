const { readJson, writeJson } = require('./jsonStore');

const USERS_FILE = 'users.json';

function getAllUsers() {
  return readJson(USERS_FILE, []);
}

function saveUsers(users) {
  writeJson(USERS_FILE, users);
}

function sanitizeUser(user) {
  if (!user) return null;
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

function registerUser({ name, email, password, phone, dni, address, city, postalCode }) {
  const users = getAllUsers();
  const normalizedEmail = (email || '').trim().toLowerCase();

  if (!normalizedEmail || !name || !password) {
    return { success: false, message: 'Completá nombre, email y contraseña.' };
  }

  const existing = users.find(u => u.email.toLowerCase() === normalizedEmail);
  if (existing) {
    return { success: false, message: 'Ya existe una cuenta registrada con este email.' };
  }

  const newUser = {
    id: `usr-${Date.now().toString().slice(-6)}`,
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: password,
    phone: (phone || '').trim(),
    dni: (dni || '').trim(),
    address: (address || '').trim(),
    city: (city || '').trim(),
    postalCode: (postalCode || '').trim(),
    role: 'customer',
    vipMember: true,
    vipCoupon: 'NEPTUNE10',
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);

  return { success: true, user: sanitizeUser(newUser) };
}

function loginUser({ email, password }) {
  const users = getAllUsers();
  const normalizedEmail = (email || '').trim().toLowerCase();
  const user = users.find(u => u.email.toLowerCase() === normalizedEmail);

  if (!user || user.passwordHash !== password) {
    return { success: false, message: 'Email o contraseña incorrectos.' };
  }

  return { success: true, user: sanitizeUser(user) };
}

function updateUserProfile(userId, fields) {
  const users = getAllUsers();
  const idx = users.findIndex(u => u.id === userId || u.email.toLowerCase() === (fields.email || '').toLowerCase());
  if (idx === -1) {
    return { success: false, message: 'Usuario no encontrado.' };
  }

  const allowed = ['name', 'phone', 'dni', 'address', 'city', 'postalCode', 'vipMember'];
  allowed.forEach(key => {
    if (fields[key] !== undefined) {
      users[idx][key] = fields[key];
    }
  });

  saveUsers(users);
  return { success: true, user: sanitizeUser(users[idx]) };
}

function getAllSafeUsers() {
  return getAllUsers().map(sanitizeUser);
}

function subscribeVipEmail(email) {
  const users = getAllUsers();
  const normalizedEmail = (email || '').trim().toLowerCase();
  if (!normalizedEmail || !normalizedEmail.includes('@')) {
    return { success: false, message: 'Email inválido' };
  }

  const existing = users.find(u => u.email.toLowerCase() === normalizedEmail);
  if (existing) {
    existing.vipMember = true;
    existing.vipCoupon = 'NEPTUNE10';
    saveUsers(users);
    return { success: true, user: sanitizeUser(existing) };
  }

  const newSub = {
    id: `vip-${Date.now().toString().slice(-5)}`,
    name: normalizedEmail.split('@')[0],
    email: normalizedEmail,
    passwordHash: 'neptune123',
    phone: '',
    dni: '',
    address: '',
    city: '',
    postalCode: '',
    role: 'vip_subscriber',
    vipMember: true,
    vipCoupon: 'NEPTUNE10',
    createdAt: new Date().toISOString()
  };

  users.unshift(newSub);
  saveUsers(users);
  return { success: true, user: sanitizeUser(newSub) };
}

module.exports = {
  getAllUsers,
  getAllSafeUsers,
  registerUser,
  loginUser,
  updateUserProfile,
  subscribeVipEmail,
  sanitizeUser
};

