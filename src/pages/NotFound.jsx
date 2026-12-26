import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
        <Compass size={24} />
      </span>
      <h1 className="mt-5 text-2xl font-semibold text-gold-soft">ไม่พบหน้านี้</h1>
      <p className="mt-2 text-sm text-mist">เส้นทางที่คุณเปิดอาจถูกย้ายหรือไม่มีอยู่แล้ว</p>
      <Link to="/" className="btn btn-gold mt-6">
        กลับหน้าแรก
      </Link>
    </div>
  )
}
