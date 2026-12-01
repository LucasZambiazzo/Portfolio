const { createApp } = require('../server/app');

// Vercel Serverless Function entrypoint for /api/*
const app = createApp({ serveStatic: false });

module.exports = app;
