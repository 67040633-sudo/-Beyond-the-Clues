import type {
  ClueNote,
  GameProgress,
  InventoryItem,
  ItemId,
  PuzzleDefinition,
  RoomDefinition,
} from '../types/escape';

export const COVER_IMAGE = '/src/assets/images/escape_cover_observatory_1798196301549.jpg';

export const ITEMS: Record<ItemId, InventoryItem> = {
  brass_key: {
    id: 'brass_key',
    name: 'กุญแจทองเหลืองเล็ก',
    description: 'กุญแจเก่าแก่ที่ซ่อนอยู่ในลิ้นชักลับของโต๊ะทำงาน ใช้ไขหีบไม้ได้',
    icon: 'key',
  },
  magnifying_glass: {
    id: 'magnifying_glass',
    name: 'แว่นขยายดาราศาสตร์',
    description: 'เลนส์ขยายกำลังสูง ใช้ส่องดูรายละเอียดที่ซ่อนอยู่บนภาพวาดดวงดาว',
    icon: 'search',
  },
  crystal_lens: {
    id: 'crystal_lens',
    name: 'เลนส์คริสตัลใส',
    description: 'เลนส์สำรองสำหรับกล้องโทรทรรศน์ทองเหลืองริมหน้าต่าง',
    icon: 'gem',
  },
  star_emblem: {
    id: 'star_emblem',
    name: 'ตราดวงดาว',
    description: 'ตราโลหะศักดิ์สิทธิ์จากแท่นศิลา ใช้ใส่ช่องสลักบนประตูดารา',
    icon: 'star',
  },
  golden_gear: {
    id: 'golden_gear',
    name: 'ฟันเฟืองทองคำ',
    description: 'ฟันเฟืองเที่ยงตรงจากกล่องนิรภัยเหล็ก ใช้ขับเคลื่อนกลไกประตู',
    icon: 'cog',
  },
  brass_crank: {
    id: 'brass_crank',
    name: 'ก้านหมุนทองเหลือง',
    description: 'ด้ามหมุนกลไกสำหรับแบบจำลองระบบสุริยะกลางหอดูดาว',
    icon: 'wrench',
  },
  ancient_compass: {
    id: 'ancient_compass',
    name: 'เข็มทิศโบราณ',
    description: 'เข็มทิศทองเหลืองที่มีสลักรูปดาว ใช้ปลดล็อกหีบนาฬิกา',
    icon: 'compass',
  },
  dawn_crystal: {
    id: 'dawn_crystal',
    name: 'คริสตัลแห่งรุ่งอรุณ',
    description: 'กุญแจพลังงานชิ้นสุดท้ายที่เปิดประตูสู่แสงแรกของวันใหม่',
    icon: 'sparkles',
  },
};

