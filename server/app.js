require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');

const apiRoutes = require('./routes/api');

function createApp({ serveStatic = true } = {}) {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '5mb' }));
  app.use(express.urlencoded({ extended: true }));

  app.use((req, res, next) => {
    if (req.url.startsWith('/api')) {
      console.log(`[API ${req.method}] ${req.url}`);
    }
    next();
  });

  // Mount NEPTUNE™ REST API
  app.use('/api', apiRoutes);

  if (serveStatic) {
    const rootDir = path.join(__dirname, '..');

    // Ensure clean trailing slashes for demo folders so relative asset paths resolve reliably
    app.use((req, res, next) => {
      const cleanUrl = (req.originalUrl || '').split('?')[0];
      if (cleanUrl === '/barberia' || cleanUrl === '/restaurante' || cleanUrl === '/indumentaria') {
        return res.redirect(301, `${cleanUrl}/`);
      }
      next();
    });

    const staticOpts = {
      etag: false,
      maxAge: 0,
      setHeaders: (res) => {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      }
    };

    app.use('/barberia', express.static(path.join(rootDir, 'barberia'), staticOpts));
    app.use('/restaurante', express.static(path.join(rootDir, 'restaurante'), staticOpts));
    app.use('/indumentaria', express.static(path.join(rootDir, 'indumentaria'), staticOpts));

    // Root Portfolio Hub
    app.get(['/', '/index.html', '/portfolio.html'], (req, res) => {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.sendFile(path.join(rootDir, 'index.html'));
    });
  }

  return app;
}

module.exports = { createApp };
