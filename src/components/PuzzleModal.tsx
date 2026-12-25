import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Delete, Lightbulb, Lock, RotateCcw, X } from 'lucide-react';
import { ITEMS } from '../data/rooms';
import { playLockedSound, playTapSound } from '../game/sound';
import type { ItemId, PuzzleDefinition } from '../types/escape';
import { ItemIcon } from './ItemIcon';

interface PuzzleModalProps {
  puzzle: PuzzleDefinition;
  inventory: ItemId[];
  selectedItem: ItemId | null;
  soundEnabled: boolean;
  onClose: () => void;
  onSolved: (puzzle: PuzzleDefinition) => void;
  onUseHint: () => void;
}

export function PuzzleModal({
  puzzle,
  inventory,
  selectedItem,
  soundEnabled,
  onClose,
  onSolved,
  onUseHint,
}: PuzzleModalProps) {
  const [inputVal, setInputVal] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [showHint, setShowHint] = useState(false);

  // Sequence state
  const [selectedOrder, setSelectedOrder] = useState<string[]>([]);

  // Symbol Match state
  const [deck, setDeck] = useState<Array<{ uid: string; pairId: string; symbol: string; label: string }>>([]);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [lockBoard, setLockBoard] = useState(false);

  // Dual lock door slots state
  const [insertedSlots, setInsertedSlots] = useState<ItemId[]>([]);

  // Final door crystal inserted check
  const [crystalInserted, setCrystalInserted] = useState(false);

  useEffect(() => {
    setInputVal('');
    setErrorMsg(null);
    setShowHint(false);
    setSelectedOrder([]);
    setInsertedSlots([]);
    setCrystalInserted(false);

    if (puzzle.kind === 'symbol_match' && puzzle.pairs) {
      const doubled = puzzle.pairs.flatMap((pair) => [
        { uid: `${pair.id}_a`, pairId: pair.id, symbol: pair.symbol, label: pair.label },
        { uid: `${pair.id}_b`, pairId: pair.id, symbol: pair.symbol, label: pair.label },
      ]);
      // Fisher-Yates shuffle
      for (let i = doubled.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
      }
      setDeck(doubled);
      setFlipped([]);
      setMatched([]);
      setLockBoard(false);
    }
  }, [puzzle]);

  const triggerError = (message: string) => {
    setErrorMsg(message);
    setShakeKey((k) => k + 1);
    if (soundEnabled) playLockedSound();
  };

  const handleRequestHint = () => {
    if (!showHint) {
      setShowHint(true);
      onUseHint();
    }
  };

  // Keypad & Word submit
  const handleCodeSubmit = (e?: FormEvent) => {
    e?.preventDefault();
    if (puzzle.requiredItemForDoor && !crystalInserted) {
      const itemName = ITEMS[puzzle.requiredItemForDoor].name;
      triggerError(`กรุณาใส่ "${itemName}" ลงในช่องกลางประตูก่อนกรอกรหัส`);
      return;
    }

    const cleanInput = inputVal.trim().toUpperCase();
    const expected = (puzzle.answer || '').toUpperCase();
    if (cleanInput === expected) {
      onSolved(puzzle);
    } else {
      triggerError('รหัสยังไม่ถูกต้อง ลองตรวจสอบเบาะแสในห้องอีกครั้ง');
    }
  };

  const handleDigitTap = (digit: string) => {
    if (soundEnabled) playTapSound();
    setErrorMsg(null);
    const maxLen = puzzle.answer?.length || 4;
    if (inputVal.length < maxLen) {
      setInputVal((prev) => prev + digit);
    }
  };

  const handleSequenceTap = (id: string) => {
    if (soundEnabled) playTapSound();
    setErrorMsg(null);
    if (selectedOrder.includes(id)) {
      setSelectedOrder((prev) => prev.filter((item) => item !== id));
      return;
    }
    const next = [...selectedOrder, id];
    setSelectedOrder(next);

    if (puzzle.correctOrder && next.length === puzzle.correctOrder.length) {
      const isRight = next.every((val, idx) => val === puzzle.correctOrder![idx]);
      if (isRight) {
        setTimeout(() => onSolved(puzzle), 260);
      } else {
        setTimeout(() => {
          setSelectedOrder([]);
          triggerError('ลำดับยังไม่ถูกต้อง ลองเรียงใหม่อีกครั้งตามเบาะแส');
        }, 320);
      }
    }
  };

  const handleCardFlip = (uid: string, pairId: string) => {
    if (lockBoard || flipped.includes(uid) || matched.includes(pairId)) return;
    if (soundEnabled) playTapSound();
    setErrorMsg(null);

    const nextFlipped = [...flipped, uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      const firstCard = deck.find((c) => c.uid === nextFlipped[0]);
      if (firstCard && firstCard.pairId === pairId) {
        const nextMatched = [...matched, pairId];
        setMatched(nextMatched);
        setFlipped([]);
        if (puzzle.pairs && nextMatched.length === puzzle.pairs.length) {
          setTimeout(() => onSolved(puzzle), 380);
        }
      } else {
        setLockBoard(true);
        setTimeout(() => {
          setFlipped([]);
          setLockBoard(false);
        }, 700);
      }
    }
  };

  const handleInsertSlotItem = (slotItem: ItemId) => {
    if (!inventory.includes(slotItem)) {
      triggerError(`ยังไม่มี "${ITEMS[slotItem].name}" ลองค้นหาในห้องนี้ก่อน`);
      return;
    }
    if (insertedSlots.includes(slotItem)) return;
    if (soundEnabled) playTapSound();
    setErrorMsg(null);
    const next = [...insertedSlots, slotItem];
    setInsertedSlots(next);

    if (puzzle.requiredSlots && next.length === puzzle.requiredSlots.length) {
      setTimeout(() => onSolved(puzzle), 320);
    }
  };

  const handleInsertCrystal = () => {
    if (!puzzle.requiredItemForDoor) return;
    const req = puzzle.requiredItemForDoor;
    if (!inventory.includes(req)) {
      triggerError(`คุณยังไม่มี "${ITEMS[req].name}" ลองเปิดหีบนาฬิกาก่อน`);
      return;
    }
    if (soundEnabled) playTapSound();
    setErrorMsg(null);
    setCrystalInserted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="puzzle-modal-title"
    >
      <div
        key={shakeKey}
        className={`w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#17110d] border border-[#d4a043]/45 rounded-2xl p-5 sm:p-7 text-[#f5efe6] shadow-2xl ${
          shakeKey > 0 ? 'animate-mystery-shake' : 'animate-mystery-in'
        }`}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#d4a043]/20">
          <div>
            <p className="text-xs tracking-wider text-[#e5be6b] mb-1">กลไกปริศนา</p>
            <h2 id="puzzle-modal-title" className="font-display text-xl sm:text-2xl font-bold text-[#f5efe6]">
              {puzzle.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#cbb893] hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer shrink-0"
            aria-label="ปิดหน้าต่างปริศนา"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-[#e2d8c9] leading-relaxed mt-4 mb-5">{puzzle.prompt}</p>

        {/* Optional crystal socket for Final Door */}
        {puzzle.requiredItemForDoor && (
          <div className="mb-5 p-3.5 rounded-xl bg-[#0e1526] border border-[#d4a043]/30 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center border ${
                  crystalInserted
                    ? 'bg-[#d4a043]/25 border-[#f0c674] text-[#f0c674]'
                    : 'bg-[#1a2236] border-[#d4a043]/30 text-[#9c8c72]'
                }`}
              >
                <ItemIcon icon={ITEMS[puzzle.requiredItemForDoor].icon} />
              </div>
              <div>
                <p className="text-sm font-medium text-[#f5efe6]">
                  {ITEMS[puzzle.requiredItemForDoor].name}
                </p>
                <p className="text-xs text-[#b8a991]">
                  {crystalInserted
                    ? 'ติดตั้งเรียบร้อยแล้ว'
                    : inventory.includes(puzzle.requiredItemForDoor)
                      ? selectedItem === puzzle.requiredItemForDoor
                        ? 'พร้อมติดตั้ง กดปุ่มด้านขวา'
                        : 'พบในกระเป๋าแล้ว กดเพื่อติดตั้ง'
                      : 'ยังหาไม่พบในห้องนี้'}
                </p>
              </div>
            </div>
            {crystalInserted ? (
              <CheckCircle2 className="w-5 h-5 text-[#e5b659] shrink-0" />
            ) : (
              <button
                type="button"
                onClick={handleInsertCrystal}
                className="px-3.5 py-2 text-xs font-semibold text-[#16100a] bg-[#d4a043] hover:bg-[#e5b659] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                ใส่คริสตัล
              </button>
            )}
          </div>
        )}

        {/* Puzzle Type 1: 4-Digit Keypad */}
        {puzzle.kind === 'keypad' && (
          <form onSubmit={handleCodeSubmit} className="space-y-4">
            <div className="flex items-center justify-center gap-3 py-3">
              {Array.from({ length: puzzle.answer?.length || 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-12 h-14 sm:w-14 sm:h-16 rounded-xl bg-[#0d1322] border border-[#d4a043]/40 flex items-center justify-center font-mono text-2xl sm:text-3xl font-semibold text-[#f0c674] tabular-nums"
                >
                  {inputVal[idx] ?? '•'}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2.5 max-w-[260px] mx-auto">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleDigitTap(digit)}
                  className="min-h-[48px] rounded-lg bg-[#241b15] hover:bg-[#33261d] border border-[#d4a043]/25 font-mono text-lg font-semibold text-[#f5efe6] active:scale-[0.96] transition-all cursor-pointer"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setInputVal('')}
                className="min-h-[48px] rounded-lg bg-[#1d1611] hover:bg-[#2a2019] border border-[#d4a043]/20 text-xs font-medium text-[#cbb893] cursor-pointer"
              >
                ล้าง
              </button>
              <button
                type="button"
                onClick={() => handleDigitTap('0')}
                className="min-h-[48px] rounded-lg bg-[#241b15] hover:bg-[#33261d] border border-[#d4a043]/25 font-mono text-lg font-semibold text-[#f5efe6] active:scale-[0.96] transition-all cursor-pointer"
              >
                0
              </button>
              <button
                type="button"
                onClick={() => setInputVal((prev) => prev.slice(0, -1))}
                className="min-h-[48px] rounded-lg bg-[#1d1611] hover:bg-[#2a2019] border border-[#d4a043]/20 flex items-center justify-center text-[#cbb893] cursor-pointer"
                aria-label="ลบตัวเลขล่าสุด"
              >
                <Delete className="w-5 h-5" />
              </button>
            </div>

            <button
              type="submit"
              disabled={inputVal.length === 0}
              className="w-full min-h-[46px] mt-2 py-2.5 text-sm font-semibold text-[#16100a] bg-[#d4a043] hover:bg-[#e5b659] disabled:opacity-45 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer"
            >
              ปลดล็อกประตู
            </button>
          </form>
        )}

        {/* Puzzle Type 2: Word Code */}
        {puzzle.kind === 'word' && (
          <form onSubmit={handleCodeSubmit} className="space-y-4">
            <input
              type="text"
              autoFocus
              autoComplete="off"
              autoCapitalize="characters"
              maxLength={8}
              value={inputVal}
              onChange={(e) => {
                setInputVal(e.target.value.toUpperCase());
                setErrorMsg(null);
              }}
              placeholder={puzzle.placeholder}
              className="w-full min-h-[52px] px-4 text-center font-mono text-2xl tracking-[0.28em] uppercase bg-[#0d1322] border border-[#d4a043]/45 rounded-xl text-[#f0c674] placeholder:text-[#6f6452] placeholder:text-sm placeholder:tracking-normal focus:outline-none focus:border-[#f0c674] focus:ring-2 focus:ring-[#d4a043]/20"
            />
            <button
              type="submit"
              disabled={!inputVal.trim()}
              className="w-full min-h-[46px] py-2.5 text-sm font-semibold text-[#16100a] bg-[#d4a043] hover:bg-[#e5b659] disabled:opacity-45 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer"
            >
              ยืนยันรหัสคำ
            </button>
          </form>
        )}

        {/* Puzzle Type 3: Sequence Order */}
        {puzzle.kind === 'sequence' && puzzle.sequenceOptions && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {puzzle.sequenceOptions.map((opt) => {
                const orderIdx = selectedOrder.indexOf(opt.id);
                const isSelected = orderIdx !== -1;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSequenceTap(opt.id)}
                    className={`relative min-h-[84px] p-3.5 rounded-xl border text-left transition-all cursor-pointer active:scale-[0.98] ${
                      isSelected
                        ? 'bg-[#2a1f12] border-[#f0c674] text-[#f5efe6]'
                        : 'bg-[#0e1526] border-[#d4a043]/25 hover:border-[#d4a043]/60 text-[#e2d8c9]'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#d4a043] text-[#16100a] font-mono text-xs font-bold flex items-center justify-center">
                        {orderIdx + 1}
                      </span>
                    )}
                    <span className="text-xl text-[#f0c674] block leading-none mb-2">
                      {opt.symbol}
                    </span>
                    <span className="block font-semibold text-sm">{opt.label}</span>
                    <span className="block text-xs text-[#b8a991] mt-0.5">{opt.sublabel}</span>
                  </button>
                );
              })}
            </div>

            {selectedOrder.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedOrder([])}
                className="inline-flex items-center gap-1.5 text-xs text-[#cbb893] hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                ล้างลำดับที่เลือก
              </button>
            )}
          </div>
        )}

        {/* Puzzle Type 4: Symbol Matching Memory Pairs */}
        {puzzle.kind === 'symbol_match' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-[#cbb893]">
              <span>จับคู่แล้ว {matched.length} / {puzzle.pairs?.length || 4} คู่</span>
              <span className="font-mono">แตะเพื่อพลิกแผ่นศิลา</span>
            </div>
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
              {deck.map((card) => {
                const isOpen = flipped.includes(card.uid) || matched.includes(card.pairId);
                const isDone = matched.includes(card.pairId);
                return (
                  <button
                    key={card.uid}
                    type="button"
                    onClick={() => handleCardFlip(card.uid, card.pairId)}
                    className={`aspect-square rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer active:scale-[0.96] ${
                      isDone
                        ? 'bg-[#2a2112] border-[#f0c674] text-[#f0c674]'
                        : isOpen
                          ? 'bg-[#101a30] border-[#d4a043] text-[#f5efe6] animate-puzzle-pop'
                          : 'bg-[#241b15] border-[#d4a043]/25 hover:border-[#d4a043]/60 text-[#8a7759]'
                    }`}
                    aria-label={isOpen ? card.label : 'แผ่นศิลาที่คว่ำอยู่'}
                  >
                    {isOpen ? (
                      <>
                        <span className="text-2xl sm:text-3xl leading-none">{card.symbol}</span>
                        <span className="text-[10px] mt-1 text-[#d6c7ac]">{card.label}</span>
                      </>
                    ) : (
                      <span className="text-lg">❖</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Puzzle Type 5: Dual Lock Door (Room 2) */}
        {puzzle.kind === 'dual_lock_door' && puzzle.requiredSlots && (
          <div className="space-y-3">
            {puzzle.requiredSlots.map((slotItem) => {
              const item = ITEMS[slotItem];
              const isOwned = inventory.includes(slotItem);
              const isInserted = insertedSlots.includes(slotItem);
              return (
                <div
                  key={slotItem}
                  className={`p-4 rounded-xl border flex items-center justify-between gap-3 ${
                    isInserted
                      ? 'bg-[#242010] border-[#f0c674]'
                      : 'bg-[#0e1526] border-[#d4a043]/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-lg flex items-center justify-center border ${
                        isInserted
                          ? 'bg-[#d4a043]/25 border-[#f0c674] text-[#f0c674]'
                          : 'bg-[#1a2236] border-[#d4a043]/25 text-[#b8a991]'
                      }`}
                    >
                      <ItemIcon icon={item.icon} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#f5efe6]">{item.name}</p>
                      <p className="text-xs text-[#b8a991]">
                        {isInserted
                          ? 'ติดตั้งลงช่องสลักเรียบร้อย'
                          : isOwned
                            ? 'พบในกระเป๋าแล้ว กดเพื่อติดตั้ง'
                            : 'ยังไม่พบไอเทมนี้ในห้อง'}
                      </p>
                    </div>
                  </div>
                  {isInserted ? (
                    <CheckCircle2 className="w-5 h-5 text-[#f0c674] shrink-0" />
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleInsertSlotItem(slotItem)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                        isOwned
                          ? 'text-[#16100a] bg-[#d4a043] hover:bg-[#e5b659]'
                          : 'text-[#cbb893] bg-[#241b15] border border-[#d4a043]/25'
                      }`}
                    >
                      {isOwned ? 'ติดตั้ง' : <Lock className="w-3.5 h-3.5" />}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Error feedback */}
        {errorMsg && (
          <p role="alert" className="mt-4 text-sm text-[#fca5a5] text-center">
            {errorMsg}
          </p>
        )}

        {/* Puzzle hint box */}
        <div className="mt-6 pt-4 border-t border-[#d4a043]/20 flex flex-col gap-2">
          {showHint ? (
            <div className="p-3 rounded-lg bg-[#241c10] border border-[#d4a043]/35 text-xs text-[#f0d8a8] leading-relaxed">
              <strong className="text-[#f0c674]">คำใบ้:</strong> {puzzle.puzzleHint}
            </div>
          ) : (
            <button
              type="button"
              onClick={handleRequestHint}
              className="self-start inline-flex items-center gap-1.5 text-xs font-medium text-[#e5be6b] hover:text-[#f0c674] cursor-pointer"
            >
              <Lightbulb className="w-4 h-4" aria-hidden="true" />
              ขอดูคำใบ้สำหรับปริศนานี้
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
