import { pool, waitForDb } from './db.js'
import { ensureSchema } from './schema.js'

const ITEMS = [
  [1001, 'Red Potion', 'Usable', null, 'ฟื้นฟู HP 45 หน่วย ใช้ได้ทันที', 10, 7],
  [1002, 'Orange Potion', 'Usable', null, 'ฟื้นฟู HP 105 หน่วย', 200, 10],
  [1003, 'White Potion', 'Usable', null, 'ฟื้นฟู HP 325 หน่วย เหมาะกับเลเวลสูง', 1200, 15],
  [1004, 'Blue Potion', 'Usable', null, 'ฟื้นฟู SP 40 หน่วย', 5000, 15],
  [1005, 'Mastela Fruit', 'Usable', null, 'ฟื้นฟู HP ในปริมาณมากเป็นพิเศษ', 8500, 3],
  [1006, 'Yggdrasil Berry', 'Usable', null, 'ฟื้นฟู HP และ SP เต็มหลอด', 20000, 3],
  [1007, 'Dead Branch', 'Usable', null, 'สุ่มเรียกมอนสเตอร์บอสออกมา (ใช้ด้วยความระวัง)', 0, 5],
  [1008, 'Old Blue Box', 'Usable', null, 'กล่องสุ่มไอเทมหายากจากเซิร์ฟเวอร์', 0, 20],
  [1101, 'Fireblend', 'Weapon', 'Sword', 'ดาบไฟ ATK 100 มีโอกาสทำให้ศัตรูติดสถานะ Burning', 20000, 80],
  [1102, 'Ice Falchion', 'Weapon', 'Sword', 'ดาบน้ำแข็ง ATK 105 เพิ่มความเสียหายใส่มอนสเตอร์ธาตุไฟ', 20000, 80],
  [1103, 'Mjolnir', 'Weapon', 'Mace', 'ค้อนสายฟ้าของธอร์ ATK 250 สร้างความเสียหายธาตุลม', 0, 250],
  [1104, 'Knife', 'Weapon', 'Dagger', 'มีดสั้นสำหรับมือใหม่ ATK 17', 50, 40],
  [1201, "Valkyrja's Shield", 'Armor', 'Shield', 'โล่ของวัลคีรี ลดความเสียหายจากธาตุทั้งสี่ 20%', 0, 60],
  [1202, 'Cotton Shirt', 'Armor', 'Armor', 'เสื้อผ้าฝ้ายธรรมดา DEF 1', 10, 10],
  [1301, 'Angel Wing', 'Armor', 'Headgear', 'ปีกเทวดาตกแต่งศีรษะ เพิ่มความเร็วในการเคลื่อนที่', 0, 20],
  [1302, 'Poring Hat', 'Armor', 'Headgear', 'หมวกโพริ่งน่ารัก DEF 2 เหมาะกับสายสะสม', 20000, 30],
  [1303, 'Sunglasses', 'Armor', 'Headgear', 'แว่นกันแดดสุดเท่ ไม่มีผลกับค่าสถานะ', 3000, 10],
  [1401, 'Emperium', 'Etc', null, 'หินศักดิ์สิทธิ์สำหรับประกาศสงครามกิลด์', 0, 0],
  [1402, 'Elunium', 'Etc', null, 'แร่สำหรับตีบวกเกราะ', 2300, 20],
  [1403, 'Oridecon', 'Etc', null, 'แร่สำหรับตีบวกอาวุธ', 2500, 20],
]