export const CLUE_DATABASE: Record<string, ClueNote> = {
  // Room 1
  r1_bookshelf: {
    id: 'r1_bookshelf',
    roomId: 1,
    title: 'บันทึกจากชั้นหนังสือโบราณ',
    text: 'ศาสตราจารย์เขียนเตือนไว้ว่า: "จงจัดเรียงดาวเคราะห์จากใกล้ดวงอาทิตย์ที่สุดไปไกลที่สุด แล้วลิ้นชักลับบนโต๊ะจะเปิดออก"',
    highlight: 'ลำดับ: พุธ → ศุกร์ → โลก → อังคาร',
  },
  r1_desk_done: {
    id: 'r1_desk_done',
    roomId: 1,
    title: 'กระดาษโน้ตในลิ้นชัก',
    text: 'พบ "กุญแจทองเหลืองเล็ก" พร้อมข้อความว่า: "กุญแจนี้เปิดหีบไม้ข้างโต๊ะได้ · รหัสหลักที่ 2 อยู่ที่นาฬิกา"',
    highlight: 'ใช้กุญแจทองเหลืองกับหีบไม้',
  },
  r1_clock: {
    id: 'r1_clock',
    roomId: 1,
    title: 'เข็มนาฬิกาที่หยุดเดิน',
    text: 'นาฬิกาลูกตุ้มหยุดนิ่งอย่างจงใจ และมีรอยขีดใต้ตัวเลขชั่วโมง',
    highlight: 'รหัสหลักที่ 2 = 3',
  },
  r1_chest_done: {
    id: 'r1_chest_done',
    roomId: 1,
    title: 'เศษกระดาษในหีบไม้',
    text: 'พบ "แว่นขยายดาราศาสตร์" และคำใบ้เรียงรหัสประตู 4 หลัก: "ภาพวาด(1) → นาฬิกา(2) → ภาพวาด(3) → เชิงเทียน(4)"',
    highlight: 'ใช้แว่นขยายส่องภาพวาดดวงดาว',
  },
  r1_painting: {
    id: 'r1_painting',
    roomId: 1,
    title: 'รหัสที่ซ่อนในภาพวาดดวงดาว',
    text: 'เมื่อส่องผ่านแว่นขยาย เห็นตัวเลขเรืองแสงจาง ๆ มุมซ้ายและขวาของกลุ่มดาว',
    highlight: 'หลักที่ 1 = 7 · หลักที่ 3 = 9',
  },
  r1_candelabra: {
    id: 'r1_candelabra',
    roomId: 1,
    title: 'รอยสลักใต้เชิงเทียน',
    text: 'เมื่อขูดคราบน้ำตาเทียนออก พบตัวเลขเล็ก ๆ สลักอยู่ตรงฐานทองเหลือง',
    highlight: 'รหัสหลักที่ 4 = 2',
  },

  // Room 2
  r2_cabinet: {
    id: 'r2_cabinet',
    roomId: 2,
    title: 'บันทึกหลังขวดยา',
    text: 'พบ "เลนส์คริสตัลใส" ซ่อนอยู่ด้านหลังขวดแก้วสีอำพัน ลองนำไปใส่กล้องโทรทรรศน์ริมหน้าต่าง',
    highlight: 'ใช้เลนส์คริสตัลกับกล้องโทรทรรศน์',
  },
  r2_scroll: {
    id: 'r2_scroll',
    roomId: 2,
    title: 'แผนที่ดวงดาวโบราณ',
    text: 'บนแผนที่แสดงสัญลักษณ์ทั้ง 4 คู่ที่ต้องจับคู่บนแท่นศิลา: ดวงอาทิตย์ · ดวงจันทร์ · ดาวหาง · วงแหวนดาว',
    highlight: 'แตะแท่นบูชาศิลาเพื่อเริ่มจับคู่',
  },
  r2_altar_done: {
    id: 'r2_altar_done',
    roomId: 2,
    title: 'ตราดวงดาวจากแท่นศิลา',
    text: 'กลไกศิลาคลายออก มอบ "ตราดวงดาว" ให้กับคุณ ยังขาด "ฟันเฟืองทองคำ" อีกชิ้นเพื่อเปิดประตูดารา',
    highlight: 'ได้ไอเทม: ตราดวงดาว',
  },
  r2_telescope: {
    id: 'r2_telescope',
    roomId: 2,
    title: 'รหัสแสงจันทร์ผ่านเลนส์',
    text: 'เมื่อปรับโฟกัสเลนส์คริสตัลไปที่พระจันทร์เสี้ยว เห็นตัวอักษรสลักบนกระจกหน้าต่างฝั่งตรงข้ามอย่างชัดเจน',
    highlight: 'รหัสผ่านกล่องนิรภัย = LUNA',
  },
  r2_safe_done: {
    id: 'r2_safe_done',
    roomId: 2,
    title: 'ความลับในกล่องนิรภัย',
    text: 'พบ "ฟันเฟืองทองคำ" ครบทั้งสองชิ้นแล้ว นำไปใส่ในประตูกระจกทองเหลืองฝั่งขวาได้เลย!',
    highlight: 'ใช้ตราดวงดาว + ฟันเฟืองทองคำกับประตู',
  },

  // Room 3
  r3_plaque: {
    id: 'r3_plaque',
    roomId: 3,
    title: 'แผ่นจารึกแห่งธาตุและเวลา',
    text: 'จารึกกล่าวว่า: "เรียงพลังธาตุจากหนักสู่เบา: ดิน → น้ำ → ลม → ไฟ" และ "รหัส 3 ตัวแรกคือผลรวมเลขคี่ 3 ตัวแรก (1+3+5 = 9) ตามด้วยจำนวนเดือน (12)"',
    highlight: 'ลำดับธาตุ: ดิน → น้ำ → ลม → ไฟ · รหัส 3 ตัวแรก = 912',
  },
  r3_toolbox: {
    id: 'r3_toolbox',
    roomId: 3,
    title: 'เครื่องมือของช่างนาฬิกา',
    text: 'พบ "ก้านหมุนทองเหลือง" ซ่อนอยู่ใต้ผ้ากำมะหยี่ ลองนำไปติดตั้งบนแบบจำลองระบบสุริยะกลางห้อง',
    highlight: 'ใช้ก้านหมุนกับแบบจำลองระบบสุริยะ',
  },
  r3_pedestal_done: {
    id: 'r3_pedestal_done',
    roomId: 3,
    title: 'เข็มทิศจากแท่นธาตุทั้งสี่',
    text: 'แท่นหินหมุนเปิดออก มอบ "เข็มทิศโบราณ" ที่สลักไว้สำหรับไขหีบนาฬิกามุมขวาล่าง',
    highlight: 'ใช้เข็มทิศโบราณกับหีบนาฬิกา',
  },
  r3_orrery: {
    id: 'r3_orrery',
    roomId: 3,
    title: 'ตัวเลขสุดท้ายจากวงโคจร',
    text: 'เมื่อหมุนก้านทองเหลืองจนดาวเรียงตรงกัน เงาของดาวอาทิตย์ชี้ไปยังหลักสุดท้ายอย่างชัดเจน',
    highlight: 'รหัสหลักที่ 4 = 4 (รวมเป็น 9124)',
  },
  r3_chest: {
    id: 'r3_chest',
    roomId: 3,
    title: 'คริสตัลแห่งรุ่งอรุณ',
    text: 'พบ "คริสตัลแห่งรุ่งอรุณ" พร้อมคำอวยพรสุดท้าย: "นำคริสตัลและรหัส 9124 ไปเปิดประตูสู่โลกภายนอก"',
    highlight: 'เปิดประตูด้วยคริสตัล + รหัส 9124',
  },
};

