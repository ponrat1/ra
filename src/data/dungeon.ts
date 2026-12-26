export interface DungeonDay {
  day: number
  floors: string
  targetCard: string
  cardNote: string
  runs: string
  materials: string
  materialSource: string
}

export const dungeonDays: DungeonDay[] = [
  {
    day: 1,
    floors: 'ชั้น 1–15',
    targetCard: 'Frostveil Warden',
    cardNote: 'ลดดาเมจรับจาก MVP 8%',
    runs: 'บอสชั้น 101: 2 รอบ',
    materials: 'แก่นบอสชั้น 101 ×8, เกล็ดน้ำแข็งนิรันดร์ ×4',
    materialSource: 'หาจากบาบีรัน Strouf อัตราดรอป 1.49%',
  },
  {
    day: 2,
    floors: 'ชั้น 16–30',
    targetCard: 'Zaharran Eclipse',
    cardNote: '+1% ทุกค่าต่อการ์ด Rare 1 ใบ (สูงสุด 10%)',
    runs: 'บอสชั้น 101: 2 รอบ',
    materials: 'แก่นบอสชั้น 101 ×8, เศษจันทรุปราคา ×4',
    materialSource: 'หาจากนิฟเฮม Loli Ruri อัตราดรอป 1.49%',
  },
  {
    day: 3,
    floors: 'ชั้น 31–44',
    targetCard: 'Emberhorn Colossus',
    cardNote: '+5% Drop จาก MVP',
    runs: 'บอสชั้น 101: 2 รอบ',
    materials: 'แก่นบอสชั้น 101 ×8, เขาอัคคี ×4',
    materialSource: 'หาจากดันแมกม่า Nightmare Terror อัตราดรอป 1.49%',
  },
  {
    day: 4,
    floors: 'ชั้น 45–58',
    targetCard: 'Zaharran Eclipse',
    cardNote: '+1% ทุกค่าต่อการ์ด Rare 1 ใบ (สูงสุด 10%)',
    runs: 'บอสชั้น 101: 2 รอบ',
    materials: 'แก่นบอสชั้น 101 ×8, เศษจันทรุปราคา ×4',
    materialSource: 'หาจากนิฟเฮม Loli Ruri อัตราดรอป 1.49%',
  },
  {
    day: 5,
    floors: 'ชั้น 59–72',
    targetCard: 'Emberhorn Colossus',
    cardNote: '+5% Drop จาก MVP',
    runs: 'บอสชั้น 101: 2 รอบ',
    materials: 'แก่นบอสชั้น 101 ×8, เขาอัคคี ×4',
    materialSource: 'หาจากดันแมกม่า Nightmare Terror อัตราดรอป 1.49%',
  },
  {
    day: 6,
    floors: 'ชั้น 73–86',
    targetCard: 'Emberhorn Colossus',
    cardNote: '+5% Drop จาก MVP',
    runs: 'บอสชั้น 101: 2 รอบ',
    materials: 'แก่นบอสชั้น 101 ×8, เขาอัคคี ×4',
    materialSource: 'หาจากดันแมกม่า Nightmare Terror อัตราดรอป 1.49%',
  },
  {
    day: 7,
    floors: 'ชั้น 87–100',
    targetCard: 'Zaharra Guardian',
    cardNote: '+5% EXP จาก MVP, +2% MaxHP',
    runs: 'บอสชั้น 101: 2 รอบ',
    materials: 'แก่นบอสชั้น 101 ×8, เกราะผู้พิทักษ์ ×4',
    materialSource: 'หาจากเกาสเฮม Knight of Abyss อัตราดรอป 1.49%',
  },
]

export const dungeonGoal =
  'เก็บการ์ดบอส Custom ทั้ง 4 ใบ และคราฟของจากบอสชั้น 101 — ระดับความยาก: ผู้เล่นของครบ พร้อมลุยดันยาก'
