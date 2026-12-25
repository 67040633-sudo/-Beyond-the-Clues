import { RotateCcw, Star, Trophy } from 'lucide-react';
import { COVER_IMAGE, ROOMS } from '../data/rooms';
import { formatTime } from '../game/save';
import type { GameProgress } from '../types/escape';

interface VictoryScreenProps {
  progress: GameProgress;
  bestTime: number;
  onPlayAgain: () => void;
  onBackTitle: () => void;
}

export function VictoryScreen({
  progress,
  bestTime,
  onPlayAgain,
  onBackTitle,
}: VictoryScreenProps) {
  const stars = progress.hintsUsed === 0 ? 3 : progress.hintsUsed <= 3 ? 2 : 1;

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-[#0b1120] p-4 sm:p-6">
      <img
        src={COVER_IMAGE}
        alt="แสงรุ่งอรุณเหนือหอดูดาว"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,160,67,0.28)_0%,_rgba(11,17,32,0.92)_65%)]"
      />

      <main className="relative z-10 w-full max-w-2xl bg-[#16110d]/95 border border-[#d4a043]/45 rounded-2xl p-6 sm:p-10 shadow-2xl animate-mystery-in">
        <div className="text-center pb-7 border-b border-[#d4a043]/20">
          <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f0c674] mb-3">
            <Trophy className="w-4 h-4" aria-hidden="true" />
            <span>หลบหนีสำเร็จครบทั้ง 3 ด่าน</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#f5efe6]">
            อิสรภาพใต้แสงรุ่งอรุณ
          </h1>
          <p className="text-sm text-[#d6cfc4] mt-2">
            คุณถอดรหัสความลับทั้งหมดของเงาแห่งหอดูดาวได้สำเร็จแล้ว
          </p>

          <div className="flex items-center justify-center gap-2 mt-5" aria-label={`ได้ ${stars} จาก 3 ดาว`}>
            {[1, 2, 3].map((idx) => (
              <Star
                key={idx}
                className={`w-7 h-7 ${
                  idx <= stars
                    ? 'text-[#f0c674] fill-[#f0c674]'
                    : 'text-[#4d4235]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Metrics strip */}
        <div className="grid grid-cols-3 gap-4 py-6 border-b border-[#d4a043]/20 text-center">
          <div>
            <p className="text-xs text-[#b8a991] mb-1">เวลาที่ใช้</p>
            <p className="font-mono text-2xl font-semibold tabular-nums text-[#f5efe6]">
              {formatTime(progress.elapsedSeconds)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#b8a991] mb-1">เบาะแสที่พบ</p>
            <p className="font-mono text-2xl font-semibold tabular-nums text-[#f0c674]">
              {progress.clues.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#b8a991] mb-1">คำใบ้ที่ใช้</p>
            <p className="font-mono text-2xl font-semibold tabular-nums text-[#f5efe6]">
              {progress.hintsUsed}
            </p>
          </div>
        </div>

        <p className="text-center text-xs font-mono tabular-nums text-[#cbb893] mt-4">
          เวลาดีที่สุดของคุณ · {formatTime(bestTime)}
        </p>

        {/* Chapter recap */}
        <ul className="mt-6 space-y-2.5 text-sm">
          {ROOMS.map((room) => (
            <li
              key={room.id}
              className="flex items-center justify-between py-2.5 px-3.5 rounded-xl bg-[#0e1526]/80 border border-[#d4a043]/15"
            >
              <div>
                <span className="text-[#e5be6b] font-mono text-xs mr-2">0{room.id}</span>
                <span className="text-[#f5efe6] font-medium">{room.title}</span>
              </div>
              <span className="text-xs text-[#cbb893]">ผ่านแล้ว</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackTitle}
            className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#d6cfc4] hover:text-white transition-colors cursor-pointer"
          >
            กลับหน้าแรก
          </button>
          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm sm:text-base font-semibold text-[#16100a] bg-[#d4a043] hover:bg-[#e5b659] active:scale-[0.98] transition-all rounded-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>เล่นใหม่อีกครั้ง</span>
          </button>
        </div>
      </main>
    </div>
  );
}