export const PUZZLES: Record<string, PuzzleDefinition> = {
  r1_desk_sequence: {
    id: 'r1_desk_sequence',
    roomId: 1,
    kind: 'sequence',
    title: 'ลิ้นชักหนังสือดาวเคราะห์',
    prompt: 'แตะเรียงลำดับดาวเคราะห์จากใกล้ดวงอาทิตย์ที่สุดไปไกลที่สุดให้ถูกต้อง',
    sequenceOptions: [
      { id: 'mars', label: 'อังคาร', sublabel: 'ดาวสีแดง', symbol: '♂' },
      { id: 'venus', label: 'ศุกร์', sublabel: 'ดาวประกายพรึก', symbol: '♀' },
      { id: 'earth', label: 'โลก', sublabel: 'ดาวสีน้ำเงิน', symbol: '⊕' },
      { id: 'mercury', label: 'พุธ', sublabel: 'ใกล้ดวงอาทิตย์ที่สุด', symbol: '☿' },
    ],
    correctOrder: ['mercury', 'venus', 'earth', 'mars'],
    puzzleHint: 'ดูเบาะแสจากชั้นหนังสือโบราณ: พุธ → ศุกร์ → โลก → อังคาร',
    rewardItem: 'brass_key',
    rewardClue: CLUE_DATABASE.r1_desk_done,
    successMessage: 'ลิ้นชักลับเลื่อนเปิดออก! คุณได้รับ "กุญแจทองเหลืองเล็ก"',
  },
  r1_door_keypad: {
    id: 'r1_door_keypad',
    roomId: 1,
    kind: 'keypad',
    title: 'แม่กุญแจรหัส 4 หลัก',
    prompt: 'กรอกรหัสตัวเลข 4 หลักเพื่อปลดล็อกประตูห้องสมุดต้องห้าม',
    answer: '7392',
    placeholder: 'กรอกเลข 4 หลัก',
    puzzleHint: 'เรียงตัวเลขจาก: ภาพวาด(หลักที่ 1) · นาฬิกา(หลักที่ 2) · ภาพวาด(หลักที่ 3) · เชิงเทียน(หลักที่ 4) → 7392',
    successMessage: 'แกร๊ก! สลักทองเหลืองคลายออก ประตูห้องสมุดกำลังเปิด…',
  },
  r2_altar_match: {
    id: 'r2_altar_match',
    roomId: 2,
    kind: 'symbol_match',
    title: 'แท่นศิลาจับคู่สัญลักษณ์ดารา',
    prompt: 'พลิกแผ่นศิลาเพื่อจับคู่สัญลักษณ์ดวงดาวทั้ง 4 คู่ให้ครบทั้งหมด',
    pairs: [
      { id: 'sun', label: 'ดวงอาทิตย์', symbol: '☉' },
      { id: 'moon', label: 'ดวงจันทร์', symbol: '☾' },
      { id: 'comet', label: 'ดาวหาง', symbol: '☄' },
      { id: 'star', label: 'ดวงดาว', symbol: '✦' },
    ],
    puzzleHint: 'จำตำแหน่งของแต่ละสัญลักษณ์ให้แม่นแล้วจับคู่ทีละคู่จนครบทั้ง 4 คู่',
    rewardItem: 'star_emblem',
    rewardClue: CLUE_DATABASE.r2_altar_done,
    successMessage: 'แสงสีทองส่องขึ้นจากแท่นศิลา! คุณได้รับ "ตราดวงดาว"',
  },
  r2_safe_word: {
    id: 'r2_safe_word',
    roomId: 2,
    kind: 'word',
    title: 'กล่องนิรภัยเหล็กดาราศาสตร์',
    prompt: 'กรอกรหัสภาษาอังกฤษ 4 ตัวอักษรที่มองเห็นผ่านกล้องโทรทรรศน์',
    answer: 'LUNA',
    placeholder: 'พิมพ์คำตอบ 4 ตัวอักษร',
    puzzleHint: 'นำเลนส์คริสตัลไปใส่กล้องโทรทรรศน์ เพื่ออ่านรหัสคำว่า LUNA',
    rewardItem: 'golden_gear',
    rewardClue: CLUE_DATABASE.r2_safe_done,
    successMessage: 'ประตูนิรภัยเปิดออก! คุณได้รับ "ฟันเฟืองทองคำ"',
  },
  r2_door_dual: {
    id: 'r2_door_dual',
    roomId: 2,
    kind: 'dual_lock_door',
    title: 'ประตูกระจกทองเหลือง',
    prompt: 'ติดตั้งกลไกโบราณให้ครบทั้ง 2 ช่องเพื่อเปิดทางขึ้นสู่ยอดหอดูดาว',
    requiredSlots: ['star_emblem', 'golden_gear'],
    puzzleHint: 'ต้องมีทั้ง "ตราดวงดาว" (จากแท่นศิลา) และ "ฟันเฟืองทองคำ" (จากกล่องนิรภัย)',
    successMessage: 'ฟันเฟืองหมุนประสานเสียงดังก้อง ประตูสู่ยอดหอดูดาวเปิดออกแล้ว!',
  },
  r3_pedestal_sequence: {
    id: 'r3_pedestal_sequence',
    roomId: 3,
    kind: 'sequence',
    title: 'แท่นศิลาธาตุทั้งสี่',
    prompt: 'กดแผ่นหินเรียงลำดับธาตุทั้ง 4 จากหนักสู่เบาตามแผ่นจารึกทองเหลือง',
    sequenceOptions: [
      { id: 'fire', label: 'ไฟ', sublabel: 'เปลวเพลิง', symbol: '▲' },
      { id: 'water', label: 'น้ำ', sublabel: 'กระแสธาร', symbol: '▼' },
      { id: 'earth', label: 'ดิน', sublabel: 'ผืนปฐพี', symbol: '■' },
      { id: 'air', label: 'ลม', sublabel: 'สายวายุ', symbol: '◈' },
    ],
    correctOrder: ['earth', 'water', 'air', 'fire'],
    puzzleHint: 'ดูลำดับจากแผ่นจารึกบนเสาหินด้านซ้าย: ดิน → น้ำ → ลม → ไฟ',
    rewardItem: 'ancient_compass',
    rewardClue: CLUE_DATABASE.r3_pedestal_done,
    successMessage: 'แผ่นธาตุส่องแสงเรียงกันอย่างงดงาม! คุณได้รับ "เข็มทิศโบราณ"',
  },
  r3_door_final: {
    id: 'r3_door_final',
    roomId: 3,
    kind: 'keypad',
    title: 'ประตูทางออกยอดหอดูดาว',
    prompt: 'ใส่คริสตัลแห่งรุ่งอรุณแล้วกรอกรหัสสุริยคติ 4 หลักเพื่อหลบหนีสู่แสงแรก',
    answer: '9124',
    placeholder: 'กรอกเลข 4 หลัก',
    requiredItemForDoor: 'dawn_crystal',
    puzzleHint: 'รวมรหัสจากแผ่นจารึก (912) และตัวเลขจากแบบจำลองระบบสุริยะ (4) → 9124',
    successMessage: 'โดมกระจกสว่างไสวด้วยแสงรุ่งอรุณ ประตูอิสรภาพเปิดออกแล้ว!',
  },
};

