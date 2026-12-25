export type ScreenState = 'TITLE' | 'INTRO' | 'PLAYING' | 'ROOM_CLEAR' | 'VICTORY';

export type ItemId =
  | 'brass_key'
  | 'magnifying_glass'
  | 'crystal_lens'
  | 'star_emblem'
  | 'golden_gear'
  | 'brass_crank'
  | 'ancient_compass'
  | 'dawn_crystal';

export interface InventoryItem {
  id: ItemId;
  name: string;
  description: string;
  icon:
    | 'key'
    | 'search'
    | 'gem'
    | 'star'
    | 'cog'
    | 'wrench'
    | 'compass'
    | 'sparkles';
}

export interface ClueNote {
  id: string;
  roomId: number;
  title: string;
  text: string;
  highlight?: string;
}

export type PuzzleKind =
  | 'keypad'
  | 'word'
  | 'sequence'
  | 'symbol_match'
  | 'dual_lock_door';

export interface Hotspot {
  id: string;
  label: string;
  /** Percentage bounding box over the 16:9 room scene */
  rect: {
    left: number;
    top: number;
    width: number;
    height: number;
  };
  /** Visual marker position (center) for the subtle golden indicator */
  marker?: {
    x: number;
    y: number;
  };
  /** Optional item required to interact/unlock this object */
  requiredItem?: ItemId;
  requiredItemHint?: string;
  /** Puzzle modal triggered by interacting (once item requirement met, if any) */
  puzzleId?: string;
  /** Is this hotspot the room's exit door? */
  isDoor?: boolean;
}

export interface SequenceOption {
  id: string;
  label: string;
  sublabel: string;
  symbol: string;
}

export interface SymbolPair {
  id: string;
  label: string;
  symbol: string;
}

export interface PuzzleDefinition {
  id: string;
  roomId: number;
  kind: PuzzleKind;
  title: string;
  prompt: string;
  /** For keypad / word */
  answer?: string;
  placeholder?: string;
  /** For sequence */
  sequenceOptions?: SequenceOption[];
  correctOrder?: string[];
  /** For symbol match */
  pairs?: SymbolPair[];
  /** For dual lock door (room 2) */
  requiredSlots?: ItemId[];
  /** Optional item required alongside code on final door */
  requiredItemForDoor?: ItemId;
  /** Hint shown inside the puzzle dialog */
  puzzleHint: string;
  /** Reward when solved */
  rewardItem?: ItemId;
  rewardClue?: ClueNote;
  successMessage: string;
}

export interface RoomDefinition {
  id: number;
  chapterLabel: string;
  title: string;
  subtitle: string;
  storyIntro: string;
  imageSrc: string;
  imageAlt: string;
  hotspots: Hotspot[];
  clearTitle: string;
  clearStory: string;
}

export interface GameProgress {
  roomIndex: number;
  inventory: ItemId[];
  usedItems: ItemId[];
  selectedItem: ItemId | null;
  clues: ClueNote[];
  inspectedHotspots: string[];
  solvedPuzzles: string[];
  hintsUsed: number;
  elapsedSeconds: number;
}
