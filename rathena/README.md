# ZAHARRA RO 5.0 — rAthena configuration overlay

ชุดคอนฟิกสำหรับวางทับในโฟลเดอร์ rAthena server (อ้างอิงโครงสร้างจาก rAthena `master`:
`conf/import-tmpl/*`, `conf/groups.yml`, `conf/maps_athena.conf`, `db/import/pet_db.yml`)

## วิธีใช้

คัดลอกโฟลเดอร์ `rathena/` ทับที่ root ของ rAthena (ไฟล์จะไปลงที่ `conf/`, `db/` ของเซิร์ฟเวอร์):

```bash
cp -r rathena/conf/*  <rathena>/conf/
cp -r rathena/db/*    <rathena>/db/
```

จากนั้นรีสตาร์ท map-server (หรือใช้ `@reloadbattleconf`, `@reloadatcommand`, `@reloadscript`
ตามแต่ละไฟล์) — `conf/maps_athena.conf` ต้องรีสตาร์ท map-server

## กติกาที่ผูกกับไฟล์ในชุดนี้

| กติกา | ไฟล์ | ค่าที่ตั้ง |
|---|---|---|
| สัตว์เลี้ยงไม่อดอาหาร | `conf/import/battle_conf.txt` | `pet_hungry_delay_rate: 35000` (ช้ากว่าปกติ ~350 เท่า, กัน int32 overflow) |
| อัตราเติม 1:1 | `conf/import/battle_conf.txt` | `pet_friendly_rate: 100` |
| คอสตูม/อุปกรณ์สัตว์เลี้ยงไม่มีผลต่อสกิล | `conf/import/battle_conf.txt` | `pet_equip_required: no` |
| สัตว์เลี้ยงไม่หนี | `db/import/pet_db.yml` | `IntimacyHungry: 0`, `IntimacyOwnerDie: 0`, `IntimacyOverfed: 0` ทุกตัว (107 ตัว ตาม `db/re/pet_db.yml`) |
| เปิดคำสั่ง `@load` | `conf/import/groups.yml` | เพิ่ม `load: true` ให้กลุ่ม Player (กลุ่มที่ inherit Player ได้ด้วย) |
| เมืองหลวง = มอร็อค | `conf/import/char_conf.txt` | `start_point: morocc,156,97` |
| แมพ EP 5.0 วันแรก | `conf/maps_athena.conf` | 7 เมือง + ภายในเมือง + 7 โซน (123 แมพ) |

## กติกาที่ยังต้องทำเป็น custom (คอนฟิก rAthena ไม่รองรับ)

| กติกา | เหตุผล |
|---|---|
| ปิดคอลเล็กชันสัตว์เลี้ยง | rAthena ไม่มีระบบ pet collection ในตัว ไม่ต้องตั้งค่าใด |
| สัตว์เลี้ยงเก็บของ 5 / 7 / 12 ช่อง | โค้ด `src/map/pet.cpp` มีโครง `pet_loot` แต่ไม่มีการสร้าง `pd->loot` และ `MAX_PETLOOT_SIZE` เป็นค่ากลobal 30 — ต้องแก้ source หรือเขียนสคริปต์เพิ่ม |
| เปิด 6 อาชีพ + ประมูลเปิดอาชีพด้วย Zeny | ต้องเขียน NPC สคริปต์ + ตาราง SQL (ยังไม่รวมในชุดนี้) |
| 3 ไคลเอนต์ต่อ 1 IP | rAthena ไม่มีค่านี้ใน `conf/login_athena.conf` — ต้องแพตช์ login-server (`src/login/login.cpp`) |
| กิจกรรม (ทายชื่อมอนสเตอร์, ล่ากล่องสมบัติ, Hotweek, OCP EEG, ดัน 100 ชั้น) | เป็น NPC/สคริปต์กิจกรรม (ยังไม่รวมในชุดนี้) |
| การ์ดสะสม 120 ใบ | ต้องเพิ่ม item/script ใน `db/` และไคลเอนต์ (ยังไม่รวมในชุดนี้) |

## หมายเหตุ

- `conf/maps_athena.conf` เปิดครบตามรายชื่อในสเปก ยกเว้น `moc_fild04-06, 08-10, 14-15`
  ที่ไม่มีในรายการแผนที่มาตรฐานของ rAthena renewal (คอมเมนต์ไว้ในไฟล์)
- `db/import/pet_db.yml` อ้างอิงรายชื่อ Mob จาก `db/re/pet_db.yml` ของ rAthena `master`
  ถ้าอัปเดต rAthena แล้วมีสัตว์เลี้ยงใหม่ ให้เพิ่มรายการตามรูปแบบเดิม
- ถ้าต้องการให้สัตว์เลี้ยง "ไม่หนี" แบบเด็ดขาด ให้คง `IntimacyHungry/OwnerDie/Overfed: 0` ไว้
  (ค่าความสนิทจะลดได้เฉพาะกรณีอื่นที่สคริปต์กำหนดเอง)
