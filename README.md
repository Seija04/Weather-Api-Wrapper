# Weather API Wrapper Service

Penyedia layanan API Wrapper cuaca berbasis Node.js dan Express.js yang terintegrasi dengan Visual Crossing Weather API, dilengkapi sistem in-memory caching Redis, rate limiting, dan validasi input.

## Fitur Utama
- **Weather Data Wrapping:** Mengambil data cuaca aktual dan mentransformasi format respon menjadi ringkas.
- **In-Memory Caching (Redis):** Mengoptimalkan performa respon dan menghemat kuota panggil API luar dengan TTL 12 jam.
- **Cache Status Header:** Menyediakan kustom HTTP Header `X-Cache` (`HIT` / `MISS`) untuk transparansi caching.
- **Security & Rate Limiting:** Pembatasan frekuensi request hingga 100 request per 15 menit per IP.
- **Defensive Input Validation:** Mencegah panggilan API luar dari input nama kota yang tidak valid.
- **Comprehensive Error Handling:** Penanganan error terstruktur sesuai status code HTTP standard.

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **HTTP Client:** Axios
- **In-Memory Store:** Redis (via Docker / Upstash)
- **Rate Limiter:** express-rate-limit
- **Config Management:** dotenv

## Prasyarat Sistem
- Node.js (v18+)
- Docker Desktop / Redis Server / Upstash Redis
- Git

## Panduan Instalasi Lokal

**Clone Repositori:**
```bash
git clone [https://github.com/Seija04/Weather-Api-Wrapper.git](https://github.com/Seija04/Weather-Api-Wrapper.git)
cd Weather-Api-Wrapper
```

1. **Install Dependencies:**
```bash
npm install
```

2. **Jalankan Redis Container:**
```bash
docker run -d --name redis-weather -p 6379:6379 redis:alpine
```

3. **Konfigurasi Environment Variables:**
Buat file `.env` di root folder dan sesuaikan kuncinya:
```env
PORT=3000
WEATHER_API_KEY=your_visual_crossing_api_key_here
REDIS_URL=redis://localhost:6379
CACHE_TTL=43200
```

4. **Jalankan Application Server:**
```bash
npm start
```

## Dokumentasi Endpoint API

### 1. Health Check
- **URL:** `GET /`
- **Response 200 OK:**
```json
{
  "message": "Weather API is running"
}
```

### 2. Get Weather by City
- **URL:** `GET /weather/:city`
- **Example:** `GET /weather/Jakarta`
- **Headers Response:** `X-Cache: HIT` / `X-Cache: MISS`
- **Response 200 OK:**
```json
{
  "city": "Jakarta",
  "temperature": 30.2,
  "condition": "Partly Cloudy",
  "humidity": 74.5,
  "windSpeed": 11.2
}
```
- **Error Response 400 Bad Request:**
```json
{
  "error": true,
  "message": "Format nama kota tidak valid..."
}
```
- **Error Response 404 Not Found:**
```json
{
  "error": true,
  "message": "Kota 'xyz' tidak ditemukan"
}
```
````[cite: 7, 8, 9, 10]

Setelah disimpan (**Ctrl + S**), jalankan perintah ini di terminal untuk mengunggahnya ke GitHub:

## Live Deployment
- **Base URL:** `https://NAMA_PROJECT_KAMU.vercel.app`
- **Health Check:** `https://NAMA_PROJECT_KAMU.vercel.app/health`
- **Sample Weather Endpoint:** `https://NAMA_PROJECT_KAMU.vercel.app/weather/Jakarta`

