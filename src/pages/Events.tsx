import { Link } from 'react-router-dom'
import { events } from '../data/events'

export default function Events() {
  return (
    <>
      <div className="page-head">
        <span className="eyebrow">Events</span>
        <h1>กิจกรรมประจำเซิร์ฟเวอร์</h1>
        <p>
          กิจกรรมที่จัดเป็นรอบทั้งรายวันและรายสัปดาห์ พร้อมของรางวัลและเงื่อนไขการเข้าร่วม
          โดยกิจกรรมตู้สุ่ม Hotweek มีรายละเอียดไอเทมแยกอยู่ในหน้าตู้สุ่ม
        </p>
      </div>

      <section className="section">
        <div className="grid grid-2">
          {events.map((event) => (
            <article className="panel" key={event.id}>
              <div className="panel-title">
                <span aria-hidden="true">{event.icon}</span>
                <span className="dot" />
                {event.title}
                <span className="pill" style={{ marginLeft: 'auto' }}>
                  {event.tag}
                </span>
              </div>

              <p style={{ color: 'var(--muted)', fontSize: 14 }}>{event.summary}</p>

              <ul className="kv" style={{ marginTop: 16 }}>
                {event.details.map((detail) => (
                  <li key={detail.label}>
                    <span>{detail.label}</span>
                    <b>{detail.value}</b>
                  </li>
                ))}
              </ul>

              {event.list && (
                <>
                  <div className="panel-title" style={{ marginTop: 18 }}>
                    <span className="dot" />
                    {event.list.title}
                  </div>
                  <ul className="item-list">
                    {event.list.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}

              {event.footnote && <p className="note">{event.footnote}</p>}

              {event.id === 'hotweek' && (
                <Link className="btn btn-ghost" to="/gacha" style={{ marginTop: 16 }}>
                  ดูไอเทมในตู้ Hotweek
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
