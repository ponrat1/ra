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

## ตั้งค่า clientinfo.xml ให้ไคลเอนต์ชี้มาที่เซิร์ฟเวอร์

ไคลเอนต์ Ragnarok รู้ว่าจะต่อเข้าเซิร์ฟเวอร์ที่ไหนจากไฟล์ `clientinfo.xml` และระบุไว้
**เฉพาะพอร์ต login (6900)** เท่านั้น — พอร์ต char (6121) และ map (5121) เซิร์ฟเวอร์
เป็นคนส่งที่อยู่กลับมาให้ไคลเอนต์เองหลังล็อกอิน (ดูหัวข้อ 3 ด้านล่าง)

### 1. วางไฟล์

วางไฟล์ที่ `data/clientinfo.xml` ของโฟลเดอร์ไคลเอนต์ ถ้าไคลเอนต์อ่านจาก GRF
ให้แพ็กกลับเข้า `data.grf`/`rdata.grf` ด้วย GRF Editor แล้วใช้เนื้อหานี้:

```xml
<?xml version="1.0" encoding="euc-kr"?>
<clientinfo>
	<desc>Midgard RO</desc>
	<servicetype>korea</servicetype>
	<servertype>primary</servertype>
	<connection>
		<display>Midgard RO</display>
		<address>127.0.0.1</address>
		<port>6900</port>
		<version>20211103</version>
		<langtype>0</langtype>
		<registrationweb>http://localhost:3000</registrationweb>
	</connection>
</clientinfo>
```

บันทึกไฟล์เป็น **euc-kr/ANSI** ไม่ใช่ UTF-8 ถ้าในไฟล์มีชื่อภาษาไทย/เกาหลี

### 2. ค่าที่ต้องตรงกับเซิร์ฟเวอร์

| ใน clientinfo.xml | ต้องตรงกับ | ค่าที่ใช้อยู่ |
| --- | --- | --- |
| `<address>` | host/IP ที่ผู้เล่นต่อถึงพอร์ต 6900 ได้ | `127.0.0.1` = เล่นเครื่องเดียวกับ Docker, ไม่งั้นใส่ IP/โดเมนของเครื่องที่รัน |
| `<port>` | `login_port` ใน `ragnarok/conf/import/login_conf.txt` | `6900` |
| `<version>` | `PACKETVER` ของ rAthena (`src/config/packets.hpp`) | `20211103` |

- ตัว exe ของไคลเอนต์ต้องเป็นรุ่น **2021-11-03 (Renewal)** ให้ตรงกับ `PACKETVER`
  ที่คอมไพล์ไว้ ถ้าใช้ไคลเอนต์วันอื่นต้องแก้ `PACKETVER` แล้ว build ใหม่
- ไม่ต้องลงทะเบียน hash ของ exe เพราะ `client_hash_check: off` อยู่ใน `login_conf.txt`
- `<langtype>` ใส่ `0` ตามค่าที่ไคลเอนต์ส่วนใหญ่ตั้งมา (ถ้าใช้ไคลเอนต์แปลไทยให้คงค่าเดิมของแพ็กนั้น)

### 3. พอร์ต 6121 / 5121 ไม่ได้อยู่ใน clientinfo.xml

หลังล็อกอิน login-server จะส่งที่อยู่ char-server ให้ไคลเอนต์ แล้ว char-server
ส่งที่อยู่ map-server ให้ต่อ ค่าเหล่านี้มาจาก conf ของเซิร์ฟเวอร์ ไม่ใช่ clientinfo.xml:

| พอร์ต | ใครส่งให้ไคลเอนต์ | ตั้งที่ |
| --- | --- | --- |
| 6900 | ไคลเอนต์อ่านเอง | `<port>` ใน clientinfo.xml |
| 6121 | login-server ส่ง `char_ip` / `char_port` | `char_conf.txt` |
| 5121 | char-server ส่ง `map_ip` / `map_port` | `map_conf.txt` |

ตอนนี้ตั้ง `char_ip: ro-char` และ `map_ip: ro-map` ซึ่งเป็นชื่อ service ใน Docker
rAthena จะแปลงเป็น IP ภายใน (log แสดง `Character server IP address : ro-char -> 172.18.0.7`
และ `Map Server IP Address : 'ro-map' -> '172.18.0.8'`) ผู้เล่นนอกเครือข่าย Docker
จึงต่อพอร์ต 6121/5121 ไม่ได้ ถ้าจะเปิดให้ผู้เล่นจริง ให้เปลี่ยน **เฉพาะค่าที่โฆษณาให้ไคลเอนต์**
เป็น IP/โดเมนที่ผู้เล่นต่อถึง:

