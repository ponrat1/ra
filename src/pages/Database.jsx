import { useEffect, useState } from 'react'
import { Crown, Search, Skull } from 'lucide-react'
import { api, formatNumber } from '../lib/api.js'
import { EmptyState, Loading, SectionHeading } from '../components/ui.jsx'

const TABS = [
  { id: 'items', label: 'ไอเทม' },
  { id: 'monsters', label: 'มอนสเตอร์' },
]

export default function Database() {
  const [tab, setTab] = useState('items')
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')
  const [items, setItems] = useState([])
  const [itemTypes, setItemTypes] = useState([])
  const [monsters, setMonsters] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true)
      const path =
        tab === 'items'
          ? `/items?q=${encodeURIComponent(search)}&type=${encodeURIComponent(type)}`
          : `/monsters?q=${encodeURIComponent(search)}`

      api(path)
        .then((data) => {
          if (tab === 'items') {
            setItems(data.items || [])
            setItemTypes(data.types || [])
          } else {
            setMonsters(data.monsters || [])
          }
        })
        .catch(() => {
          if (tab === 'items') setItems([])
          else setMonsters([])
        })
        .finally(() => setLoading(false))
    }, 250)
    return () => clearTimeout(timer)
  }, [tab, search, type])

  const switchTab = (next) => {
    setTab(next)
    setSearch('')
    setType('')
  }

  const empty = tab === 'items' ? items.length === 0 : monsters.length === 0

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <SectionHeading
        eyebrow="Encyclopedia"
        title="ฐานข้อมูลเกม"
        description="ค้นหาไอเทมและมอนสเตอร์ของเซิร์ฟเวอร์ พร้อมค่าสถานะที่ใช้จริงในเกม"
      />

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {TABS.map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => switchTab(entry.id)}
            className={`rounded-lg border px-4 py-2 text-sm transition ${
              tab === entry.id
                ? 'border-gold/50 bg-gold/12 text-gold-soft'
                : 'border-white/10 text-mist hover:border-gold/30 hover:text-gold-soft'
            }`}
          >
            {entry.label}
          </button>
        ))}
      </div>

      <div className="card mb-5 flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-mist/70" />
          <input
            className="field pl-9"
            placeholder={tab === 'items' ? 'ค้นหาชื่อไอเทมหรือคำอธิบาย' : 'ค้นหาชื่อมอนสเตอร์'}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label={tab === 'items' ? 'ค้นหาไอเทม' : 'ค้นหามอนสเตอร์'}
          />
        </label>
        {tab === 'items' && (
          <select
            className="field sm:w-52"
            value={type}
            onChange={(event) => setType(event.target.value)}
            aria-label="กรองตามประเภทไอเทม"
          >
            <option value="">ทุกประเภท</option>
            {itemTypes.map((entry) => (
              <option key={entry} value={entry}>
                {entry}
              </option>
            ))}
          </select>
        )}
      </div>

      {loading ? (
        <Loading label="กำลังโหลดฐานข้อมูล…" />
      ) : empty ? (
        <EmptyState>ไม่พบรายการที่ตรงกับคำค้นหา</EmptyState>
      ) : tab === 'items' ? (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <article key={item.item_id} className="card card-hover p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-gold-soft">{item.name}</h3>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-mist/80">
                    ID {item.item_id} · {item.type}
                    {item.subtype ? ` · ${item.subtype}` : ''}
                  </p>
                </div>
                <span className="chip">{item.price > 0 ? `${formatNumber(item.price)} z` : 'ไม่ขาย'}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-mist">{item.description}</p>
              <p className="mt-3 text-[11px] text-mist/70">น้ำหนัก {item.weight}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>มอนสเตอร์</th>
                <th>Lv</th>
                <th>HP</th>
                <th>เผ่าพันธุ์</th>
                <th>ธาตุ</th>
                <th className="text-right">Base EXP</th>
                <th className="text-right">Job EXP</th>
              </tr>
            </thead>
            <tbody>
              {monsters.map((monster) => (
                <tr key={monster.monster_id}>
                  <td>
                    <span className="flex items-center gap-2 font-medium text-gold-soft">
                      {monster.is_boss ? (
                        <Crown size={14} className="text-crimson" />
                      ) : (
                        <Skull size={14} className="text-mist/70" />
                      )}
                      {monster.name}
                    </span>
                  </td>
                  <td className="text-mist">{monster.level}</td>
                  <td className="tabular-nums text-mist">{formatNumber(monster.hp)}</td>
                  <td className="text-mist">{monster.race}</td>
                  <td className="text-mist">{monster.element}</td>
                  <td className="text-right tabular-nums text-mist">{formatNumber(monster.exp)}</td>
                  <td className="text-right tabular-nums text-mist">
                    {formatNumber(monster.job_exp)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
