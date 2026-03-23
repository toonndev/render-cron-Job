ping ทุก Render service ที่มีใน project ผ่าน Cloudflare Workers Cron

requirements:
- สร้าง Cloudflare Workers project สำหรับ keep-alive cron
- ping URL: https://be-mini-event-ticketing.onrender.com/health
- รันทุก 10 นาที
- log response status ของแต่ละ URL
- handle error กรณี fetch ล้มเหลวไม่ให้ crash

tech:
- Cloudflare Workers
- TypeScript
- wrangler.toml config

output:
- src/index.ts
- wrangler.toml
- package.json
- README.md วิธี deploy