const MONSTERS = [
  [1002, 'Poring', 1, 50, 'Plant', 'Water 1', 2, 1, false],
  [1003, 'Fabre', 2, 63, 'Insect', 'Earth 1', 3, 2, false],
  [1004, 'Lunatic', 3, 55, 'Brute', 'Neutral 1', 4, 2, false],
  [1005, 'Drops', 3, 45, 'Plant', 'Fire 1', 4, 2, false],
  [1031, 'Poporing', 6, 180, 'Plant', 'Poison 1', 12, 8, false],
  [1015, 'Zombie', 15, 420, 'Undead', 'Undead 1', 90, 60, false],
  [1049, 'Skeleton', 16, 500, 'Undead', 'Undead 1', 110, 70, false],
  [1152, 'Orc Skeleton', 24, 1500, 'Undead', 'Undead 1', 420, 260, false],
  [1023, 'Orc Warrior', 44, 4000, 'Humanoid', 'Earth 1', 1500, 900, false],
  [1086, 'Golden Thief Bug', 65, 222000, 'Insect', 'Neutral 2', 240000, 150000, true],
  [1046, 'Doppelganger', 77, 380000, 'Demon', 'Dark 3', 800000, 500000, true],
  [1059, 'Mistress', 78, 378000, 'Insect', 'Wind 4', 700000, 450000, true],
  [1038, 'Osiris', 78, 415000, 'Undead', 'Undead 4', 900000, 550000, true],
  [1150, 'Moonlight Flower', 79, 300000, 'Demon', 'Fire 3', 800000, 500000, true],
  [1272, 'Dark Lord', 80, 720000, 'Demon', 'Dark 4', 1200000, 750000, true],
  [1039, 'Baphomet', 81, 668000, 'Demon', 'Dark 3', 1400000, 900000, true],
  [1751, 'Valkyrie Randgris', 95, 4000000, 'Angel', 'Holy 4', 5000000, 3000000, true],
]

const CHARACTERS = [
  ['Thor', 'Lord Knight', 99, 70, 'Valhalla', 125000000],
  ['Loki', 'Assassin Cross', 98, 70, 'Valhalla', 98000000],
  ['Odin', 'High Wizard', 97, 69, 'Asgard', 142000000],
  ['Freya', 'High Priest', 95, 68, 'Vanaheim', 76000000],
  ['Siegfried', 'Paladin', 93, 67, 'Nibelung', 65000000],
  ['Brunhild', 'Sniper', 92, 66, 'Nibelung', 88000000],
  ['Kaiser', 'Whitesmith', 90, 65, 'Midgard Knights', 54000000],
  ['Aegir', 'Champion', 88, 64, 'Vanaheim', 43000000],
  ['Helios', 'Creator', 86, 63, 'Asgard', 39000000],
  ['Selene', 'Gypsy', 84, 62, 'Midgard Knights', 31000000],
  ['Ragnar', 'Lord Knight', 82, 61, 'Valhalla', 27000000],
  ['Baldur', 'Professor', 80, 60, 'Asgard', 22000000],
  ['Idun', 'High Priest', 78, 59, 'Vanaheim', 19000000],
  ['Tyr', 'Stalker', 76, 58, 'Nibelung', 16000000],
  ['Huginn', 'Sniper', 74, 57, 'Valhalla', 13000000],
  ['Muninn', 'Clown', 72, 56, 'Nibelung', 11000000],
]

