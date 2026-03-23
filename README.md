# render-cron-job

Cloudflare Workers Cron สำหรับ ping Render services ทุก 10 นาที เพื่อป้องกัน service หลับ (free tier spin-down)

## URLs ที่ ping

- `https://be-mini-event-ticketing.onrender.com/health`

## วิธี Deploy

### 1. ติดตั้ง dependencies

```bash
npm install
```

### 2. Login Cloudflare

```bash
npx wrangler login
```

### 3. Deploy

```bash
npm run deploy
```

### 4. ดู logs แบบ real-time

```bash
npm run tail
```

## วิธีทดสอบ local

```bash
npm run dev
```

แล้วเปิด browser ไปที่ `http://localhost:8787/__scheduled?cron=*/10+*+*+*+*` เพื่อ trigger cron ด้วยมือ

## เพิ่ม URL ใหม่

แก้ไฟล์ `src/index.ts` ที่ array `URLS_TO_PING`:

```ts
const URLS_TO_PING = [
  "https://be-mini-event-ticketing.onrender.com/health",
  "https://your-other-service.onrender.com/health", // เพิ่มตรงนี้
];
```

แล้ว deploy ใหม่:

```bash
npm run deploy
```
