const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// --- Security Middlewares ---
// Set security HTTP headers
app.use(helmet());
app.use(cookieParser());

// Enable CORS
// Crucial for frontend to send credentials (cookies) to backend
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));

// Rate Limiting to prevent brute-force attacks
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 mins
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Express body parser
app.use(express.json());

// Session setup for CAPTCHA storage
app.use(session({
    secret: process.env.SESSION_SECRET || 'fallback_secret',
    resave: false,
    saveUninitialized: true,
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 5 * 60 * 1000 // 5 minutes validity for session / captcha
    }
}));

// Route files
const authRoutes = require('./routes/authRoutes');
const captchaRoutes = require('./routes/captchaRoutes');
const monitoringRoutes = require('./routes/monitoringRoutes');

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/captcha', captchaRoutes);
app.use('/api/monitoring', monitoringRoutes);

// Base route for sanity check
app.get('/', (req, res) => {
    res.send('Auth API is running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
