import { ruleGroups, serverHighlights } from '../data/server'

export default function Rules() {
  return (
    <>
      <div className="page-head">
        <span className="eyebrow">Server configuration</span>
        <h1>กติกาเซิร์ฟเวอร์</h1>
        <p>
          สรุประบบและข้อกำหนดหลักของ ZAHARRA RO 5.0 ตั้งแต่ระบบสัตว์เลี้ยง การเปิดอาชีพ
          การจำกัดจำนวนไคลเอนต์ ไปจนถึงแผนเปิดเซิร์ฟเวอร์ในอนาคต
        </p>
      </div>

      <section className="section">
        <div className="grid grid-3">
          {serverHighlights.slice(0, 3).map((item) => (
            <div className="stat" key={item.label}>
              <b>{item.value}</b>
              <span>{item.label}</span>
              <small>{item.note}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="grid grid-2">
          {ruleGroups.map((group) => (
            <div className="panel" key={group.id}>
              <div className="panel-title">
                <span aria-hidden="true">{group.icon}</span>
                <span className="dot" />
                {group.title}
              </div>
              <ul className="kv">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <span>{item.label}</span>
                    <b>{item.value}</b>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="note">
          ตัวเลขและเวลาทั้งหมดเป็นการประมาณการ ปรับได้ตามผลทดสอบและจำนวนผู้เล่นจริง
        </p>
      </section>
    </>
  )
}
