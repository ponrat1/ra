import { Link } from 'react-router-dom'
import { serverHighlights } from '../data/server'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <span className="eyebrow">Episode 5.0 · เปิดให้เล่นวันแรก</span>
          <h1>
            เซิร์ฟเวอร์ <em>ZAHARRA RO</em>
            <br />
            ข้อมูลครบในที่เดียว
          </h1>
          <p>
            7 เมืองหลัก 8 โซนแผนที่ ประมาณ 55 แมพ บอส MVP 16 ตัว พร้อมระบบการ์ดสะสม 120 ใบ
            ดันเจี้ยน 100 ชั้น และกิจกรรมประจำวันทั้งทายชื่อมอนสเตอร์และล่ากล่องสมบัติ
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/cards">
              ดูการ์ดสะสม 120 ใบ
            </Link>
            <Link className="btn btn-ghost" to="/rules">
              กติกาเซิร์ฟเวอร์
            </Link>
          </div>
        </div>

        <div className="hero-emblem">
          <b>5.0</b>
          <span>Zaharra</span>
        </div>
      </section>

      <section className="section">
        <div className="grid grid-3">
          {serverHighlights.map((item) => (
            <div className="stat" key={item.label}>
              <b>{item.value}</b>
              <span>{item.label}</span>
              <small>{item.note}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>เข้าไปดูส่วนต่าง ๆ</h2>
            <p>ทุกหัวข้ออ้างอิงจากสเปกเซิร์ฟเวอร์ 5.0</p>
          </div>
        </div>

        <div className="grid grid-3">
          <Link className="link-card" to="/rules">
            <span className="icon">📜</span>
            <b>กติกาเซิร์ฟเวอร์</b>
            <span>ระบบสัตว์เลี้ยง อาชีพ จำนวนจอต่อ IP และแผนเปิดเซิร์ฟเวอร์</span>
          </Link>
          <Link className="link-card" to="/events">
            <span className="icon">🎯</span>
            <b>กิจกรรม</b>
            <span>ทายชื่อมอนสเตอร์ ล่ากล่องสมบัติ และกิจกรรม CBT</span>
          </Link>
          <Link className="link-card" to="/maps">
            <span className="icon">🗺️</span>
            <b>แผนที่ EP 5.0</b>
            <span>7 เมืองหลัก และ 8 โซนแผนที่ พร้อมช่วงเลเวล</span>
          </Link>
          <Link className="link-card" to="/cards">
            <span className="icon">🃏</span>
            <b>การ์ดสะสม Zaharra</b>
            <span>Common 64 + Uncommon 32 + MVP 20 + Legendary 4</span>
          </Link>
          <Link className="link-card" to="/dungeon">
            <span className="icon">🏯</span>
            <b>ดันเจี้ยน 100 ชั้น</b>
            <span>แผนลงดัน 7 วัน และการ์ดบอส Custom ทั้ง 4 ใบ</span>
          </Link>
          <Link className="link-card" to="/gacha">
            <span className="icon">🎰</span>
            <b>ตู้สุ่ม</b>
            <span>Hotweek ทุกวันอาทิตย์ และ OCP EEG 1–5 แบบ flash-sale</span>
          </Link>
        </div>
      </section>
    </>
  )
}
