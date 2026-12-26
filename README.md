# MIDGARD — Ragnarok Online Server Portal

เว็บพอร์ทัลสำหรับเซิร์ฟเวอร์ Ragnarok Online: หน้าแรก/ข้อมูลเซิร์ฟเวอร์, สมัครสมาชิกและเข้าสู่ระบบ,
สร้างตัวละคร, อันดับผู้เล่น, ฐานข้อมูลไอเทม–มอนสเตอร์ และหน้าดาวน์โหลดตัวเกม

รีโปนี้มีสองส่วน:

1. **เว็บพอร์ทัล** — React + Express + PostgreSQL (พอร์ต 3000)
2. **ตัวเกมเซิร์ฟเวอร์จริง** — rAthena + MariaDB (login/char/map server) ดูที่ [`ragnarok/README.md`](ragnarok/README.md)

## Stack

| ส่วน | เทคโนโลยี |
| --- | --- |
| Frontend | React 18 + Vite + Tailwind CSS 4 (พอร์ต 3000) |
| Backend | Node 22 + Express + JWT cookie session (พอร์ต 4000, ภายในเท่านั้น) |
| Database | PostgreSQL 16 |
| Game server | rAthena (commit `1c33058`) — login 6900 / char 6121 / map 5121 |
| Game database | MariaDB 10.11 |

เบราว์เซอร์คุยกับ Vite เพียงจุดเดียว แล้ว Vite proxy `/api` ไปยัง Express
(จึงใช้คุกกี้ session แบบ same-origin ได้โดยไม่ต้องตั้ง CORS)

## รันในเครื่อง

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

เปิด http://localhost:3000

คำสั่งที่มีประโยชน์:

```bash
docker compose -f docker-compose.base44.yml ps
docker compose -f docker-compose.base44.yml logs -f api web
docker compose -f docker-compose.base44.yml restart api   # หลังแก้โค้ดฝั่ง server
```

## ตัวเกมเซิร์ฟเวอร์ (rAthena)

คำสั่งเดียวกันเปิดทั้งเว็บและตัวเกม:

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

ครั้งแรกจะคอมไพล์ rAthena จาก source ใน image (ประมาณ 15–20 นาที) หลังจากนั้นใช้ cache

```bash
docker compose -f docker-compose.base44.yml ps | grep ro-        # สถานะเกมเซิร์ฟเวอร์
docker compose -f docker-compose.base44.yml logs -f ro-map       # log ของ map-server
```

รายละเอียดการตั้งค่า (พอร์ต, อัตราดรอป/EXP, การเชื่อม SQL) อยู่ใน [`ragnarok/README.md`](ragnarok/README.md)

## Environment variables

| ชื่อ | ใช้ทำอะไร |
| --- | --- |
| `JWT_SECRET` | เซ็นคุกกี้ session (มาจาก `/run/base44/app.env`) |
| `DATABASE_URL` | ตั้งค่าใน compose สำหรับ service `db` |
| `RATHENA_DB_HOST` / `RATHENA_DB_PORT` / `RATHENA_DB_USER` / `RATHENA_DB_PASSWORD` / `RATHENA_DB_NAME` | การเชื่อมต่อไปยัง MariaDB ของตัวเกม (ค่าเริ่มต้นตรงกับ service `ro-db` ไม่ต้องตั้งก็ได้) |
| `BASE44_PREVIEW_MODE` | `1` = โหมดพรีวิว เปิด polling ของ watcher และ host allowlist |
| `BASE44_SANDBOX_HOST_DOMAIN` | ใช้ต่อท้าย wildcard ใน `vite.config.js` allowlist |

`.env.base44-defaults` เก็บ **placeholder สำหรับพัฒนาเท่านั้น** และถูกโหลดก่อน
`/run/base44/app.env` เพื่อให้ค่าจริงของผู้ใช้ชนะเสมอ

## โครงสร้าง

```
server/            Express API (auth, rankings, database, characters)
server/schema.js   DDL ที่รันซ้ำได้ตอนบูต
server/seed.js     ข้อมูลตัวอย่าง (ไอเทม, มอนสเตอร์, ข่าว, ตัวละคร)
src/pages/         หน้าเว็บทั้งหมด
src/components/    Layout, UI primitives
```

## บัญชีทดสอบ

ยังไม่มีบัญชีตัวอย่างในฐานข้อมูล — สมัครผ่านหน้า `/register` ได้เลย
ระบบจะเข้าสู่ระบบให้ทันทีหลังสมัคร และสร้างบัญชีในตาราง `login` ของ MariaDB (ฐานข้อมูล
ของตัวเกม) ให้ด้วย จึงใช้ชื่อผู้ใช้/รหัสผ่านเดียวกันเข้าเกมได้ทันที
(รหัสผ่านเข้าเกมใช้ 24 ตัวอักษรแรก ตามข้อจำกัดของแพ็กเก็ต login)
