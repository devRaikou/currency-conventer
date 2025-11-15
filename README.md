# 💱 Currency Converter API

Modern, kullanıcı dostu ve güvenli currency converter uygulaması.

## ✨ Özellikler

- 🔒 **Rate Limiting**: 15 dakikada 100 istek limiti
- 🎨 **Modern UI**: Minimal ve kullanıcı dostu arayüz
- 🌍 **150+ Para Birimi**: Gerçek zamanlı döviz kurları
- ⚡ **Hızlı ve Güvenilir**: Express.js ile güçlendirilmiş
- 🔄 **Otomatik Güncelleme**: Her saat güncel kurlar
- 📡 **Gerçek Zamanlı Veriler**: exchangerate-api.com entegrasyonu
- 📱 **Responsive**: Mobil uyumlu tasarım
- 🌙 **Dark Mode**: Göz dostu dark tema
- 💾 **Akıllı Cache**: 1 saatlik cache ile hızlı yanıt

## 🚀 Kurulum

### Gereksinimler

- Node.js (v14 veya üzeri)
- npm veya yarn

### Adımlar

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Uygulamayı başlatın:
```bash
npm start
```

Geliştirme modunda çalıştırmak için:
```bash
npm run dev
```

3. Tarayıcınızda açın:
```
http://localhost:3000
```

## 📡 API Endpoints

### POST /api/convert
Para birimi dönüştürme

**İstek:**
```json
{
  "from": "EUR",
  "to": "USD",
  "amount": 100
}
```

**Yanıt:**
```json
{
  "success": true,
  "from": "EUR",
  "to": "USD",
  "amount": 100,
  "result": 109.00,
  "rate": 1.09,
  "timestamp": "2025-11-15T10:30:00.000Z"
}
```

### GET /api/rates
Tüm döviz kurlarını getir

**Yanıt:**
```json
{
  "success": true,
  "base": "EUR",
  "rates": {
    "USD": 1.09,
    "GBP": 0.86,
    "TRY": 37.50,
    ...
  },
  "lastUpdate": "2025-11-15T10:30:00.000Z"
}
```

### GET /api/currencies
Desteklenen para birimlerini listele

### GET /api/health
API sağlık kontrolü

## 🌍 Desteklenen Para Birimleri

**150+ Para Birimi** gerçek zamanlı olarak desteklenir!

Popüler para birimleri:
- EUR - Euro
- USD - US Dollar
- GBP - British Pound
- TRY - Turkish Lira
- JPY - Japanese Yen
- CHF - Swiss Franc
- CAD - Canadian Dollar
- AUD - Australian Dollar
- CNY - Chinese Yuan
- INR - Indian Rupee
- RUB - Russian Ruble
- BRL - Brazilian Real
- MXN - Mexican Peso
- ZAR - South African Rand
- SEK - Swedish Krona
- NOK - Norwegian Krone
- DKK - Danish Krone
- PLN - Polish Zloty
- KRW - South Korean Won
- SGD - Singapore Dollar
- ve 130+ para birimi daha!

## 🔧 Yapılandırma

`.env` dosyasında aşağıdaki değişkenleri ayarlayabilirsiniz:

```env
PORT=3000
NODE_ENV=development
```

## 🛡️ Güvenlik

- Rate limiting ile DDoS koruması
- CORS desteği
- Input validasyonu
- Error handling
- Akıllı cache sistemi (1 saat)

## 🔄 Veri Kaynağı

Döviz kurları **exchangerate-api.com** üzerinden gerçek zamanlı olarak alınır.
- Otomatik güncelleme: Her 1 saat
- Fallback mekanizması: API erişilemezse varsayılan kurlar
- Cache sistemi: Hızlı yanıt süreleri

## 📦 Teknolojiler

**Backend:**
- Express.js
- express-rate-limit
- cors
- dotenv

**Frontend:**
- Vanilla JavaScript
- Modern CSS (CSS Grid, Flexbox)
- Responsive Design

## 📝 Lisans

MIT

## 🤝 Katkıda Bulunma

Pull request'ler kabul edilir. Büyük değişiklikler için önce bir issue açarak tartışalım.

## 📧 İletişim

Sorularınız için issue açabilirsiniz.

---

⚡ Made with ❤️ using Node.js & Express
