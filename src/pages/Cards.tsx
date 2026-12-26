import { useMemo, useState } from 'react'
import {
  allCards,
  cardRules,
  cardSources,
  legendaryCards,
  mvpCards,
  rarityLabels,
  zoneCards,
  zoneSets,
  type Rarity,
} from '../data/cards'

const rarityOrder: Rarity[] = ['common', 'uncommon', 'rare', 'legendary']

export default function Cards() {
  const [query, setQuery] = useState('')
  const [rarity, setRarity] = useState<Rarity | 'all'>('all')
  const [zone, setZone] = useState<number | 'all'>('all')

  const zoneName = (zoneId: number) => zoneSets.find((z) => z.id === zoneId)?.zone

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()

    return allCards.filter((card) => {
      if (rarity !== 'all' && card.rarity !== rarity) return false
      if (zone !== 'all' && card.zoneId !== zone) return false
      if (!q) return true
      return (
        card.name.toLowerCase().includes(q) ||
        card.effect.toLowerCase().includes(q) ||
        (zoneName(card.zoneId) ?? '').toLowerCase().includes(q)
      )
    })
  }, [query, rarity, zone])

  return (
    <>
      <div className="page-head">
        <span className="eyebrow">Zaharra card collection</span>
        <h1>การ์ดสะสม 120 ใบ</h1>
        <p>
          ชุดการ์ดสะสม “Zaharra” รวม 120 ใบ: Common 64 + Uncommon 32 + MVP (Rare) 20 + บอส Custom
          (Legendary) 4 — บัฟทุกใบคิดจากค่าเริ่มต้นของตัวละคร และบัฟรวมทั้งอัลบั้มไม่เกิน 12%
        </p>
      </div>

      <section className="section">
        <div className="grid grid-4">
          <div className="stat">
            <b>{allCards.length} ใบ</b>
            <span>รวมทั้งชุด</span>
            <small>Common 64 · Uncommon 32 · Rare 20 · Legendary 4</small>
          </div>
          <div className="stat">
            <b>{zoneCards.length} ใบ</b>
            <span>การ์ดประจำโซน</span>
            <small>8 โซน โซนละ 12 ใบ</small>
          </div>
          <div className="stat">
            <b>{mvpCards.length} ใบ</b>
            <span>MVP (Rare)</span>
            <small>ใส่ได้ 1 ใบต่อตัวละคร</small>
          </div>
          <div className="stat">
            <b>{legendaryCards.length} ใบ</b>
            <span>บอส Custom</span>
            <small>ออกเฉพาะกิจกรรมดัน 100 ชั้น</small>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="panel">
          <div className="panel-title">
            <span className="dot" />
            กติกาการ์ด
          </div>
          <ul className="kv">
            {cardRules.map((rule) => (
              <li key={rule}>
                <span>•</span>
                <b style={{ textAlign: 'left' }}>{rule}</b>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>คลังการ์ด</h2>
            <p>ค้นหาด้วยชื่อการ์ด ค่าบัฟ หรือชื่อโซน</p>
          </div>
        </div>

        <div className="filters">
          <input
            className="search"
            type="search"
            placeholder="ค้นหาการ์ด เช่น Poring, Drop, เกฟเฟน"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="ค้นหาการ์ด"
          />
          <span className="result-count">{filtered.length} ใบ</span>
        </div>

        <div className="filters">
          <div className="chips">
            <button
              className={`chip ${rarity === 'all' ? 'active' : ''}`}
              onClick={() => setRarity('all')}
            >
              ทุกระดับ
            </button>
            {rarityOrder.map((r) => (
              <button
                key={r}
                className={`chip ${rarity === r ? 'active' : ''}`}
                onClick={() => setRarity(r)}
              >
                {rarityLabels[r]}
              </button>
            ))}
          </div>
        </div>

        <div className="filters">
          <div className="chips">
            <button className={`chip ${zone === 'all' ? 'active' : ''}`} onClick={() => setZone('all')}>
              ทุกโซน
            </button>
            {zoneSets.map((z) => (
              <button
                key={z.id}
                className={`chip ${zone === z.id ? 'active' : ''}`}
                onClick={() => setZone(z.id)}
              >
                โซน {z.id} · {z.zone}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="note">ไม่พบการ์ดที่ตรงกับเงื่อนไข ลองล้างตัวกรองหรือเปลี่ยนคำค้นหา</p>
        ) : (
          <div className="card-grid">
            {filtered.map((card) => (
              <article className={`card-tile ${card.rarity}`} key={card.id}>
                <div className="card-name">
                  {card.name}
                  <span className="tag">{card.rarity === 'rare' ? 'MVP' : card.rarity}</span>
                </div>
                <p className="card-effect">{card.effect}</p>
                {card.zoneId !== 0 && <p className="card-zone">โซน {card.zoneId} · {zoneName(card.zoneId)}</p>}
                {card.rarity === 'rare' && <p className="card-zone">การ์ด MVP · ใส่ได้ 1 ใบต่อตัวละคร</p>}
                {card.craft && <p className="card-craft">คราฟ: {card.craft}</p>}
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>โซนเซ็ตและฉายา</h2>
            <p>สะสมการ์ดในโซนเดียวกันครบ 4 / 8 / 12 ใบ เพื่อรับบัฟโซนและฉายา</p>
          </div>
        </div>

        <div className="grid grid-2">
          {zoneSets.map((z) => (
            <div className="panel" key={z.id}>
              <div className="panel-title">
                <span className="dot" />
                โซน {z.id} · {z.zone}
                <span className="pill" style={{ marginLeft: 'auto' }}>
                  {z.element}
                </span>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>ฉายา “{z.title}”</p>
              <div className="set-bonus">{z.setBonus}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="panel">
          <div className="panel-title">
            <span className="dot" />
            ระดับการ์ดและแหล่งที่มา
          </div>
          <ul className="kv">
            {cardSources.map((row) => (
              <li key={row.rarity}>
                <span>{row.rarity}</span>
                <b>{row.source}</b>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
