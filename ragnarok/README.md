# ตัวเกมเซิร์ฟเวอร์จริง — rAthena

นี่คือตัวเกมเซิร์ฟเวอร์ Ragnarok Online จริง (ไม่ใช่แค่เว็บ) รันด้วยอีมูเลเตอร์
[rAthena](https://github.com/rathena/rathena) ที่ pin ไว้ที่ commit
`1c3305835acb7387463b9e1395c2b58082bc8a1b` พร้อมฐานข้อมูล MariaDB 10.11

## Service ที่รัน

| Service | หน้าที่ | พอร์ต |
| --- | --- | --- |
| `ro-db` | MariaDB เก็บข้อมูลบัญชี/ตัวละคร/ไอเทม | ภายในเท่านั้น |
| `ro-init` | นำเข้า schema ของ rAthena (`sql-files/main.sql`, `logs.sql`) ครั้งแรกครั้งเดียว | – |
| `ro-login` | login-server (ตรวจบัญชี, ipban) | 6900 |
| `ro-char` | char-server (ตัวละคร, กิลด์, เพื่อน) | 6121 |
| `ro-map` | map-server (แมพ, มอนสเตอร์, NPC, สคริปต์) | 5121 |

`ro-login` → `ro-char` → `ro-map` เริ่มตามลำดับผ่าน healthcheck ของกันและกัน

## วิธีแก้ค่าตั้ง

ห้ามแก้ไฟล์ใน `conf/` ของ rAthena โดยตรง — ให้แก้ที่ `ragnarok/conf/import/` เท่านั้น
ซึ่งถูก mount ทับตอนรัน (แก้แล้ว `docker compose restart ro-map` ก็พอ ไม่ต้อง rebuild)

| ไฟล์ | ใช้ตั้งอะไร |
| --- | --- |
| `login_conf.txt` | พอร์ต login, การเปิดบัญชีใหม่, client hash check |
| `char_conf.txt` | ชื่อเซิร์ฟเวอร์, IP/พอร์ตของ login และ char |
| `map_conf.txt` | IP/พอร์ตของ char และ map |
| `inter_conf.txt` | การเชื่อมต่อ SQL ของทุก process |
| `battle_conf.txt` | อัตรา EXP/ดรอป (`100` = 1x) |

ค่าที่ตั้งไว้ตอนนี้: EXP/Job 50x, ดรอปทั่วไป 3x, การ์ด 1.5x (ตรงกับที่เว็บโฆษณา)

## ตรวจสอบว่าเซิร์ฟเวอร์ทำงาน

```bash
docker compose -f docker-compose.base44.yml ps | grep ro-
docker compose -f docker-compose.base44.yml logs ro-login | grep 'ready'
docker compose -f docker-compose.base44.yml logs ro-char  | grep 'Connected to login-server'
docker compose -f docker-compose.base44.yml logs ro-map   | grep 'Map Server is now online'
```

สิ่งที่ควรเห็น: `The login-server is ready`, `Connection of the char-server 'Midgard RO' accepted`,
`Successfully loaded '1265' maps` และ `Map Server is now online` โดยไม่มี `[Error]`

## สิ่งที่ยังต้องมีก่อนให้ผู้เล่นเข้าเกมได้จริง

1. **ไฟล์ไคลเอนต์** — rAthena ไม่มีตัวเกมให้ (เป็นลิขสิทธิ์ของ Gravity) ต้องใช้
   Ragnarok client + `data.grf`/`rdata.grf` ของตัวเอง แล้วแก้ `clientinfo.xml`
   ให้ชี้มาที่ IP เซิร์ฟเวอร์ พอร์ต 6900 (login) / 6121 (char) / 5121 (map)
2. **เปิดพอร์ต TCP 6900, 6121, 5121** สู่อินเทอร์เน็ต — พรีวิวของ Base44 เป็น HTTP
   proxy ที่พอร์ต 3000 เท่านั้น จึงพาผู้เล่นเข้าเกมผ่านเบราว์เซอร์ไม่ได้
3. **บัญชีผู้เล่น** — สมัครจากเว็บพอร์ทัลจะเก็บใน PostgreSQL ซึ่งเป็นคนละฐานกับตัวเกม
   (ยังไม่ได้เชื่อมกัน) สร้างบัญชีในเกมได้ด้วย atcommand `@acc` (ต้องเข้าเกมได้ก่อน)
   หรือเพิ่มแถวในตาราง `login` ของ MariaDB โดยตรง (รหัสผ่านเก็บแบบ plain text ตามค่าเริ่มต้น)

## หมายเหตุการ build

- Dockerfile คอมไพล์ `login-server`, `char-server`, `map-server` และสร้าง
  `db/map_cache.dat` ล่วงหน้าใน image (map-server จึงบูตเร็ว)
- ถ้าอัปเกรด rAthena ต้องแก้ `ARG RATHENA_COMMIT` แล้ว build ใหม่