```bash
# ragnarok/conf/import/char_conf.txt
char_ip: <IP หรือโดเมนสาธารณะ>

# ragnarok/conf/import/map_conf.txt
map_ip: <IP หรือโดเมนสาธารณะ>
# char_ip ในไฟล์นี้คือทางที่ map-server ต่อเข้า char-server ให้คงเป็น ro-char ไว้
```

แล้ว `docker compose -f docker-compose.base44.yml restart ro-char ro-map`
พร้อมเปิด/forward TCP 6900, 6121, 5121 ให้ถึงเครื่องที่รัน Docker
(พรีวิวของ Base44 เป็น HTTP proxy ที่พอร์ต 3000 เท่านั้น จึงพาผู้เล่นเข้าเกมไม่ได้)

### 4. ทดสอบเข้าเกมในเครื่องตัวเอง

1. รันทั้ง stack บนเครื่องตัวเอง: `docker compose -f docker-compose.base44.yml up -d`
2. ใส่ `127.0.0.1` ใน `<address>` แล้วเปิดไคลเอนต์ เลือกเซิร์ฟเวอร์ "Midgard RO"
3. สมัครสมาชิกผ่านเว็บก่อน — API จะสร้างบัญชีในตาราง `login` ของ MariaDB ให้อัตโนมัติ
   (ดูข้อ 3 ในหัวข้อถัดไป) แล้วใช้ชื่อผู้ใช้/รหัสผ่านเดียวกันล็อกอินเข้าเกม

## สิ่งที่ยังต้องมีก่อนให้ผู้เล่นเข้าเกมได้จริง

1. **ไฟล์ไคลเอนต์** — rAthena ไม่มีตัวเกมให้ (เป็นลิขสิทธิ์ของ Gravity) ต้องใช้
   Ragnarok client + `data.grf`/`rdata.grf` ของตัวเอง แล้วตั้ง `clientinfo.xml`
   ตามหัวข้อ «ตั้งค่า clientinfo.xml ให้ไคลเอนต์ชี้มาที่เซิร์ฟเวอร์» ด้านบน
2. **เปิดพอร์ต TCP 6900, 6121, 5121** สู่อินเทอร์เน็ต — พรีวิวของ Base44 เป็น HTTP
   proxy ที่พอร์ต 3000 เท่านั้น จึงพาผู้เล่นเข้าเกมผ่านเบราว์เซอร์ไม่ได้
3. **บัญชีผู้เล่น** — สมัครผ่านเว็บพอร์ทัลแล้ว service `api` จะเขียนบัญชีลงตาราง `login`
   ของ MariaDB ให้อัตโนมัติ (`server/rathena.js`, ต่อเข้า `ro-db` ด้วยตัวแปร `RATHENA_DB_*`)
   จึงเข้าเกมด้วยชื่อผู้ใช้/รหัสผ่านเดียวกับเว็บได้ทันที ข้อจำกัดที่ควรรู้:
   - รหัสผ่านเข้าเกมใช้ **24 ตัวอักษรแรก** (แพ็กเก็ต login ส่งได้ 24 ตัว) และ rAthena
     เก็บเป็น plain text ตามค่าเริ่มต้น (`use_MD5_passwords: no`)
   - เพศของบัญชีเกมตั้งเป็น `M` (เว็บยังไม่ถามเพศ) แก้ได้ที่คอลัมน์ `sex` ในตาราง `login`
   - ถ้าชื่อผู้ใช้นั้นมีบัญชีเกมอยู่แล้ว ระบบจะ **ไม่เขียนทับ** รหัสผ่านเดิม
   - บัญชีที่สมัครไว้ก่อนมีฟีเจอร์นี้ยังไม่มีบัญชีเกม เพราะเว็บเก็บรหัสผ่านเป็น bcrypt hash
     จึงย้อนสร้างให้ไม่ได้ — สมัครใหม่หรือเพิ่มแถวในตาราง `login` เอง
   - ถ้า `ro-db` ไม่ทำงาน การสมัครเว็บยังสำเร็จ แต่บัญชีเกมจะไม่ถูกสร้าง (ดู log ของ `api`)

## หมายเหตุการ build

- Dockerfile คอมไพล์ `login-server`, `char-server`, `map-server` และสร้าง
  `db/map_cache.dat` ล่วงหน้าใน image (map-server จึงบูตเร็ว)
- ถ้าอัปเกรด rAthena ต้องแก้ `ARG RATHENA_COMMIT` แล้ว build ใหม่
