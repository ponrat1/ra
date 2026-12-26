import { mainCities, mapZones } from '../data/maps'

export default function Maps() {
  const mapCount = mapZones.reduce((sum, zone) => sum + zone.maps.length, 0)

  return (
    <>
      <div className="page-head">
        <span className="eyebrow">Episode 5.0 · Day one</span>
        <h1>แผนที่ที่เปิดใน EP 5.0</h1>
        <p>
          7 เมืองหลัก และ 8 โซนแผนที่ รวมประมาณ 55 แมพ โดยเมืองหลวงของเซิร์ฟเวอร์คือมอร็อค
          ตัวเลขที่แสดงคือรายชื่อแมพที่ระบุไว้ในสเปก
        </p>
      </div>

      <section className="section">
        <div className="grid grid-3">
          <div className="stat">
            <b>7 เมือง</b>
            <span>เมืองหลัก</span>
            <small>prontera, payon, geffen, morocc, alberta, izlude, comodo</small>
          </div>
          <div className="stat">
            <b>8 โซน</b>
            <span>โซนแผนที่</span>
            <small>ทุ่งพรอนเทรา → เกาะโคโมโด</small>
          </div>
          <div className="stat">
            <b>{mapCount} แมพ</b>
            <span>ระบุในสเปก</span>
            <small>รวมประมาณ 55 แมพเมื่อเปิดจริง</small>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>เมืองหลัก</h2>
            <p>เมืองที่เปิดให้ใช้งานวันแรก</p>
          </div>
        </div>
        <div className="grid grid-4">
          {mainCities.map((city) => (
            <div className="panel" key={city.map}>
              <div className="panel-title" style={{ marginBottom: 4 }}>
                <span className="dot" />
                {city.name}
              </div>
              <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>{city.map}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>โซนแผนที่</h2>
            <p>เรียงตามลำดับโซนพร้อมช่วงเลเวลที่แนะนำ</p>
          </div>
        </div>

        <div className="grid grid-2">
          {mapZones.map((zone) => (
            <article className="panel" key={zone.id}>
              <div className="panel-title">
                <span className="dot" />
                โซน {zone.id} · {zone.name}
                <span className="pill" style={{ marginLeft: 'auto' }}>
                  {zone.level}
                </span>
              </div>

              <span style={{ fontSize: 13, color: 'var(--muted)' }}>{zone.element}</span>
              {zone.note && (
                <p style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 6 }}>{zone.note}</p>
              )}

              {zone.maps.length > 0 ? (
                <ul className="item-list" style={{ marginTop: 14 }}>
                  {zone.maps.map((map) => (
                    <li key={map}>{map}</li>
                  ))}
                </ul>
              ) : (
                <p className="note">ยังไม่ประกาศรายชื่อแมพของโซนนี้</p>
              )}
            </article>
          ))}
        </div>

        <p className="note">
          แผนในอนาคต: อัปเดตแมพใหม่ต่อเนื่อง 5 ช่วงหลังเปิดจริง เวลาที่ระบุเป็นการประมาณการ
          ปรับได้ตามผลทดสอบและจำนวนผู้เล่น
        </p>
      </section>
    </>
  )
}
