export interface MapZone {
  id: number
  name: string
  level: string
  element: string
  maps: string[]
  note?: string
}

export const mapZones: MapZone[] = [
  {
    id: 1,
    name: 'ทุ่งพรอนเทรา',
    level: 'Lv 1–25',
    element: 'ธาตุกลาง',
    maps: ['prt_fild01', 'prt_fild02', 'prt_fild03', 'prt_fild04', 'prt_fild05', 'prt_fild06', 'prt_fild07', 'prt_fild08', 'prt_maze01', 'prt_maze02', 'prt_maze03'],
    note: 'ทุ่งรอบเมืองพรอนเทรา และเขาวงกตพรอนเทรา',
  },
  {
    id: 2,
    name: 'ป่าพยอน',
    level: 'Lv 15–55',
    element: 'ธาตุดิน',
    maps: ['pay_fild01', 'pay_fild02', 'pay_fild03', 'pay_fild04', 'pay_fild05', 'pay_fild06', 'pay_fild07', 'pay_fild08', 'pay_fild09', 'pay_fild10', 'pay_fild11', 'pay_dun00', 'pay_dun01', 'pay_dun02', 'pay_dun03', 'pay_dun04'],
    note: 'ป่ารอบเมืองพยอน และถ้ำพยอน',
  },
  {
    id: 3,
    name: 'เมืองเกฟเฟน',
    level: 'Lv 25–60',
    element: 'ธาตุลมและเวท',
    maps: ['gef_fild01', 'gef_fild02', 'gef_fild03', 'gef_fild04', 'gef_fild05', 'gef_fild06', 'gef_fild07', 'gef_fild08', 'gef_fild09', 'gef_fild10', 'gef_fild11', 'gef_fild12', 'gef_fild13', 'gef_fild14', 'gef_dun00', 'gef_dun01', 'gef_dun02'],
    note: 'ทุ่งรอบเกฟเฟน และถ้ำเกฟเฟน',
  },
  {
    id: 4,
    name: 'ทะเลทรายมรก',
    level: 'Lv 30–70',
    element: 'ธาตุไฟและดิน',
    maps: ['moc_fild01', 'moc_fild02', 'moc_fild03', 'moc_fild04', 'moc_fild05', 'moc_fild06', 'moc_fild07', 'moc_fild08', 'moc_fild09', 'moc_fild10', 'moc_fild11', 'moc_fild12', 'moc_fild13', 'moc_fild14', 'moc_fild15', 'moc_fild16', 'moc_fild17', 'moc_fild18', 'moc_fild19', 'moc_fild20', 'moc_fild21', 'moc_fild22', 'moc_pryd01', 'moc_pryd02', 'moc_pryd03', 'moc_pryd04', 'moc_pryd05', 'moc_pryd06', 'anthell01', 'anthell02'],
    note: 'ทะเลทรายรอบมรก พีระมิด และรังมด',
  },
  {
    id: 5,
    name: 'อัลเบอร์ตาและอิซลูด์',
    level: 'Lv 35–70',
    element: 'ธาตุน้ำ',
    maps: ['iz_dun00', 'iz_dun01', 'iz_dun02', 'iz_dun03', 'iz_dun04', 'iz_dun05'],
    note: 'ถ้ำใต้น้ำอิซลูด์',
  },
  {
    id: 6,
    name: 'ปราสาทกลาสท์ไฮม์',
    level: 'Lv 70–95',
    element: 'ธาตุมืด',
    maps: ['glast_01', 'gl_cas01', 'gl_cas02', 'gl_church', 'gl_chyard', 'gl_dun01', 'gl_dun02', 'gl_prison', 'gl_step', 'gl_knt01', 'gl_knt02'],
    note: 'ทางเข้าปราสาท ในปราสาท โบสถ์ สุสาน คุกใต้ดิน และห้องอัศวิน',
  },
  {
    id: 7,
    name: 'ยอดเขามิโยลเนีย',
    level: 'Lv 50–80',
    element: 'ธาตุลม',
    maps: ['mjolnir_01', 'mjolnir_02', 'mjolnir_03', 'mjolnir_04', 'mjolnir_05', 'mjolnir_06', 'mjolnir_07', 'mjolnir_08', 'mjolnir_09', 'mjolnir_10', 'mjolnir_11', 'mjolnir_12'],
    note: 'ไหล่เขามิโยลเนีย',
  },
  {
    id: 8,
    name: 'เกาะโคโมโด',
    level: 'โซนการ์ด',
    element: 'ธาตุดินและพิษ',
    maps: [],
    note: 'โซนการ์ดสะสมประจำเกาะโคโมโด (รายชื่อแมพจะประกาศเพิ่มเติม)',
  },
]

export const mainCities = [
  { map: 'prontera', name: 'เมืองพรอนเทรา' },
  { map: 'payon', name: 'เมืองพยอน' },
  { map: 'geffen', name: 'เมืองเกฟเฟน' },
  { map: 'morocc', name: 'เมืองมรก (ศูนย์กลาง)' },
  { map: 'alberta', name: 'เมืองอัลเบอร์ตา' },
  { map: 'izlude', name: 'เมืองอิซลูด์' },
  { map: 'comodo', name: 'เมืองโคโมโด' },
]
