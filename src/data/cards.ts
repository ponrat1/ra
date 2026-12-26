export type Rarity = 'common' | 'uncommon' | 'rare' | 'legendary'

export interface Card {
  id: string
  name: string
  effect: string
  rarity: Rarity
  zoneId: number
  craft?: string
}

export interface ZoneSet {
  id: number
  zone: string
  element: string
  title: string
  setBonus: string
}

export const rarityLabels: Record<Rarity, string> = {
  common: 'Common',
  uncommon: 'Uncommon',
  rare: 'MVP (Rare)',
  legendary: 'บอส Custom (Legendary)',
}

export const zoneSets: ZoneSet[] = [
  {
    id: 1,
    zone: 'ทุ่งพรอนเทรา',
    element: 'ธาตุกลาง',
    title: 'ชาวทุ่งพรอนเทรา',
    setBonus: '4/8/12 ใบ : +1% / +2% / +3% EXP ทั้งหมด',
  },
  {
    id: 2,
    zone: 'ป่าพยอน',
    element: 'ธาตุดิน',
    title: 'ผู้เฝ้าป่าพยอน',
    setBonus: '4/8/12 ใบ : +1% / +2% / +3% MaxHP',
  },
  {
    id: 3,
    zone: 'เมืองเกฟเฟน',
    element: 'ธาตุลมและเวท',
    title: 'นักเวทเกฟเฟน',
    setBonus: '4/8/12 ใบ : +1% / +2% / +3% MaxSP และฟื้น SP เร็วขึ้น',
  },
  {
    id: 4,
    zone: 'ทะเลทรายมรก',
    element: 'ธาตุไฟและดิน',
    title: 'นักล่าแห่งมรก',
    setBonus: '4/8/12 ใบ : +1% / +2% / +3% ATK',
  },
  {
    id: 5,
    zone: 'เมืองอัลเบอร์ตา',
    element: 'ธาตุน้ำ',
    title: 'ลูกเรืออัลเบอร์ตา',
    setBonus: '4/8/12 ใบ : +1% / +2% / +3% Drop จากมอนสเตอร์ธาตุน้ำ',
  },
  {
    id: 6,
    zone: 'ปราสาทกลาสท์ไฮม์',
    element: 'ธาตุมืด',
    title: 'ผู้รอดจากกลาสท์ไฮม์',
    setBonus: '4/8/12 ใบ : +1% / +2% / +3% ดาเมจใส่มอนสเตอร์อสูร',
  },
  {
    id: 7,
    zone: 'ยอดเขามิโยลเนีย',
    element: 'ธาตุลม',
    title: 'ผู้พิชิตยอดมิโยลเนีย',
    setBonus: '4/8/12 ใบ : +1% / +2% / +3% Flee และ Hit',
  },
  {
    id: 8,
    zone: 'เกาะโคโมโด',
    element: 'ธาตุดินและพิษ',
    title: 'ผู้เฝ้าเกาะโคโมโด',
    setBonus: '4/8/12 ใบ : +1% / +2% / +3% DEF',
  },
]

