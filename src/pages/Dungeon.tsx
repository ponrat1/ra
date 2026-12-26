import { dungeonDays, dungeonGoal } from '../data/dungeon'
import { legendaryCards } from '../data/cards'

export default function Dungeon() {
  return (
    <>
      <div className="page-head">
        <span className="eyebrow">Zaharran dungeon · 100 floors</span>
        <h1>แผนกิจกรรมลงดัน 100 ชั้น</h1>
        <p>{dungeonGoal}</p>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>ตารางลงดัน 7 วัน</h2>
            <p>แต่ละวันเก็บชั้นตามช่วงที่กำหนด และตีบอสชั้น 101 เพื่อสะสมวัสดุคราฟการ์ด</p>
          </div>
        </div>

        <div className="table-wrap">
          <table className="sched">
            <thead>
              <tr>
                <th>วัน</th>
                <th>ช่วงชั้น</th>
                <th>การ์ดเป้าหมาย</th>
                <th>บอสชั้น 101</th>
                <th>วัสดุที่ได้</th>
                <th>แหล่งวัสดุ</th>
              </tr>
            </thead>
            <tbody>
              {dungeonDays.map((day) => (
                <tr key={day.day}>
                  <td>
                    <span className="day-badge">{day.day}</span>
                  </td>
                  <td>
                    <b>{day.floors}</b>
                  </td>
                  <td>
                    <b>{day.targetCard}</b>
                    <div style={{ color: 'var(--muted)', fontSize: 12.5 }}>{day.cardNote}</div>
                  </td>
                  <td>{day.runs}</td>
                  <td>{day.materials}</td>
                  <td style={{ color: 'var(--muted)' }}>{day.materialSource}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>การ์ดบอส Custom ทั้ง 4 ใบ</h2>
            <p>Legendary — ออกเฉพาะกิจกรรม ใบเดียวต่อรอบกิจกรรม</p>
          </div>
        </div>

        <div className="card-grid">
          {legendaryCards.map((card) => (
            <article className="card-tile legendary" key={card.id}>
              <div className="card-name">
                {card.name}
                <span className="tag">Legendary</span>
              </div>
              <p className="card-effect">{card.effect}</p>
              <p className="card-craft">คราฟ: {card.craft}</p>
            </article>
          ))}
        </div>

        <div className="panel" style={{ marginTop: 20 }}>
          <div className="panel-title">
            <span className="dot" />
            กติกาการ์ดในดัน
          </div>
          <ul className="kv">
            <li>
              <span>บัฟการ์ด</span>
              <b>คิดจากค่าเริ่มต้นของตัวละคร และไม่ทับซ้อนกันเอง</b>
            </li>
            <li>
              <span>บัฟรวมทั้งอัลบั้ม</span>
              <b>ไม่เกิน 12% ต่อตัวละคร</b>
            </li>
            <li>
              <span>ผลใน GvG / PvP</span>
              <b>ไม่มีผล</b>
            </li>
            <li>
              <span>การ์ดซ้ำ</span>
              <b>แลกเป็นฝุ่นการ์ด เอาไปอัปเกรดทำชาโดว์ได้</b>
            </li>
            <li>
              <span>การ์ด MVP</span>
              <b>ใส่ได้ 1 ใบต่อตัวละคร</b>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
