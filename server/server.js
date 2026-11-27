require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { connectDB, closeDB } = require('./config/db');
const authRoutes = require('./routes/auth');
const vendorRoutes = require('./routes/vendors');
const modelRoutes = require('./routes/models');
const orderRoutes = require('./routes/orders');
const adminRoutes = require('./routes/admin');
const leadRoutes = require('./routes/leads');

const app = express();
app.set('trust proxy', 1);
app.use(helmet());

const defaultAllowedOrigins = [
  'https://zvertex3d.com',
  'https://www.zvertex3d.com'
];
const configuredOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map(v => v.trim())
  .filter(Boolean);
const developmentOrigins = process.env.NODE_ENV === 'production'
  ? []
  : ['http://localhost:5173', 'http://127.0.0.1:5173'];
const allowedOrigins = [...new Set([...defaultAllowedOrigins, ...developmentOrigins, ...configuredOrigins])];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: false,
  optionsSuccessStatus: 204
}));

app.use(express.json({ limit: '1mb' }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300, standardHeaders: true, legacyHeaders: false }));

let dbReady = false;
app.get('/health', (req, res) => res.status(200).json({
  ok: true,
  service: 'zvertex3d-api',
  database: dbReady ? 'supabase-postgresql' : 'optional/disconnected',
  time: new Date().toISOString()
}));

app.use('/api/auth', authRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/models', modelRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/leads', leadRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  const status = Number(err.status || err.statusCode) || 500;
  const message = process.env.NODE_ENV === 'production'
    ? (status >= 400 && status < 500 ? (err.message || 'Request failed.') : 'The request could not be completed. Please try again or contact support.')
    : (err.message || 'Server error.');
  res.status(status).json({ message });
});

const port = Number(process.env.PORT) || 5000;
const server = app.listen(port, '0.0.0.0', () => {
  console.log(`API listening on ${port}`);
  console.log(`Allowed CORS origins: ${allowedOrigins.join(', ')}`);
  connectDB().then(() => {
    dbReady = true;
    console.log('Optional database connection ready.');
  }).catch(err => {
    dbReady = false;
    console.warn('Database unavailable; email + temporary model workflows remain available:', err.message);
  });
});
const shutdown = async () => {
  server.close(async () => {
    try { await closeDB(); } catch (_) {}
    process.exit(0);
  });
};
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
