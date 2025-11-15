const express = require('express');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Rate limiting - 100 requests per 15 minutes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    error: 'Çok fazla istek gönderdiniz. Lütfen 15 dakika sonra tekrar deneyin.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// Exchange Rate API configuration
const EXCHANGE_API_KEY = process.env.EXCHANGE_API_KEY || 'YOUR_API_KEY';
const EXCHANGE_API_URL = 'https://api.exchangerate-api.com/v4/latest';

// Currency data cache
let currencyRates = {};
let lastUpdate = null;
const CACHE_DURATION = 3600000; // 1 hour in milliseconds

// Fetch latest exchange rates
async function fetchExchangeRates() {
  try {
    console.log('📡 Döviz kurları güncelleniyor...');
    
    // Using free exchangerate-api.com service
    const response = await axios.get(`${EXCHANGE_API_URL}/EUR`);
    
    if (response.data && response.data.rates) {
      currencyRates = response.data.rates;
      lastUpdate = new Date();
      console.log('✅ Döviz kurları güncellendi:', lastUpdate.toLocaleString('tr-TR'));
      return true;
    }
    
    throw new Error('Geçersiz API yanıtı');
  } catch (error) {
    console.error('❌ Döviz kurları güncellenemedi:', error.message);
    
    // Fallback to default rates if API fails
    if (Object.keys(currencyRates).length === 0) {
      console.log('⚠️ Varsayılan kurlar kullanılıyor...');
      currencyRates = {
        EUR: 1,
        USD: 1.09,
        GBP: 0.86,
        TRY: 37.50,
        JPY: 163.50,
        CHF: 0.96,
        CAD: 1.52,
        AUD: 1.67,
        CNY: 7.89,
        INR: 91.20,
        RUB: 105.50,
        BRL: 5.42,
        MXN: 18.65,
        ZAR: 19.85,
        SEK: 11.58,
        NOK: 11.92,
        DKK: 7.46,
        PLN: 4.35,
        KRW: 1445.20,
        SGD: 1.46
      };
      lastUpdate = new Date();
    }
    return false;
  }
}

// Check if rates need update
function shouldUpdateRates() {
  if (!lastUpdate) return true;
  const timeSinceUpdate = Date.now() - lastUpdate.getTime();
  return timeSinceUpdate > CACHE_DURATION;
}

// Middleware to ensure rates are loaded
async function ensureRatesLoaded(req, res, next) {
  if (shouldUpdateRates()) {
    await fetchExchangeRates();
  }
  next();
}

// Get all available currencies
app.get('/api/currencies', ensureRatesLoaded, (req, res) => {
  const currencies = Object.keys(currencyRates).map(code => ({
    code,
    rate: currencyRates[code]
  }));
  res.json({ success: true, currencies });
});

// Get current rates
app.get('/api/rates', ensureRatesLoaded, (req, res) => {
  res.json({ 
    success: true, 
    base: 'EUR',
    rates: currencyRates,
    lastUpdate: lastUpdate ? lastUpdate.toISOString() : new Date().toISOString(),
    source: 'exchangerate-api.com'
  });
});

// Convert currency
app.post('/api/convert', ensureRatesLoaded, async (req, res) => {
  try {
    const { from, to, amount } = req.body;

    // Validation
    if (!from || !to || !amount) {
      return res.status(400).json({
        success: false,
        error: 'Lütfen tüm alanları doldurun (from, to, amount)'
      });
    }

    if (!currencyRates[from] || !currencyRates[to]) {
      return res.status(400).json({
        success: false,
        error: 'Geçersiz para birimi kodu'
      });
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Geçerli bir tutar girin'
      });
    }

    // Convert to EUR first, then to target currency
    const amountInEUR = numAmount / currencyRates[from];
    const convertedAmount = amountInEUR * currencyRates[to];
    const rate = currencyRates[to] / currencyRates[from];

    res.json({
      success: true,
      from,
      to,
      amount: numAmount,
      result: parseFloat(convertedAmount.toFixed(2)),
      rate: parseFloat(rate.toFixed(6)),
      timestamp: new Date().toISOString(),
      lastUpdate: lastUpdate ? lastUpdate.toISOString() : new Date().toISOString()
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Dönüştürme sırasında bir hata oluştu'
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Initialize and start server
async function startServer() {
  // Fetch initial rates
  await fetchExchangeRates();
  
  // Update rates every hour
  setInterval(fetchExchangeRates, CACHE_DURATION);
  
  app.listen(PORT, () => {
    console.log(`🚀 Currency Converter API çalışıyor: http://localhost:${PORT}`);
    console.log(`📊 API Endpoints: http://localhost:${PORT}/api`);
    console.log(`💱 Kurlar her saat güncelleniyor`);
  });
}

startServer();
