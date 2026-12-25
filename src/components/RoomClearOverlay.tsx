import { ArrowRight } from 'lucide-react';
import type { RoomDefinition } from '../types/escape';

interface RoomClearOverlayProps {
  room: RoomDefinition;
  isFinalRoom: boolean;
  onContinue: () => void;
}

export function RoomClearOverlay({ room, isFinalRoom, onContinue }: RoomClearOverlayProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#070b14]">
      {/* Warm golden sunrise/lantern beam spilling behind swinging doors */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(240,198,116,0.72)_0%,_rgba(180,120,40,0.28)_38%,_rgba(7,11,20,0.96)_78%)] animate-golden-bloom"
      />

      {/* Left swinging wooden/brass door leaf */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-0 w-1/2 bg-gradient-to-r from-[#1a120c] via-[#2b1d13] to-[#3b271a] border-r-2 border-[#d4a043]/60 animate-door-left shadow-2xl pointer-events-none"
      >
        <div className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-16 rounded-full border-2 border-[#d4a043]/70 bg-[#1c130d]" />
      </div>

      {/* Right swinging wooden/brass door leaf */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 right-0 w-1/2 bg-gradient-to-l from-[#1a120c] via-[#2b1d13] to-[#3b271a] border-l-2 border-[#d4a043]/60 animate-door-right shadow-2xl pointer-events-none"
      >
        <div className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-16 rounded-full border-2 border-[#d4a043]/70 bg-[#1c130d]" />
      </div>

      {/* Reveal Card */}
      <div className="relative z-10 max-w-md mx-4 p-7 sm:p-8 rounded-2xl bg-[#130e0a]/90 border border-[#f0c674]/50 text-center shadow-2xl animate-puzzle-pop">
        <p className="text-xs tracking-widest text-[#f0c674] mb-2">{room.chapterLabel}</p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f5efe6] mb-3">
          {room.clearTitle}
        </h2>
        <p className="text-sm sm:text-base text-[#e2d8c9] leading-relaxed mb-7">
          {room.clearStory}
        </p>
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm sm:text-base font-semibold text-[#16100a] bg-[#d4a043] hover:bg-[#e5b659] active:scale-[0.98] transition-all rounded-lg cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>{isFinalRoom ? 'ดูสรุปผลการผจญภัย' : 'ก้าวสู่ด่านถัดไป'}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
