import { useCallback, useEffect, useState } from 'react';
import { EscapeRoomView } from './components/EscapeRoomView';
import { PuzzleModal } from './components/PuzzleModal';
import { RoomClearOverlay } from './components/RoomClearOverlay';
import { StoryIntroScreen } from './components/StoryIntroScreen';
import { TitleScreen } from './components/TitleScreen';
import { VictoryScreen } from './components/VictoryScreen';
import {
  CLUE_DATABASE,
  ITEMS,
  PUZZLES,
  ROOMS,
  createInitialProgress,
  getContextualHint,
} from './data/rooms';
import {
  clearSavedProgress,
  loadBestTime,
  loadSavedProgress,
  loadSoundPref,
  saveBestTime,
  saveProgress,
  saveSoundPref,
} from './game/save';
import {
  playClueSound,
  playDoorOpenSound,
  playItemSound,
  playLockedSound,
  playPuzzleSolvedSound,
  playTapSound,
  playVictorySound,
} from './game/sound';
import type {
  ClueNote,
  GameProgress,
  Hotspot,
  ItemId,
  PuzzleDefinition,
  ScreenState,
} from './types/escape';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('TITLE');
  const [savedRun, setSavedRun] = useState<GameProgress | null>(() => loadSavedProgress());
  const [progress, setProgress] = useState<GameProgress>(() => createInitialProgress());
  const [bestTime, setBestTime] = useState<number | null>(() => loadBestTime());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundPref());
  const [activePuzzle, setActivePuzzle] = useState<PuzzleDefinition | null>(null);
  const [feedbackText, setFeedbackText] = useState<string>('');

  const currentRoom = ROOMS[progress.roomIndex] ?? ROOMS[0];

  // Auto-save progress during active gameplay
  useEffect(() => {
    if (screen === 'PLAYING') {
      saveProgress(progress);
      setSavedRun(progress);
    }
  }, [progress, screen]);

  // Elapsed timer during active play
  useEffect(() => {
    if (screen !== 'PLAYING') return;
    const id = window.setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        elapsedSeconds: prev.elapsedSeconds + 1,
      }));
    }, 1000);
    return () => window.clearInterval(id);
  }, [screen]);

  const addClue = useCallback((prev: GameProgress, clue?: ClueNote): ClueNote[] => {
    if (!clue) return prev.clues;
    if (prev.clues.some((c) => c.id === clue.id)) return prev.clues;
    return [...prev.clues, clue];
  }, []);

  const addItem = useCallback((prev: GameProgress, itemId?: ItemId): ItemId[] => {
    if (!itemId) return prev.inventory;
    if (prev.inventory.includes(itemId)) return prev.inventory;
    return [...prev.inventory, itemId];
  }, []);

  const markInspected = useCallback((prev: GameProgress, hotspotId: string): string[] => {
    if (prev.inspectedHotspots.includes(hotspotId)) return prev.inspectedHotspots;
    return [...prev.inspectedHotspots, hotspotId];
  }, []);

  const handleStartNew = useCallback(() => {
    if (soundEnabled) playTapSound();
    clearSavedProgress();
    setSavedRun(null);
    const fresh = createInitialProgress();
    setProgress(fresh);
    setActivePuzzle(null);
    setFeedbackText(ROOMS[0].storyIntro);
    setScreen('INTRO');
  }, [soundEnabled]);

  const handleEnterFirstRoom = useCallback(() => {
    if (soundEnabled) playTapSound();
    setFeedbackText(ROOMS[0].storyIntro);
    setScreen('PLAYING');
  }, [soundEnabled]);

  const handleContinue = useCallback(() => {
    if (!savedRun) {
      handleStartNew();
      return;
    }
    if (soundEnabled) playTapSound();
    setProgress(savedRun);
    setActivePuzzle(null);
    const room = ROOMS[savedRun.roomIndex] ?? ROOMS[0];
    setFeedbackText(`กลับมาที่${room.title} — ลองสำรวจต่อจากจุดเดิมได้เลย`);
    setScreen('PLAYING');
  }, [savedRun, soundEnabled, handleStartNew]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      saveSoundPref(next);
      return next;
    });
  }, []);

  const handleSelectItem = useCallback(
    (itemId: ItemId) => {
      if (soundEnabled) playTapSound();
      setProgress((prev) => {
        const nextSelected = prev.selectedItem === itemId ? null : itemId;
        return { ...prev, selectedItem: nextSelected };
      });
      setFeedbackText(`${ITEMS[itemId].name}: ${ITEMS[itemId].description}`);
    },
    [soundEnabled]
  );

  const handleRequestHint = useCallback(() => {
    if (soundEnabled) playClueSound();
    const hintText = getContextualHint(progress);
    setProgress((prev) => ({
      ...prev,
      hintsUsed: prev.hintsUsed + 1,
    }));
    setFeedbackText(`คำใบ้: ${hintText}`);
  }, [progress, soundEnabled]);

  const handleHotspotClick = useCallback(
    (spot: Hotspot) => {
      // Check if an item is required before interacting
      if (spot.requiredItem && !progress.inspectedHotspots.includes(spot.id)) {
        const ownsRequired = progress.inventory.includes(spot.requiredItem);
        if (!ownsRequired) {
          if (soundEnabled) playLockedSound();
          setFeedbackText(spot.requiredItemHint || 'ต้องใช้ไอเทมบางอย่างเพื่อปลดล็อกจุดนี้');
          return;
        }
      }

      // If this hotspot opens a puzzle
      if (spot.puzzleId) {
        const puzzle = PUZZLES[spot.puzzleId];
        if (!puzzle) return;

        // If already solved and not a door, show summary clue
        if (progress.solvedPuzzles.includes(puzzle.id) && !spot.isDoor) {
          if (soundEnabled) playTapSound();
          setFeedbackText(`คุณไข "${spot.label}" เรียบร้อยแล้ว`);
          return;
        }

        if (soundEnabled) playTapSound();
        setActivePuzzle(puzzle);
        return;
      }

      // Direct clue & item discoveries per hotspot
      let rewardClue: ClueNote | undefined;
      let rewardItem: ItemId | undefined;
      let consumedItem: ItemId | undefined;
      let message = '';

      switch (spot.id) {
        case 'r1_bookshelf':
          rewardClue = CLUE_DATABASE.r1_bookshelf;
          message = `${rewardClue.title}: ${rewardClue.text}`;
          break;
        case 'r1_clock':
          rewardClue = CLUE_DATABASE.r1_clock;
          message = `${rewardClue.title}: ${rewardClue.text} (${rewardClue.highlight})`;
          break;
        case 'r1_candelabra':
          rewardClue = CLUE_DATABASE.r1_candelabra;
          message = `${rewardClue.title}: ${rewardClue.text} (${rewardClue.highlight})`;
          break;
        case 'r1_chest':
          consumedItem = 'brass_key';
          rewardItem = 'magnifying_glass';
          rewardClue = CLUE_DATABASE.r1_chest_done;
          message = progress.inventory.includes('magnifying_glass')
            ? `หีบไม้ว่างเปล่าแล้ว · ${rewardClue.highlight}`
            : `ใช้ "กุญแจทองเหลืองเล็ก" ไขหีบสำเร็จ! พบ "แว่นขยายดาราศาสตร์" และคำใบ้เรียงรหัสประตู`;
          break;
        case 'r1_painting':
          consumedItem = 'magnifying_glass';
          rewardClue = CLUE_DATABASE.r1_painting;
          message = `ใช้แว่นขยายส่องภาพวาดดวงดาว! ${rewardClue.highlight}`;
          break;

        case 'r2_cabinet':
          rewardItem = 'crystal_lens';
          rewardClue = CLUE_DATABASE.r2_cabinet;
          message = progress.inventory.includes('crystal_lens')
            ? `ตู้ขวดยาเรียบร้อยดี · ${rewardClue.highlight}`
            : `ค้นพบ "เลนส์คริสตัลใส" ซ่อนอยู่ด้านหลังขวดแก้วสีอำพัน!`;
          break;
        case 'r2_scroll':
          rewardClue = CLUE_DATABASE.r2_scroll;
          message = `${rewardClue.title}: ${rewardClue.text}`;
          break;
        case 'r2_telescope':
          consumedItem = 'crystal_lens';
          rewardClue = CLUE_DATABASE.r2_telescope;
          message = `ติดตั้งเลนส์คริสตัลแล้ว! มองเห็นรหัสบนกระจกหน้าต่าง: LUNA`;
          break;

        case 'r3_plaque':
          rewardClue = CLUE_DATABASE.r3_plaque;
          message = `${rewardClue.title}: ${rewardClue.highlight}`;
          break;
        case 'r3_toolbox':
          rewardItem = 'brass_crank';
          rewardClue = CLUE_DATABASE.r3_toolbox;
          message = progress.inventory.includes('brass_crank')
            ? `กล่องเครื่องมือเปิดอยู่แล้ว · ${rewardClue.highlight}`
            : `ค้นพบ "ก้านหมุนทองเหลือง" ซ่อนอยู่ใต้ผ้ากำมะหยี่!`;
          break;
        case 'r3_orrery':
          consumedItem = 'brass_crank';
          rewardClue = CLUE_DATABASE.r3_orrery;
          message = `หมุนก้านทองเหลืองจนวงโคจรตรงกัน! ${rewardClue.highlight}`;
          break;
        case 'r3_chest':
          consumedItem = 'ancient_compass';
          rewardItem = 'dawn_crystal';
          rewardClue = CLUE_DATABASE.r3_chest;
          message = progress.inventory.includes('dawn_crystal')
            ? `หีบนาฬิกาเปิดแล้ว · นำคริสตัลไปเปิดประตูทางออกพร้อมรหัส 9124`
            : `ใช้ "เข็มทิศโบราณ" ปลดล็อกหีบสำเร็จ! พบ "คริสตัลแห่งรุ่งอรุณ" และรหัสสุดท้าย 9124`;
          break;
        default:
          message = `ตรวจสอบ ${spot.label} แล้ว`;
      }

      const isNewItem = Boolean(rewardItem && !progress.inventory.includes(rewardItem));
      if (soundEnabled) {
        if (isNewItem) playItemSound();
        else playClueSound();
      }

      setProgress((prev) => {
        const nextUsed =
          consumedItem && !prev.usedItems.includes(consumedItem)
            ? [...prev.usedItems, consumedItem]
            : prev.usedItems;
        return {
          ...prev,
          inventory: addItem(prev, rewardItem),
          usedItems: nextUsed,
          selectedItem: rewardItem && !prev.inventory.includes(rewardItem) ? rewardItem : prev.selectedItem,
          clues: addClue(prev, rewardClue),
          inspectedHotspots: markInspected(prev, spot.id),
        };
      });
      setFeedbackText(message);
    },
    [progress, soundEnabled, addItem, addClue, markInspected]
  );

  const handlePuzzleSolved = useCallback(
    (puzzle: PuzzleDefinition) => {
      setActivePuzzle(null);

      // Update solved state & rewards
      setProgress((prev) => {
        const nextSolved = prev.solvedPuzzles.includes(puzzle.id)
          ? prev.solvedPuzzles
          : [...prev.solvedPuzzles, puzzle.id];

        let nextUsed = [...prev.usedItems];
        if (puzzle.requiredSlots) {
          puzzle.requiredSlots.forEach((slot) => {
            if (!nextUsed.includes(slot)) nextUsed.push(slot);
          });
        }
        if (puzzle.requiredItemForDoor && !nextUsed.includes(puzzle.requiredItemForDoor)) {
          nextUsed.push(puzzle.requiredItemForDoor);
        }

        return {
          ...prev,
          solvedPuzzles: nextSolved,
          inventory: addItem(prev, puzzle.rewardItem),
          usedItems: nextUsed,
          selectedItem: puzzle.rewardItem ? puzzle.rewardItem : prev.selectedItem,
          clues: addClue(prev, puzzle.rewardClue),
        };
      });

      const isExitDoor =
        puzzle.id === 'r1_door_keypad' ||
        puzzle.id === 'r2_door_dual' ||
        puzzle.id === 'r3_door_final';

      if (isExitDoor) {
        if (soundEnabled) playDoorOpenSound();
        setScreen('ROOM_CLEAR');
      } else {
        if (soundEnabled) playPuzzleSolvedSound();
        setFeedbackText(puzzle.successMessage);
      }
    },
    [addItem, addClue, soundEnabled]
  );

  const handleAdvanceAfterRoomClear = useCallback(() => {
    const isFinal = progress.roomIndex >= ROOMS.length - 1;
    if (isFinal) {
      if (soundEnabled) playVictorySound();
      const updatedBest = saveBestTime(progress.elapsedSeconds);
      setBestTime(updatedBest);
      clearSavedProgress();
      setSavedRun(null);
      setScreen('VICTORY');
      return;
    }

    const nextIndex = progress.roomIndex + 1;
    if (soundEnabled) playTapSound();
    setProgress((prev) => ({
      ...prev,
      roomIndex: nextIndex,
      selectedItem: null,
    }));
    setFeedbackText(ROOMS[nextIndex].storyIntro);
    setScreen('PLAYING');
  }, [progress.roomIndex, progress.elapsedSeconds, soundEnabled]);

  const handlePuzzleHint = useCallback(() => {
    setProgress((prev) => ({ ...prev, hintsUsed: prev.hintsUsed + 1 }));
  }, []);

  return (
    <>
      {screen === 'TITLE' && (
        <TitleScreen
          hasSavedRun={savedRun !== null}
          savedRoomNumber={(savedRun?.roomIndex ?? 0) + 1}
          bestTime={bestTime}
          onStartNew={handleStartNew}
          onContinue={handleContinue}
        />
      )}

      {screen === 'INTRO' && (
        <StoryIntroScreen
          onEnterFirstRoom={handleEnterFirstRoom}
          onBackTitle={() => setScreen('TITLE')}
        />
      )}

      {screen === 'PLAYING' && (
        <EscapeRoomView
          room={currentRoom}
          progress={progress}
          feedbackText={feedbackText || currentRoom.storyIntro}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onBackTitle={() => setScreen('TITLE')}
          onHotspotClick={handleHotspotClick}
          onSelectItem={handleSelectItem}
          onRequestHint={handleRequestHint}
        />
      )}

      {screen === 'PLAYING' && activePuzzle && (
        <PuzzleModal
          puzzle={activePuzzle}
          inventory={progress.inventory}
          selectedItem={progress.selectedItem}
          soundEnabled={soundEnabled}
          onClose={() => setActivePuzzle(null)}
          onSolved={handlePuzzleSolved}
          onUseHint={handlePuzzleHint}
        />
      )}

      {screen === 'ROOM_CLEAR' && (
        <RoomClearOverlay
          room={currentRoom}
          isFinalRoom={progress.roomIndex >= ROOMS.length - 1}
          onContinue={handleAdvanceAfterRoomClear}
        />
      )}

      {screen === 'VICTORY' && (
        <VictoryScreen
          progress={progress}
          bestTime={bestTime ?? progress.elapsedSeconds}
          onPlayAgain={handleStartNew}
          onBackTitle={() => setScreen('TITLE')}
        />
      )}
    </>
  );
}
