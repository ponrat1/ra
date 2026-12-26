import { Download, HardDrive, MonitorPlay, Wrench } from 'lucide-react'
import { SectionHeading } from '../components/ui.jsx'

const CLIENTS = [
  {
    name: 'Midgard Full Client',
    version: 'v18.3.2',
    size: '4.2 GB',
    note: 'ตัวเกมเต็มสำหรับผู้เล่นใหม่ แตกไฟล์แล้วเล่นได้ทันที',
    primary: true,
  },
  {
    name: 'Patch Only',
    version: 'v18.3.2',
    size: '86 MB',
    note: 'สำหรับผู้เล่นที่ติดตั้งตัวเกมเดิมไว้แล้ว',
  },
  {
    name: 'Ragnarok Classic Installer',
    version: 'kRO 2024',
    size: '3.8 GB',
    note: 'ตัวติดตั้งพื้นฐาน ใช้คู่กับแพตช์ของเซิร์ฟเวอร์',
  },
]

const REQUIREMENTS = [
  ['ระบบปฏิบัติการ', 'Windows 10 / 11 (64-bit)'],
  ['ซีพียู', 'Intel Core i3 ขึ้นไป'],
  ['หน่วยความจำ', '4 GB RAM (แนะนำ 8 GB)'],
  ['พื้นที่ว่าง', 'อย่างน้อย 8 GB'],
  ['การ์ดจอ', 'รองรับ DirectX 9.0c'],
  ['อินเทอร์เน็ต', '5 Mbps ขึ้นไป'],
]

const STEPS = [
  'ดาวน์โหลด Midgard Full Client แล้วแตกไฟล์ไปยังโฟลเดอร์ที่ต้องการ',
  'รัน MidgardSetup.exe และเลือกโฟลเดอร์ติดตั้ง (ไม่ควรอยู่ใน Program Files)',
  'เปิด MidgardRO.exe เพื่อแพตช์อัตโนมัติ แล้วเข้าสู่ระบบด้วยบัญชีที่สมัครบนเว็บ',
]

export default function Downloads() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <SectionHeading
        eyebrow="Download"
        title="ดาวน์โหลดตัวเกม"
        description="ตัวเกมทั้งหมดฟรี ไม่มีค่าใช้จ่าย แนะนำให้ปิดโปรแกรมแอนตี้ไวรัสชั่วคราวระหว่างติดตั้ง"
      />

      <div className="grid gap-4 md:grid-cols-3">
        {CLIENTS.map((client) => (
          <article
            key={client.name}
            className={`card card-hover flex flex-col p-5 ${client.primary ? 'ring-1 ring-gold/30' : ''}`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-lg border border-gold/30 bg-gold/10 text-gold">
                <Download size={18} />
              </span>
              <span className="chip">{client.version}</span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-gold-soft">{client.name}</h3>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-mist">{client.note}</p>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-mist/80">
              <HardDrive size={13} /> {client.size}
            </p>
            <button type="button" className="btn btn-gold mt-4 w-full" disabled>
              ลิงก์ดาวน์โหลดเร็ว ๆ นี้
            </button>
          </article>
        ))}
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-gold-soft">
            <MonitorPlay size={17} className="text-gold" /> สเปกเครื่องแนะนำ
          </h2>
          <dl className="mt-4 divide-y divide-white/6 text-sm">
            {REQUIREMENTS.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-2.5">
                <dt className="text-mist">{label}</dt>
                <dd className="text-right text-[#efe8da]">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="card p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-gold-soft">
            <Wrench size={17} className="text-gold" /> วิธีติดตั้ง
          </h2>
          <ol className="mt-4 space-y-4">
            {STEPS.map((step, index) => (
              <li key={step} className="flex gap-3 text-sm leading-relaxed text-mist">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gold/35 bg-gold/10 font-display text-xs text-gold-soft">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <div className="gold-rule my-5" />
          <p className="text-sm leading-relaxed text-mist">
            หากแพตช์ค้าง ให้ปิดโปรแกรมแล้วเปิดใหม่ หรือติดต่อทีมงานผ่าน Discord
            พร้อมแนบไฟล์ <span className="text-gold-soft">patch_log.txt</span>
          </p>
        </section>
      </div>
    </div>
  )
}
