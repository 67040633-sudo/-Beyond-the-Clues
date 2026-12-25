import { ArrowRight } from 'lucide-react';
import { COVER_IMAGE } from '../data/rooms';

interface StoryIntroScreenProps {
  onEnterFirstRoom: () => void;
  onBackTitle: () => void;
}

export function StoryIntroScreen({ onEnterFirstRoom, onBackTitle }: StoryIntroScreenProps) {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-[#0b1120] p-4 sm:p-6">
      <img
        src={COVER_IMAGE}
        alt="บรรยากาศภายในหอดูดาว"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#070b14]/85 via-[#0b1120]/80 to-[#070b14]/95"
      />

      <main className="relative z-10 w-full max-w-2xl bg-[#16110d]/92 border border-[#d4a043]/35 rounded-2xl p-6 sm:p-10 shadow-2xl animate-mystery-in">
        <p className="text-xs tracking-widest text-[#e5be6b] mb-2">บทนำ · คืนก่อนรุ่งสาง</p>
        <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#f5efe6] leading-snug mb-6">
          จดหมายปริศนาของศาสตราจารย์
        </h1>

        <div className="space-y-4 text-sm sm:text-base text-[#e3d9c9] leading-relaxed">
          <p>
            คืนหนึ่งคุณได้รับจดหมายเชิญให้มายังหอดูดาวเก่าบนเนินเขา แต่ทันทีที่ก้าวผ่านประตูไม้เข้ามา
            กลอนประตูก็ปิดลงเองโดยไร้เสียงคนเดิน
          </p>
          <p>
            บนพื้นเหลือเพียงบันทึกของนักดาราศาสตร์ผู้หายสาบสูญ พร้อมข้อความสุดท้ายว่า:
            <em className="text-[#f0c674] not-italic font-medium">
              {' '}
              “ผู้ที่เข้าใจดวงดาว เวลา และธาตุทั้งสี่ จะเปิดประตูสู่แสงแรกของวันใหม่ได้”
            </em>
          </p>
          <p className="text-[#cbb893]">
            เบื้องหน้าคุณคือห้องทั้งหมด 3 ด่าน สำรวจทุกซอกทุกมุม เก็บสิ่งของสำคัญ
            และใช้เหตุผลเพื่อหาทางออกไปให้ได้
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-[#d4a043]/20 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackTitle}
            className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#d6cfc4] hover:text-white transition-colors cursor-pointer"
          >
            กลับหน้าแรก
          </button>
          <button
            type="button"
            onClick={onEnterFirstRoom}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm sm:text-base font-semibold text-[#16100a] bg-[#d4a043] hover:bg-[#e5b659] active:scale-[0.98] transition-all rounded-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>เข้าสู่ด่านที่ 1</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </main>
    </div>
  );
}
