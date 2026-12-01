const { createApp } = require('./app');

const PORT = parseInt(process.env.PORT || '8080', 10);
const app = createApp({ serveStatic: true });

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('==========================================================');
  console.log(`Portfolio & Demos Web — Servidor Local Unificado activo`);
  console.log(`  Portfolio:    http://localhost:${PORT}/`);
  console.log(`  Indumentaria: http://localhost:${PORT}/indumentaria/`);
  console.log(`  Admin Panel:  http://localhost:${PORT}/indumentaria/admin.html`);
  console.log(`  Restaurante:  http://localhost:${PORT}/restaurante/`);
  console.log(`  Barberia:     http://localhost:${PORT}/barberia/`);
  console.log(`  API Health:   http://localhost:${PORT}/api/health`);
  console.log('==========================================================');
});

process.on('SIGINT', () => {
  console.log('Cerrando servidor...');
  server.close();
  process.exit(0);
});