const c = (zoneId: number, rarity: Rarity, name: string, effect: string): Card => ({
  id: `z${zoneId}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
  zoneId,
  rarity,
  name,
  effect,
})

export const zoneCards: Card[] = [
  // โซน 1 ทุ่งพรอนเทรา (ธาตุกลาง) 12 ใบ
  c(1, 'common', 'Poring', '+1% Drop (ธาตุน้ำ)'),
  c(1, 'common', 'Fabre', '+20 MaxHP'),
  c(1, 'common', 'Lunatic', '+1% EXP'),
  c(1, 'common', 'Drops', '+1% Drop'),
  c(1, 'common', 'Chonchon', '+1% Flee'),
  c(1, 'common', 'Roda Frog', '+1% MaxSP'),
  c(1, 'common', 'Thief Bug', '+1% ATK'),
  c(1, 'common', 'Creamy', '+1% EXP จากมอนสเตอร์ธาตุกลาง'),
  c(1, 'uncommon', 'Mastering', '+2% EXP'),
  c(1, 'uncommon', 'Angeling', '+2% MaxHP'),
  c(1, 'uncommon', 'Deviling', '+2% Drop'),
  c(1, 'uncommon', 'Ghostring', '+2% Flee'),

  // โซน 2 ป่าพยอน (ธาตุดิน) 12 ใบ
  c(2, 'common', 'Spore', '+20 MaxHP'),
  c(2, 'common', 'Poison Spore', '+1% ต้านพิษ'),
  c(2, 'common', 'Boa', '+1% ATK'),
  c(2, 'common', 'Willow', '+1% DEF'),
  c(2, 'common', 'Zombie', '+1% MaxHP'),
  c(2, 'common', 'Munak', '+1% EXP'),
  c(2, 'common', 'Bongun', '+1% Hit'),
  c(2, 'common', 'Yoyo', '+1% Drop'),
  c(2, 'uncommon', 'Nine Tail', '+2% MaxHP'),
  c(2, 'uncommon', 'Baphomet Jr.', '+2% ATK'),
  c(2, 'uncommon', 'Sohee', '+2% MaxSP'),
  c(2, 'uncommon', 'Dokebi', '+2% ต้านธาตุดิน'),

  // โซน 3 เมืองเกฟเฟน (ธาตุลมและเวท) 12 ใบ
  c(3, 'common', 'Rocker', '+1% MaxSP'),
  c(3, 'common', 'Horn', '+1% DEF'),
  c(3, 'common', 'Coco', '+1% Flee'),
  c(3, 'common', 'Dustiness', 'ลดการใช้ SP 1%'),
  c(3, 'common', 'Giearth', '+1% ต้านธาตุดิน'),
  c(3, 'common', 'Metaller', '+1% ATK'),
  c(3, 'common', 'Wild Rose', '+1% Hit'),
  c(3, 'common', 'Flora', '+20 MaxSP'),
  c(3, 'uncommon', 'Nightmare', '+2% MaxSP'),
  c(3, 'uncommon', 'Marionette', '+2% Flee'),
  c(3, 'uncommon', 'Creamy Fear', '+2% ดาเมจธาตุลม'),
  c(3, 'uncommon', 'Gibbet', '+2% ต้านธาตุมืด'),

  // โซน 4 ทะเลทรายมรก (ธาตุไฟและดิน) 12 ใบ
  c(4, 'common', 'Andre', '+1% ATK'),
  c(4, 'common', 'Deniro', '+1% ATK'),
  c(4, 'common', 'Piere', '+1% Hit'),
  c(4, 'common', 'Soldier Andre', '+1% DEF'),
  c(4, 'common', 'Scorpion', '+1% ดาเมจธาตุดิน'),
  c(4, 'common', 'Hode', '+1% ต้านธาตุไฟ'),
  c(4, 'common', 'Sandman', '+1% Flee'),
  c(4, 'common', 'Frilldora', '+1% Drop'),
  c(4, 'uncommon', 'Desert Wolf', '+2% ATK'),
  c(4, 'uncommon', 'Pasana', '+2% ต้านธาตุไฟ'),
  c(4, 'uncommon', 'Arclouse', '+2% Hit'),
  c(4, 'uncommon', 'Requiem', '+2% ดาเมจธาตุไฟ'),

  // โซน 5 เมืองอัลเบอร์ตา (ธาตุน้ำ) 12 ใบ
  c(5, 'common', 'Marina', '+1% Drop'),
  c(5, 'common', 'Vadon', '+1% ต้านธาตุน้ำ'),
  c(5, 'common', 'Kukre', '+20 MaxHP'),
  c(5, 'common', 'Obeaune', '+1% MaxSP'),
  c(5, 'common', 'Phen', '+1% Drop'),
  c(5, 'common', 'Swordfish', '+1% ATK'),
  c(5, 'common', 'Merman', '+1% DEF'),
  c(5, 'common', 'Hydra', '+1% ดาเมจธาตุน้ำ'),
  c(5, 'uncommon', 'Marc', '+2% ต้านธาตุน้ำ'),
  c(5, 'uncommon', 'Deviace', '+2% Drop'),
  c(5, 'uncommon', 'Strouf', '+2% ATK'),
  c(5, 'uncommon', 'Sea Otter', '+2% MaxHP'),

  // โซน 6 ปราสาทกลาสท์ไฮม์ (ธาตุมืด) 12 ใบ
  c(6, 'common', 'Zombie', '+1% MaxHP'),
  c(6, 'common', 'Skeleton', '+1% ATK'),
  c(6, 'common', 'Skeleton Worker', '+1% ดาเมจอมนุษย์'),
  c(6, 'common', 'Ghoul', '+1% DEF'),
  c(6, 'common', 'Drainliar', '+1% Drop'),
  c(6, 'common', 'Whisper', '+1% Flee'),
  c(6, 'common', 'Dark Frame', '+1% ต้านธาตุมืด'),
  c(6, 'common', 'Zombie Prisoner', '+1% MaxHP'),
  c(6, 'uncommon', 'Raydric', '+2% DEF'),
  c(6, 'uncommon', 'Khalitzburg', '+2% MaxHP'),
  c(6, 'uncommon', 'Abysmal Knight', '+2% ดาเมจธาตุมืด'),
  c(6, 'uncommon', 'Injustice', '+2% ATK'),

  // โซน 7 ยอดเขามิโยลเนีย (ธาตุลม) 12 ใบ
  c(7, 'common', 'Grand Peco', '+1% Flee'),
  c(7, 'common', 'Sleeper', '+1% MaxHP'),
  c(7, 'common', 'Goat', '+1% Hit'),
  c(7, 'common', 'Harpy', '+1% Flee'),
  c(7, 'common', 'Sasquatch', '+1% DEF'),
  c(7, 'common', 'Gullinbursti', '+1% ATK'),
  c(7, 'common', 'Side Winder', '+1% Drop'),
  c(7, 'common', 'Bloody Butterfly', '+1% MaxSP'),
  c(7, 'uncommon', 'Majoruros', '+2% ATK'),
  c(7, 'uncommon', 'Ferus', '+2% MaxHP'),
  c(7, 'uncommon', 'Acidus', '+2% ดาเมจธาตุลม'),
  c(7, 'uncommon', 'Nepenthes', '+2% ต้านธาตุลม'),

  // โซน 8 เกาะโคโมโด (ธาตุดินและพิษ) 12 ใบ
  c(8, 'common', 'Anacondaq', '+1% ATK'),
  c(8, 'common', 'Golem', '+1% DEF'),
  c(8, 'common', 'Stalactic Golem', '+1% MaxHP'),
  c(8, 'common', 'Shinobi', '+1% Flee'),
  c(8, 'common', 'Marduk', '+1% ต้านธาตุไฟ'),
  c(8, 'common', 'Poison Toad', '+1% ต้านพิษ'),
  c(8, 'common', 'Alligator', '+1% Drop'),
  c(8, 'common', 'Grove', '+1% MaxHP'),
  c(8, 'uncommon', 'Tamruan', '+2% DEF'),
  c(8, 'uncommon', 'Mummy', '+2% ต้านธาตุมืด'),
  c(8, 'uncommon', 'Ancient Mummy', '+2% MaxHP'),
  c(8, 'uncommon', 'Nightmare Terror', '+2% ดาเมจธาตุดิน'),
]

export const mvpCards: Card[] = [
  c(0, 'rare', 'Baphomet', '+3% ดาเมจธาตุมืด'),
  c(0, 'rare', 'Moonlight Flower', '+2% ความเร็วเดิน, +1% Flee'),
  c(0, 'rare', 'Mistress', '+2% MaxSP, ลดการใช้ SP 5%'),
  c(0, 'rare', 'Doppelganger', '+2% ASPD'),
  c(0, 'rare', 'Drake', '+3% ดาเมจธาตุน้ำ'),
  c(0, 'rare', 'Eddga', '+2% MaxHP'),
  c(0, 'rare', 'Phreeoni', '+3% Hit'),
  c(0, 'rare', 'Orc Hero', '+2% ATK'),
  c(0, 'rare', 'Orc Lord', '+2% DEF'),
  c(0, 'rare', 'Tao Gunka', '+2% MaxHP แต่ -1% DEF'),
  c(0, 'rare', 'Osiris', '+2% ดาเมจอสูร'),
  c(0, 'rare', 'Amon Ra', '+2% EXP จากมอนสเตอร์อสูร'),
  c(0, 'rare', 'Dark Lord', '+2% ดาเมจธาตุศักดิ์สิทธิ์'),
  c(0, 'rare', 'Stormy Knight', '+2% ดาเมจธาตุลม'),
  c(0, 'rare', 'Lady Tanee', '+2% Drop จากธาตุดิน'),
  c(0, 'rare', 'RSX-0806', '+2% DEF, +1% MDEF'),
  c(0, 'rare', 'Ktullanux', '+3% ดาเมจธาตุไฟ'),
  c(0, 'rare', 'Ifrit', '+3% ดาเมจธาตุดิน'),
  c(0, 'rare', 'Valkyrie Randgris', '+2% EXP ทั้งหมด'),
  c(0, 'rare', 'Beelzebub', '+2% Drop ทั้งหมด'),
]

export const legendaryCards: Card[] = [
  {
    id: 'legend-zaharra-guardian',
    name: 'Zaharra Guardian',
    effect: '+5% EXP จาก MVP, +2% MaxHP',
    rarity: 'legendary',
    zoneId: 0,
    craft: 'แก่นบอสชั้น 101 ×8 + เกราะผู้พิทักษ์ ×4',
  },
  {
    id: 'legend-frostveil-warden',
    name: 'Frostveil Warden',
    effect: 'ลดดาเมจรับจาก MVP 8%',
    rarity: 'legendary',
    zoneId: 0,
    craft: 'แก่นบอสชั้น 101 ×8 + เกล็ดน้ำแข็งนิรันดร์ ×4',
  },
  {
    id: 'legend-emberhorn-colossus',
    name: 'Emberhorn Colossus',
    effect: '+5% Drop จาก MVP',
    rarity: 'legendary',
    zoneId: 0,
    craft: 'แก่นบอสชั้น 101 ×8 + เขาอัคคี ×4',
  },
  {
    id: 'legend-zaharran-eclipse',
    name: 'Zaharran Eclipse',
    effect: '+1% ทุกค่าต่อการ์ด Rare 1 ใบในอัลบั้ม (สูงสุด 10%)',
    rarity: 'legendary',
    zoneId: 0,
    craft: 'แก่นบอสชั้น 101 ×8 + เศษจันทรุปราคา ×4',
  },
]

export const allCards: Card[] = [...zoneCards, ...mvpCards, ...legendaryCards]

export const cardRules = [
  'บัฟทุกใบคิดจากค่าเริ่มต้นของตัวละคร และไม่ทับซ้อนกันเอง',
  'บัฟรวมทั้งอัลบั้มไม่เกิน 12% ต่อตัวละคร',
  'ไม่มีผลใน GvG / PvP',
  'การ์ดซ้ำแลกเป็นฝุ่นการ์ด เอาไปอัปเกรดทำชาโดว์ได้',
  'การ์ด MVP ใส่ได้ 1 ใบต่อตัวละคร',
]

export const cardSources = [
  { rarity: 'Common', source: 'มอนสเตอร์ทั่วไปในแผนที่ 8 โซน' },
  { rarity: 'Uncommon', source: 'มอนสเตอร์หายากและหัวหน้าโซน' },
  { rarity: 'Rare', source: 'บอส MVP' },
  { rarity: 'Legendary', source: 'บอส Custom ประจำเซิร์ฟเวอร์ ใบเดียวต่อรอบกิจกรรม' },
]