export const ROOMS: RoomDefinition[] = [
  {
    id: 1,
    chapterLabel: 'ด่านที่ 1 / 3',
    title: 'ห้องสมุดต้องห้าม',
    subtitle: 'รหัสแรกซ่อนอยู่ระหว่างดวงดาวกับเวลา',
    storyIntro: 'ประตูไม้บานใหญ่ปิดสนิทลงด้านหลังคุณ เสียงเข็มนาฬิกาหยุดเดินพร้อมเศษกระดาษปริศนาบนโต๊ะ',
    imageSrc: '/src/assets/images/room_library_scene_1798196302224.jpg',
    imageAlt: 'ห้องสมุดโบราณที่มีชั้นหนังสือ นาฬิกาลูกตุ้ม ภาพวาดกลุ่มดาว โต๊ะทำงาน หีบไม้ เชิงเทียน และประตูไม้',
    clearTitle: 'ปลดล็อกห้องสมุดสำเร็จ!',
    clearStory: 'บานประตูไม้เปิดออก เผยให้เห็นบันไดหินที่ทอดขึ้นสู่ห้องปรุงยาและแผนที่ดาราใต้แสงจันทร์…',
    hotspots: [
      {
        id: 'r1_bookshelf',
        label: 'ชั้นหนังสือโบราณ',
        rect: { left: 1, top: 6, width: 21, height: 88 },
        marker: { x: 11, y: 42 },
      },
      {
        id: 'r1_clock',
        label: 'นาฬิกาลูกตุ้ม',
        rect: { left: 24, top: 10, width: 12, height: 40 },
        marker: { x: 30, y: 28 },
      },
      {
        id: 'r1_painting',
        label: 'ภาพวาดกลุ่มดาว',
        rect: { left: 37, top: 18, width: 20, height: 30 },
        marker: { x: 47, y: 33 },
        requiredItem: 'magnifying_glass',
        requiredItemHint: 'แสงสลัวเกินไป มองเห็นสัญลักษณ์ไม่ชัด ลองหา "แว่นขยาย" มาส่องใกล้ ๆ',
      },
      {
        id: 'r1_desk',
        label: 'โต๊ะทำงานไม้',
        rect: { left: 22, top: 56, width: 29, height: 37 },
        marker: { x: 35, y: 69 },
        puzzleId: 'r1_desk_sequence',
      },
      {
        id: 'r1_chest',
        label: 'หีบไม้ข้างโต๊ะ',
        rect: { left: 50, top: 59, width: 17, height: 27 },
        marker: { x: 58, y: 72 },
        requiredItem: 'brass_key',
        requiredItemHint: 'หีบนี้ล็อกด้วยแม่กุญแจทองเหลืองเล็ก ต้องหากุญแจมาไขก่อน',
      },
      {
        id: 'r1_candelabra',
        label: 'เชิงเทียนทองเหลือง',
        rect: { left: 68, top: 42, width: 10, height: 24 },
        marker: { x: 73, y: 54 },
      },
      {
        id: 'r1_door',
        label: 'ประตูห้องสมุด',
        rect: { left: 79, top: 18, width: 19, height: 75 },
        marker: { x: 89, y: 56 },
        puzzleId: 'r1_door_keypad',
        isDoor: true,
      },
    ],
  },
  {
    id: 2,
    chapterLabel: 'ด่านที่ 2 / 3',
    title: 'ห้องปรุงยาและแผนที่ดารา',
    subtitle: 'แสงจันทร์ส่องเผยสัญลักษณ์ที่ถูกผนึก',
    storyIntro: 'กลิ่นสมุนไพรแห้งคละคลุ้งในอากาศ กลไกบนประตูกระจกทองเหลืองต้องอาศัยตราทั้งสองเพื่อเปิดทางต่อ',
    imageSrc: '/src/assets/images/room_alchemy_scene_1798196302216.jpg',
    imageAlt: 'ห้องปรุงยาและแผนที่ดาราที่มีตู้ขวดยา แผนที่ดาว แท่นศิลา กล้องโทรทรรศน์ กล่องนิรภัย และประตูกระจกทองเหลือง',
    clearTitle: 'ประตูดาราเปิดออกแล้ว!',
    clearStory: 'ฟันเฟืองทองคำหมุนขับเคลื่อนกลไกอย่างนุ่มนวล ลมเย็นยามใกล้รุ่งพัดลงมาจากยอดหอดูดาว…',
    hotspots: [
      {
        id: 'r2_cabinet',
        label: 'ตู้ขวดยาโบราณ',
        rect: { left: 2, top: 10, width: 34, height: 50 },
        marker: { x: 14, y: 34 },
      },
      {
        id: 'r2_scroll',
        label: 'ม้วนแผนที่ดาว',
        rect: { left: 20, top: 50, width: 31, height: 26 },
        marker: { x: 32, y: 63 },
      },
      {
        id: 'r2_altar',
        label: 'แท่นบูชาสัญลักษณ์',
        rect: { left: 44, top: 70, width: 25, height: 29 },
        marker: { x: 56, y: 81 },
        puzzleId: 'r2_altar_match',
      },
      {
        id: 'r2_telescope',
        label: 'กล้องโทรทรรศน์',
        rect: { left: 54, top: 28, width: 14, height: 40 },
        marker: { x: 61, y: 42 },
        requiredItem: 'crystal_lens',
        requiredItemHint: 'เลนส์ของกล้องโทรทรรศน์หายไป ลองค้นหา "เลนส์คริสตัลใส" ในห้องนี้',
      },
      {
        id: 'r2_safe',
        label: 'กล่องนิรภัยเหล็ก',
        rect: { left: 69, top: 50, width: 14, height: 28 },
        marker: { x: 76, y: 64 },
        puzzleId: 'r2_safe_word',
      },
      {
        id: 'r2_door',
        label: 'ประตูกระจกทองเหลือง',
        rect: { left: 83, top: 14, width: 16, height: 76 },
        marker: { x: 91, y: 52 },
        puzzleId: 'r2_door_dual',
        isDoor: true,
      },
    ],
  },
  {
    id: 3,
    chapterLabel: 'ด่านที่ 3 / 3',
    title: 'ยอดหอดูดาวแห่งกาลเวลา',
    subtitle: 'บททดสอบสุดท้ายก่อนแสงแรกของวันใหม่',
    storyIntro: 'ใต้โดมกระจกอันกว้างใหญ่ ขอบฟ้าเริ่มเปลี่ยนเป็นสีทองอร่าม ไขกลไกสุดท้ายเพื่อออกจากหอดูดาวแห่งนี้',
    imageSrc: '/src/assets/images/room_summit_scene_1798196304094.jpg',
    imageAlt: 'ยอดหอดูดาวที่มีแผ่นจารึก กล่องเครื่องมือ แท่นธาตุทั้งสี่ แบบจำลองระบบสุริยะ หีบนาฬิกา และประตูทางออกโดมกระจก',
    clearTitle: 'หลบหนีสำเร็จ!',
    clearStory: 'แสงอาทิตย์แรกสาดส่องทะลุประตูโดมกระจก คุณไขปริศนาทั้งหมดของหอดูดาวลึกลับได้สำเร็จแล้ว!',
    hotspots: [
      {
        id: 'r3_plaque',
        label: 'แผ่นจารึกทองเหลือง',
        rect: { left: 6, top: 25, width: 11, height: 35 },
        marker: { x: 11.5, y: 42 },
      },
      {
        id: 'r3_toolbox',
        label: 'กล่องเครื่องมือ',
        rect: { left: 7, top: 71, width: 18, height: 25 },
        marker: { x: 15.5, y: 83 },
      },
      {
        id: 'r3_pedestal',
        label: 'แท่นธาตุทั้งสี่',
        rect: { left: 27, top: 47, width: 18, height: 41 },
        marker: { x: 35.5, y: 63 },
        puzzleId: 'r3_pedestal_sequence',
      },
      {
        id: 'r3_orrery',
        label: 'แบบจำลองระบบสุริยะ',
        rect: { left: 49, top: 24, width: 21, height: 62 },
        marker: { x: 59, y: 48 },
        requiredItem: 'brass_crank',
        requiredItemHint: 'ฟันเฟืองของแบบจำลองไม่หมุน ต้องหา "ก้านหมุนทองเหลือง" มาติดตั้งก่อน',
      },
      {
        id: 'r3_chest',
        label: 'หีบนาฬิกา',
        rect: { left: 74, top: 72, width: 19, height: 26 },
        marker: { x: 83.5, y: 84 },
        requiredItem: 'ancient_compass',
        requiredItemHint: 'หีบนี้ต้องใช้ "เข็มทิศโบราณ" วางลงบนช่องสลักเพื่อปลดล็อก',
      },
      {
        id: 'r3_door',
        label: 'ประตูทางออกโดมหอดูดาว',
        rect: { left: 81, top: 17, width: 18, height: 66 },
        marker: { x: 90, y: 49 },
        puzzleId: 'r3_door_final',
        isDoor: true,
      },
    ],
  },
];

