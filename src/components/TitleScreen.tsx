import { useState } from 'react';
import { BookOpen, Play, RotateCcw, X } from 'lucide-react';
import { COVER_IMAGE } from '../data/rooms';
import { formatTime } from '../game/save';

interface TitleScreenProps {
  hasSavedRun: boolean;
  savedRoomNumber: number;
  bestTime: number | null;
  onStartNew: () => void;
  onContinue: () => void;
}

export function TitleScreen({
  hasSavedRun,
  savedRoomNumber,
  bestTime,
  onStartNew,
  onContinue,
}: TitleScreenProps) {
  const [showHowTo, setShowHowTo] = useState(false);

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-[#0b1120]">
      {/* Illustrated 2D cover backdrop */}
      <img
        src={COVER_IMAGE}
        alt="หอดูดาวลึกลับยามค่ำคืน"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
      />
      {/* Measured dark scrim for high WCAG AA contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#0b1120]/70 to-[#0b1120]/55"
      />

      <main className="relative z-10 w-full max-w-2xl px-6 py-12 text-center animate-mystery-in">
        <p className="text-xs sm:text-sm tracking-widest text-[#e5be6b] font-medium mb-3">
          Escape Room · 3 ด่านแห่งความลับ
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#f5efe6] tracking-tight leading-tight text-balance">
          เงาแห่งหอดูดาว
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#d6cfc4] leading-relaxed max-w-lg mx-auto">
          สำรวจห้องโบราณ ค้นหาเบาะแสที่ซ่อนอยู่ เก็บไอเทมสำคัญ และถอดรหัสลับเพื่อหาทางออกก่อนรุ่งสาง
        </p>

        {bestTime !== null && (
          <p className="mt-3 text-xs text-[#cbb893] font-mono tabular-nums">
            สถิติเวลาดีที่สุด · {formatTime(bestTime)}
          </p>
        )}

        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          {hasSavedRun ? (
            <>
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm sm:text-base font-semibold text-[#16100a] bg-[#d4a043] hover:bg-[#e5b659] active:scale-[0.98] transition-all rounded-lg shadow-lg cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0c674]"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>เล่นต่อ (ด่านที่ {savedRoomNumber})</span>
              </button>
              <button
                type="button"
                onClick={onStartNew}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-medium text-[#f5efe6] bg-[#1e1510]/85 border border-[#d4a043]/40 hover:border-[#d4a043] hover:bg-[#2a1d15] transition-all rounded-lg cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>เริ่มใหม่</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onStartNew}
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-8 py-3 text-base font-semibold text-[#16100a] bg-[#d4a043] hover:bg-[#e5b659] active:scale-[0.98] transition-all rounded-lg shadow-lg cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0c674]"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>เริ่มการผจญภัย</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowHowTo(true)}
          className="mt-6 inline-flex items-center gap-1.5 text-sm text-[#d6cfc4] hover:text-[#f0c674] transition-colors cursor-pointer"
        >
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>วิธีเล่นอย่างย่อ</span>
        </button>
      </main>

      {showHowTo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="howto-title"
        >
          <div className="w-full max-w-md bg-[#18120e] border border-[#d4a043]/40 rounded-2xl p-6 text-[#f5efe6] shadow-2xl animate-mystery-in">
            <div className="flex items-center justify-between mb-4">
              <h2 id="howto-title" className="font-display text-xl font-bold text-[#f0c674]">
                วิธีเล่น
              </h2>
              <button
                type="button"
                onClick={() => setShowHowTo(false)}
                className="p-1.5 text-[#cbb893] hover:text-white rounded-lg cursor-pointer"
                aria-label="ปิดหน้าต่าง"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <ol className="space-y-3 text-sm text-[#e2d8c9] leading-relaxed">
              <li>1. <strong className="text-[#f0c674]">สำรวจห้อง:</strong> แตะสิ่งของในภาพ 2D เพื่อค้นหาเบาะแสและไอเทมที่ซ่อนอยู่</li>
              <li>2. <strong className="text-[#f0c674]">ใช้ไอเทม:</strong> แตะเลือกไอเทมในกระเป๋าด้านล่าง แล้วแตะสิ่งของที่ล็อกอยู่เพื่อใช้งาน</li>
              <li>3. <strong className="text-[#f0c674]">ไขปริศนา:</strong> ถอดรหัสตัวเลข คำศัพท์ เรียงลำดับ และจับคู่สัญลักษณ์เพื่อเปิดประตู</li>
              <li>4. <strong className="text-[#f0c674]">ตัวช่วย:</strong> หากติดขัดสามารถกดปุ่ม “คำใบ้” หรือเปิด “จุดสำรวจ” ได้ตลอดเวลา</li>
            </ol>
            <button
              type="button"
              onClick={() => setShowHowTo(false)}
              className="mt-6 w-full min-h-[44px] py-2.5 text-sm font-semibold text-[#16100a] bg-[#d4a043] hover:bg-[#e5b659] rounded-lg transition-colors cursor-pointer"
            >
              เข้าใจแล้ว
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
