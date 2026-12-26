import { useEffect, useState } from 'react'
import { Search, Trophy } from 'lucide-react'
import { api, formatNumber } from '../lib/api.js'
import { EmptyState, Loading, SectionHeading } from '../components/ui.jsx'

const MEDALS = ['text-gold', 'text-[#cfd6e4]', 'text-[#c98a4b]']

export default function Rankings() {
  const [characters, setCharacters] = useState([])
  const [jobs, setJobs] = useState([])
  const [search, setSearch] = useState('')
  const [job, setJob] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true)
      api(`/rankings?q=${encodeURIComponent(search)}&job=${encodeURIComponent(job)}`)
        .then((data) => {
          setCharacters(data.characters || [])
          setJobs(data.jobs || [])
        })
        .catch(() => setCharacters([]))
        .finally(() => setLoading(false))
    }, 250)
    return () => clearTimeout(timer)
  }, [search, job])

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <SectionHeading
        eyebrow="Hall of Fame"
        title="อันดับผู้เล่น"
        description="จัดอันดับจากเลเวลฐานสูงสุด 50 อันดับแรกของเซิร์ฟเวอร์ อัปเดตทุกครั้งที่ผู้เล่นออนไลน์"
      />

      <div className="card mb-5 flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-mist/70" />
          <input
            className="field pl-9"
            placeholder="ค้นหาชื่อตัวละครหรือกิลด์"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="ค้นหาชื่อตัวละครหรือกิลด์"
          />
        </label>
        <select
          className="field sm:w-56"
          value={job}
          onChange={(event) => setJob(event.target.value)}
          aria-label="กรองตามอาชีพ"
        >
          <option value="">ทุกอาชีพ</option>
          {jobs.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <Loading label="กำลังโหลดอันดับผู้เล่น…" />
      ) : characters.length === 0 ? (
        <EmptyState>ไม่พบตัวละครที่ตรงกับเงื่อนไขการค้นหา</EmptyState>
      ) : (
        <div className="card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th className="w-16">อันดับ</th>
                <th>ตัวละคร</th>
                <th>อาชีพ</th>
                <th>Base Lv</th>
                <th>Job Lv</th>
                <th>กิลด์</th>
                <th className="text-right">Zeny</th>
              </tr>
            </thead>
            <tbody>
              {characters.map((character, index) => (
                <tr key={character.name}>
                  <td>
                    <span
                      className={`flex items-center gap-1.5 font-display text-sm font-semibold ${
                        MEDALS[index] || 'text-mist'
                      }`}
                    >
                      {index < 3 ? <Trophy size={14} /> : null}
                      {index + 1}
                    </span>
                  </td>
                  <td className="font-medium text-gold-soft">{character.name}</td>
                  <td className="text-mist">{character.job_class}</td>
                  <td className="font-display text-base text-[#efe8da]">{character.base_level}</td>
                  <td className="text-mist">{character.job_level}</td>
                  <td className="text-mist">{character.guild || '—'}</td>
                  <td className="text-right tabular-nums text-mist">
                    {formatNumber(character.zeny)}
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