export function createInitialProgress(): GameProgress {
  return {
    roomIndex: 0,
    inventory: [],
    usedItems: [],
    selectedItem: null,
    clues: [],
    inspectedHotspots: [],
    solvedPuzzles: [],
    hintsUsed: 0,
    elapsedSeconds: 0,
  };
}

/**
 * Returns a smart, step-by-step contextual hint based on what the player has already solved.
 */
export function getContextualHint(progress: GameProgress): string {
  const { roomIndex, inventory, solvedPuzzles, inspectedHotspots } = progress;
  const has = (id: ItemId) => inventory.includes(id);
  const done = (id: string) => solvedPuzzles.includes(id);
  const seen = (id: string) => inspectedHotspots.includes(id);

  if (roomIndex === 0) {
    if (!seen('r1_bookshelf')) {
      return 'ลองแตะที่ "ชั้นหนังสือโบราณ" ทางด้านซ้าย เพื่อหาลำดับดาวเคราะห์สำหรับไขลิ้นชักลับ';
    }
    if (!done('r1_desk_sequence')) {
      return 'แตะที่ "โต๊ะทำงานไม้" แล้วเรียงดาวเคราะห์: พุธ → ศุกร์ → โลก → อังคาร เพื่อรับกุญแจทองเหลือง';
    }
    if (!has('magnifying_glass')) {
      return 'เลือก "กุญแจทองเหลืองเล็ก" ในกระเป๋าแล้วนำไปคลิกที่ "หีบไม้ข้างโต๊ะ"';
    }
    if (!seen('r1_painting')) {
      return 'เลือก "แว่นขยายดาราศาสตร์" แล้วนำไปส่องที่ "ภาพวาดกลุ่มดาว" เหนือโต๊ะทำงาน';
    }
    if (!seen('r1_clock')) {
      return 'อย่าลืมสังเกต "นาฬิกาลูกตุ้ม" ด้านซ้ายบน เพื่อดูรหัสหลักที่ 2';
    }
    if (!seen('r1_candelabra')) {
      return 'ลองแตะตรวจสอบ "เชิงเทียนทองเหลือง" ข้างประตู เพื่อหาเลขหลักสุดท้าย';
    }
    return 'ได้รหัสครบแล้ว! แตะที่ "ประตูห้องสมุด" แล้วกรอกรหัส 4 หลัก: 7392';
  }

  if (roomIndex === 1) {
    if (!has('crystal_lens')) {
      return 'ลองเปิดดู "ตู้ขวดยาโบราณ" ทางด้านซ้าย เพื่อหาเลนส์คริสตัลใส';
    }
    if (!seen('r2_telescope')) {
      return 'เลือก "เลนส์คริสตัลใส" แล้วนำไปใส่ที่ "กล้องโทรทรรศน์" ริมหน้าต่าง';
    }
    if (!done('r2_altar_match')) {
      return 'แตะที่ "แท่นบูชาสัญลักษณ์" กลางห้อง เพื่อจับคู่สัญลักษณ์ดวงดาวให้ครบ 4 คู่';
    }
    if (!done('r2_safe_word')) {
      return 'แตะที่ "กล่องนิรภัยเหล็ก" ขวาล่าง แล้วกรอกคำรหัสจากกล้องโทรทรรศน์: LUNA';
    }
    return 'คุณได้ไอเทมครบแล้ว! แตะที่ "ประตูกระจกทองเหลือง" เพื่อใส่ตราดวงดาวและฟันเฟืองทองคำ';
  }

  if (!seen('r3_plaque')) {
    return 'อ่าน "แผ่นจารึกทองเหลือง" บนเสาหินด้านซ้ายก่อน เพื่อดูลำดับธาตุและรหัส 3 ตัวแรก';
  }
  if (!has('brass_crank')) {
    return 'ลองสำรวจ "กล่องเครื่องมือ" มุมซ้ายล่าง เพื่อเก็บก้านหมุนทองเหลือง';
  }
  if (!seen('r3_orrery')) {
    return 'เลือก "ก้านหมุนทองเหลือง" แล้วนำไปติดตั้งที่ "แบบจำลองระบบสุริยะ" กลางห้อง';
  }
  if (!done('r3_pedestal_sequence')) {
    return 'แตะที่ "แท่นธาตุทั้งสี่" แล้วกดเรียงตามลำดับ: ดิน → น้ำ → ลม → ไฟ';
  }
  if (!has('dawn_crystal')) {
    return 'เลือก "เข็มทิศโบราณ" ในกระเป๋าแล้วนำไปเปิด "หีบนาฬิกา" มุมขวาล่าง';
  }
  return 'ครบทุกชิ้นแล้ว! แตะที่ "ประตูทางออกโดมหอดูดาว" แล้วกรอกรหัสสุดท้าย: 9124';
}
