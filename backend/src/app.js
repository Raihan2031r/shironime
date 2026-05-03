const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { errorHandler } = require('./middleware/errorHandler');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const animeRoutes = require('./routes/anime.routes');
const membershipRoutes = require('./routes/membership.routes');

const app = express();

// Middleware
app.use(cors(
    {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 204,
}
));
app.use(helmet());
app.use(express.json());

// Rate limiting for auth routes
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.',
});
app.use('/auth', authLimiter);
app.use('/users/register', authLimiter);

// Use the routes
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/animes', animeRoutes);
app.use('/membership', membershipRoutes);

app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API is healthy',
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`,
    });
});

// Error handling middleware
app.use(errorHandler);

module.exports = app;