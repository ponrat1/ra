export interface RuleGroup {
  id: string
  title: string
  icon: string
  items: { label: string; value: string }[]
}

export const serverHighlights = [
  { label: 'อาชีพเปิดให้เล่น', value: '6 อาชีพ', note: 'CBT เปิดทุกอาชีพ' },
  { label: 'ไคลเอนต์ต่อ 1 IP', value: '3 จอ', note: 'จำกัดพร้อมกัน' },
  { label: 'เมืองหลวง', value: 'มอร็อค', note: 'ศูนย์กลางกิจกรรม' },
  { label: 'แผนที่วันแรก', value: '~55 แมพ', note: '7 เมืองหลัก · 8 โซน' },
  { label: 'MVP ใน 5.0', value: '16 ตัว', note: 'บอส MVP' },
  { label: 'การ์ดสะสม', value: '120 ใบ', note: '8 โซน · 4 Legendary' },
]

export const ruleGroups: RuleGroup[] = [
  {
    id: 'pet',
    title: 'ระบบสัตว์เลี้ยง',
    icon: '🐾',
    items: [
      { label: 'คอลเล็กชันสัตว์เลี้ยง', value: 'ปิดทั้งหมด' },
      { label: 'คอสตูมสัตว์เลี้ยง', value: 'ไม่มี และไม่มีค่าสถานะใด ๆ' },
      { label: 'คำสั่ง @load', value: 'เปิดใช้งาน' },
      { label: 'ความหิว / การหนี', value: 'สัตว์เลี้ยงไม่อดอาหารและไม่หนี' },
      { label: 'ช่องเก็บของ — สัตว์เลี้ยงทั่วไป', value: '5 ช่อง' },
      { label: 'ช่องเก็บของ — อีโวสายมินิบอส', value: '7 ช่อง' },
      { label: 'ช่องเก็บของ — อีโวสายบอส', value: '12 ช่อง' },
      { label: 'อัตราการเติม', value: '1 : 1' },
    ],
  },
  {
    id: 'job',
    title: 'อาชีพและการเปิดเซิร์ฟ',
    icon: '⚔️',
    items: [
      { label: 'อาชีพเปิดให้เล่นวันแรก', value: '6 อาชีพ' },
      { label: 'อาชีพที่เหลือ', value: 'ประมูลเพื่อเปิดอาชีพต่อไป ด้วยเงิน Zeny' },
      { label: 'กิจกรรม CBT', value: 'เปิดให้ทดลองทุกอาชีพ' },
      { label: 'หลังเปิดจริง', value: 'เหลือ 6 อาชีพตามกำหนด' },
    ],
  },
  {
    id: 'access',
    title: 'การเข้าเล่น',
    icon: '🖥️',
    items: [
      { label: 'จำนวนไคลเอนต์', value: '3 จอ ต่อ 1 IP' },
      { label: 'เมืองหลวง', value: 'มอร็อค (Morocc)' },
      { label: 'เมืองหลักที่เปิด', value: 'prontera, payon, geffen, morocc, alberta, izlude, comodo' },
    ],
  },
  {
    id: 'roadmap',
    title: 'แผนการเปิดเซิร์ฟเวอร์',
    icon: '🗺️',
    items: [
      { label: 'วันแรกของ EP 5.0', value: '7 เมืองหลัก และ 8 โซนแผนที่ รวมประมาณ 55 แมพ' },
      { label: 'บอส MVP ที่เปิดใน 5.0', value: '16 ตัว' },
      { label: 'แผนในอนาคต', value: 'อัปเดตแมพใหม่ต่อเนื่อง 5 ช่วง หลังเปิดจริง' },
      { label: 'หมายเหตุ', value: 'เวลาที่ระบุเป็นการประมาณการ ปรับได้ตามผลทดสอบและจำนวนผู้เล่น' },
    ],
  },
]