const NEWS = [
  {
    title: 'Midgard เปิดให้บริการอย่างเป็นทางการ',
    category: 'ประกาศ',
    excerpt: 'เซิร์ฟเวอร์ไทยอัตรา 50x เปิดประตูให้ผู้เล่นทุกคนแล้ววันนี้ พร้อมระบบบาลานซ์คลาสสิก',
    body: 'ขอต้อนรับผู้เล่นทุกคนเข้าสู่ Midgard Ragnarok Online เซิร์ฟเวอร์ไทยที่เปิดให้บริการแบบถาวร อัตรา Base/Job 50x Drop 3x พร้อมระบบตลาดเสรีและกิลด์วอร์ทุกวันเสาร์ ผู้เล่นใหม่รับ Angel Wing ฟรีเมื่อสร้างตัวละครภายใน 7 วันแรก',
    hoursAgo: 6,
  },
  {
    title: 'อัปเดต Episode 18 — Renewal Balance',
    category: 'อัปเดต',
    excerpt: 'ปรับสมดุลคลาสสายเวทและสายธนู พร้อมเพิ่มดันเจี้ยนใหม่ 3 แห่ง',
    body: 'แพตช์นี้ปรับค่าความเสียหายของสกิลสายเวทให้สอดคล้องกับ Renewal เพิ่มดันเจี้ยน Niflheim Ruins, Thor Volcano Depths และ Glast Heim Sanctum พร้อมไอเทมชุดใหม่ 12 ชิ้น',
    hoursAgo: 30,
  },
  {
    title: 'กิลด์วอร์เปิดทุกวันเสาร์ 20:00',
    category: 'กิจกรรม',
    excerpt: 'ชิงปราสาท Prontera, Geffen และ Aldebaran เพื่อครอบครอง Emperium และสิทธิ์เก็บภาษี',
    body: 'การต่อสู้ชิงปราสาทเปิดทุกวันเสาร์ เวลา 20:00-22:00 น. กิลด์ที่ครอบครองปราสาทจะได้รับสิทธิ์เก็บภาษีจากตลาดและไอเทมพิเศษจากหีบสมบัติประจำสัปดาห์',
    hoursAgo: 72,
  },
  {
    title: 'ปรับอัตราดรอปการ์ดเป็น 1.5x',
    category: 'อัปเดต',
    excerpt: 'เพิ่มโอกาสดรอปการ์ดมอนสเตอร์ทั่วไปเป็น 1.5 เท่า ตามผลโหวตของผู้เล่น',
    body: 'จากผลโหวตใน Discord เซิร์ฟเวอร์ปรับอัตราดรอปการ์ดจาก 1.0x เป็น 1.5x มีผลทันทีกับการรีสตาร์ทเซิร์ฟเวอร์รอบล่าสุด',
    hoursAgo: 120,
  },
  {
    title: 'กิจกรรมต้อนรับผู้เล่นใหม่ รับ Wings ฟรี 7 วัน',
    category: 'กิจกรรม',
    excerpt: 'สมัครสมาชิกและสร้างตัวละครภายในเดือนนี้ รับปีกเทวดาและยาเพิ่มประสบการณ์ 3 วัน',
    body: 'เพียงสมัครสมาชิกและสร้างตัวละคร ระบบจะส่ง Angel Wing และ EXP Potion เข้าไปในกล่องจดหมายในเกมอัตโนมัติภายใน 5 นาที',
    hoursAgo: 168,
  },
]

async function seed() {
  await waitForDb()
  await ensureSchema()

  for (const item of ITEMS) {
    await pool.query(
      `INSERT INTO items (item_id, name, type, subtype, description, price, weight)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (item_id) DO NOTHING`,
      item,
    )
  }

  for (const monster of MONSTERS) {
    await pool.query(
      `INSERT INTO monsters (monster_id, name, level, hp, race, element, exp, job_exp, is_boss)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (monster_id) DO NOTHING`,
      monster,
    )
  }

  for (const character of CHARACTERS) {
    await pool.query(
      `INSERT INTO characters (name, job_class, base_level, job_level, guild, zeny, last_online)
       VALUES ($1, $2, $3, $4, $5, $6, now() - (random() * interval '6 hours'))
       ON CONFLICT (name) DO NOTHING`,
      character,
    )
  }

  const newsCount = await pool.query('SELECT count(*)::int AS count FROM news')
  if (newsCount.rows[0].count === 0) {
    for (const entry of NEWS) {
      await pool.query(
        `INSERT INTO news (title, category, excerpt, body, published_at)
         VALUES ($1, $2, $3, $4, now() - ($5 || ' hours')::interval)`,
        [entry.title, entry.category, entry.excerpt, entry.body, String(entry.hoursAgo)],
      )
    }
  }

  await pool.query(
    `INSERT INTO server_status (id, online_players, channels, uptime_since)
     VALUES (1, 1247, 3, now() - interval '12 days')
     ON CONFLICT (id) DO NOTHING`,
  )

  console.log('[seed] Midgard reference data ready')
}

seed()
  .then(() => pool.end())
  .catch(async (error) => {
    console.error('[seed] failed:', error)
    await pool.end()
    process.exit(1)
  })
