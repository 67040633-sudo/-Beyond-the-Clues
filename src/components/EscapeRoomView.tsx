import { useState } from 'react';
import {
  BookText,
  Clock,
  Eye,
  EyeOff,
  Home,
  Lightbulb,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ITEMS } from '../data/rooms';
import { formatTime } from '../game/save';
import type {
  ClueNote,
  GameProgress,
  Hotspot,
  ItemId,
  RoomDefinition,
} from '../types/escape';
import { ItemIcon } from './ItemIcon';

interface EscapeRoomViewProps {
  room: RoomDefinition;
  progress: GameProgress;
  feedbackText: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBackTitle: () => void;
  onHotspotClick: (hotspot: Hotspot) => void;
  onSelectItem: (itemId: ItemId) => void;
  onRequestHint: () => void;
}

export function EscapeRoomView({
  room,
  progress,
  feedbackText,
  soundEnabled,
  onToggleSound,
  onBackTitle,
  onHotspotClick,
  onSelectItem,
  onRequestHint,
}: EscapeRoomViewProps) {
  const [highlightMode, setHighlightMode] = useState(true);
  const [showJournal, setShowJournal] = useState(false);

  const roomClues: ClueNote[] = progress.clues.filter((c) => c.roomId === room.id);

  return (
    <div className="min-h-screen flex flex-col bg-[#0b1120] text-[#f5efe6]">
      {/* Compact Top HUD */}
      <header className="sticky top-0 z-30 bg-[#0b1120]/95 backdrop-blur-sm border-b border-[#d4a043]/20">
        <div className="mx-auto max-w-6xl px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBackTitle}
              className="p-2 text-[#cbb893] hover:text-[#f0c674] hover:bg-white/5 rounded-lg transition-colors cursor-pointer shrink-0"
              aria-label="กลับหน้าแรก"
            >
              <Home className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-semibold text-[#f5efe6] truncate">
                {room.chapterLabel} · {room.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm tabular-nums text-[#e5be6b]">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {formatTime(progress.elapsedSeconds)}
            </span>

            <button
              type="button"
              onClick={() => setHighlightMode((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                highlightMode
                  ? 'bg-[#2a1f12] border-[#d4a043]/55 text-[#f0c674]'
                  : 'bg-transparent border-[#d4a043]/20 text-[#cbb893] hover:text-white'
              }`}
              aria-pressed={highlightMode}
              title="เปิด/ปิดจุดสำรวจ"
            >
              {highlightMode ? (
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">จุดสำรวจ</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              className="p-2 text-[#cbb893] hover:text-[#f0c674] hover:bg-white/5 rounded-lg transition-colors cursor-pointer shrink-0"
              aria-label={soundEnabled ? 'ปิดเสียง' : 'เปิดเสียง'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Play Workspace */}
      <main className="flex-1 mx-auto w-full max-w-6xl px-3 sm:px-6 py-4 sm:py-6 flex flex-col gap-4">
        {/* Interactive 2D Illustrated Room Scene */}
        <section
          aria-label={`ฉากสำรวจ${room.title}`}
          className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#d4a043]/35 bg-[#120d0a] shadow-2xl select-none"
        >
          <img
            src={room.imageSrc}
            alt={room.imageAlt}
            referrerPolicy="no-referrer"
            draggable={false}
            className="w-full h-full object-cover object-center"
          />

          {/* Subtle ambient vignette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none shadow-[inset_0_0_60px_rgba(7,11,20,0.55)]"
          />

          {/* Interactive Clickable Hotspots */}
          {room.hotspots.map((spot) => {
            const isSolvedDoor = spot.isDoor && spot.puzzleId && progress.solvedPuzzles.includes(spot.puzzleId);
            const isDone =
              (spot.puzzleId && progress.solvedPuzzles.includes(spot.puzzleId)) ||
              (!spot.puzzleId && progress.inspectedHotspots.includes(spot.id));

            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => onHotspotClick(spot)}
                style={{
                  left: `${spot.rect.left}%`,
                  top: `${spot.rect.top}%`,
                  width: `${spot.rect.width}%`,
                  height: `${spot.rect.height}%`,
                }}
                aria-label={`สำรวจ ${spot.label}`}
                className={`group absolute rounded-xl transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0c674] ${
                  highlightMode
                    ? isSolvedDoor
                      ? 'border border-[#f0c674]/70 bg-[#f0c674]/10'
                      : isDone
                        ? 'border border-[#d4a043]/25 hover:border-[#d4a043]/60 hover:bg-[#d4a043]/10'
                        : 'border border-dashed border-[#f0c674]/55 hover:border-[#f0c674] hover:bg-[#d4a043]/15'
                    : 'hover:bg-[#d4a043]/10 hover:border hover:border-[#f0c674]/40'
                }`}
              >
                {/* Clean accessible hover label */}
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity absolute bottom-1.5 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#0b1120]/90 border border-[#d4a043]/40 text-[11px] font-medium text-[#f5efe6] whitespace-nowrap shadow-lg">
                  {spot.label}
                </span>

                {/* Subtle glowing brass dot when Highlight Mode is active */}
                {highlightMode && !isDone && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-[#f0c674] bg-[#d4a043]/30 animate-hotspot-glow shadow-[0_0_12px_rgba(240,198,116,0.7)]"
                  />
                )}
              </button>
            );
          })}
        </section>

        {/* Story & Feedback Bar */}
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl bg-[#16110d] border border-[#d4a043]/25 px-4 sm:px-5 py-3.5 text-sm sm:text-[15px] leading-relaxed text-[#f0e8dc]"
        >
          {feedbackText}
        </div>

        {/* Bottom Dock: Inventory Strip + Hint + Clue Journal */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
          {/* Inventory Strip */}
          <div className="md:col-span-8 rounded-xl bg-[#130f0c] border border-[#d4a043]/25 p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-xs font-medium text-[#cbb893]">
                กระเป๋าไอเทม ({progress.inventory.length})
              </p>
              {progress.selectedItem && (
                <p className="text-xs text-[#f0c674] truncate ml-2">
                  กำลังถือ: {ITEMS[progress.selectedItem].name}
                </p>
              )}
            </div>

            {progress.inventory.length === 0 ? (
              <p className="text-xs text-[#7c705f] py-2">
                ยังไม่มีไอเทม ลองแตะสิ่งของในห้องเพื่อค้นหา
              </p>
            ) : (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {progress.inventory.map((itemId) => {
                  const item = ITEMS[itemId];
                  const isSelected = progress.selectedItem === itemId;
                  const isUsed = progress.usedItems.includes(itemId);
                  return (
                    <button
                      key={itemId}
                      type="button"
                      onClick={() => onSelectItem(itemId)}
                      title={item.description}
                      className={`flex items-center gap-2 min-h-[44px] px-3 py-2 rounded-lg border text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#2e2112] border-[#f0c674] text-[#f0c674] shadow-md'
                          : isUsed
                            ? 'bg-[#171310] border-[#d4a043]/15 text-[#9a8c76]'
                            : 'bg-[#0e1526] border-[#d4a043]/30 text-[#f5efe6] hover:border-[#d4a043]/70'
                      }`}
                    >
                      <ItemIcon icon={item.icon} className="w-4 h-4 shrink-0" />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Utility Buttons: Hint & Journal */}
          <div className="md:col-span-4 flex items-stretch gap-2.5">
            <button
              type="button"
              onClick={onRequestHint}
              className="flex-1 flex flex-col items-center justify-center gap-1 min-h-[60px] px-3 py-2.5 rounded-xl bg-[#261c10] hover:bg-[#332514] border border-[#d4a043]/40 text-[#f0c674] transition-colors cursor-pointer"
            >
              <Lightbulb className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs font-semibold">คำใบ้</span>
            </button>

            <button
              type="button"
              onClick={() => setShowJournal(true)}
              className="flex-1 flex flex-col items-center justify-center gap-1 min-h-[60px] px-3 py-2.5 rounded-xl bg-[#0e1526] hover:bg-[#16213a] border border-[#d4a043]/30 text-[#e8dfcf] transition-colors cursor-pointer"
            >
              <BookText className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs font-semibold">
                เบาะแส ({roomClues.length})
              </span>
            </button>
          </div>
        </div>
      </main>

      {/* Clues Journal Drawer / Modal */}
      {showJournal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-title"
        >
          <div className="w-full max-w-lg max-h-[82vh] flex flex-col bg-[#16110d] border border-[#d4a043]/40 rounded-2xl p-6 shadow-2xl animate-mystery-in">
            <div className="flex items-center justify-between pb-4 border-b border-[#d4a043]/20">
              <div>
                <p className="text-xs text-[#e5be6b]">บันทึกนักสืบ</p>
                <h2 id="journal-title" className="font-display text-xl font-bold text-[#f5efe6]">
                  เบาะแสใน{room.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowJournal(false)}
                className="p-1.5 text-[#cbb893] hover:text-white rounded-lg cursor-pointer"
                aria-label="ปิดสมุดเบาะแส"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {roomClues.length === 0 ? (
                <p className="text-sm text-[#a69882] text-center py-8">
                  ยังไม่มีเบาะแสในห้องนี้ ลองแตะสิ่งของภายในฉากเพื่อค้นหา
                </p>
              ) : (
                roomClues.map((clue) => (
                  <article
                    key={clue.id}
                    className="p-4 rounded-xl bg-[#0e1526] border border-[#d4a043]/25 space-y-1.5"
                  >
                    <h3 className="text-sm font-semibold text-[#f0c674]">{clue.title}</h3>
                    <p className="text-sm text-[#e2d8c9] leading-relaxed">{clue.text}</p>
                    {clue.highlight && (
                      <p className="text-xs font-mono text-[#e5be6b] pt-1">
                        • {clue.highlight}
                      </p>
                    )}
                  </article>
                ))
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowJournal(false)}
              className="mt-2 w-full min-h-[44px] py-2.5 text-sm font-semibold text-[#16100a] bg-[#d4a043] hover:bg-[#e5b659] rounded-lg transition-colors cursor-pointer"
            >
              กลับไปสำรวจต่อ
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
