import { useState } from 'react'
import { hotweek, ocpBoxes, ocpNote } from '../data/gacha'

export default function Gacha() {
  const [activeBox, setActiveBox] = useState(ocpBoxes[0].id)
  const box = ocpBoxes.find((b) => b.id === activeBox) ?? ocpBoxes[0]

  return (
    <>
      <div className="page-head">
        <span className="eyebrow">Gacha</span>
        <h1>ตู้สุ่ม</h1>
        <p>
          ตู้สุ่ม Hotweek ประจำวันอาทิตย์ และตู้ OCP EEG 1–5 ที่มาในรูปแบบ flash-sale
          พร้อมอัตราดรอปและรายการไอเทมครบทุกระดับ
        </p>
      </div>

      <section className="section">
        <div className="panel">
          <div className="panel-title">
            <span className="dot" />
            ตู้สุ่ม Hotweek
            <span className="pill" style={{ marginLeft: 'auto' }}>
              {hotweek.schedule}
            </span>
          </div>

          <div className="grid grid-3" style={{ marginBottom: 16 }}>
            {hotweek.costs.map((cost) => (
              <div className="stat" key={cost.type}>
                <b>{cost.amount}</b>
                <span>{cost.type}</span>
              </div>
            ))}
            <div className="stat">
              <b>{hotweek.totalItems} ไอเทม</b>
              <span>ในตู้</span>
              <small>เรทคิดจากจำนวนไอเทมทั้งหมดในตู้</small>
            </div>
          </div>

          <ul className="kv">
            {hotweek.notes.map((note) => (
              <li key={note}>
                <span>•</span>
                <b style={{ textAlign: 'left' }}>{note}</b>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-2" style={{ marginTop: 18 }}>
          {hotweek.tiers.map((tier) => (
            <div className={`tier ${tier.tone}`} key={tier.label}>
              <div className="tier-head">
                <b>{tier.label}</b>
                <span className="pill">
                  {tier.items.length} ไอเทม · {tier.rate}
                </span>
              </div>
              <ul className="item-list">
                {tier.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>OCP EEG 1–5</h2>
            <p>{ocpNote}</p>
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="เลือกตู้ OCP">
          {ocpBoxes.map((item) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={item.id === box.id}
              className={`tab ${item.id === box.id ? 'active' : ''}`}
              onClick={() => setActiveBox(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="grid grid-2">
          {box.tiers.map((tier) => (
            <div className={`tier ${tier.tone}`} key={`${box.id}-${tier.label}`}>
              <div className="tier-head">
                <b>{tier.label}</b>
                <span className="pill">
                  {tier.items.length} ไอเทม · {tier.rate}
                </span>
              </div>
              <ul className="item-list">
                {tier.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="note">
          ไอเทมระดับทั่วไปและวัตถุดิบพิเศษ (SAPPHIRE / DIAMOND / RUBY / TOPAZ PLUS) ใช้ร่วมกันทุกตู้ OCP
          โดยอัตราที่แสดงเป็นอัตราต่อไอเทมตามที่กำหนดในสเปก
        </p>
      </section>
    </>
  )
}
