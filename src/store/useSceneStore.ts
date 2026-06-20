import { create } from 'zustand';
import { TimeOfDay, WindmillPartType } from '@/types';
import { DEFAULT_WIND_SPEED, WINDMILL_PARTS } from '@/utils/constants';

interface SceneState {
  windSpeed: number;
  targetWindSpeed: number;
  timeOfDay: TimeOfDay;
  assembledParts: WindmillPartType[];
  selectedPart: WindmillPartType | null;
  buildComplete: boolean;
  buildError: boolean;
  draggingPart: WindmillPartType | null;
  dragPosition: [number, number, number];
  isDragOverBuildZone: boolean;
  setWindSpeed: (speed: number) => void;
  setTargetWindSpeed: (speed: number) => void;
  setTimeOfDay: (time: TimeOfDay) => void;
  setSelectedPart: (part: WindmillPartType | null) => void;
  assemblePart: (part: WindmillPartType) => boolean;
  resetBuild: () => void;
  clearBuildError: () => void;
  removeLastPart: () => void;
  startDrag: (part: WindmillPartType, origin: [number, number, number]) => void;
  updateDragPosition: (pos: [number, number, number]) => void;
  setDragOverBuildZone: (over: boolean) => void;
  endDrag: () => WindmillPartType | null;
}

export const useSceneStore = create<SceneState>((set, get) => ({
  windSpeed: DEFAULT_WIND_SPEED,
  targetWindSpeed: DEFAULT_WIND_SPEED,
  timeOfDay: 'noon',
  assembledParts: [],
  selectedPart: null,
  buildComplete: false,
  buildError: false,
  draggingPart: null,
  dragPosition: [0, 0, 0],
  isDragOverBuildZone: false,
  setWindSpeed: (speed: number) => set({ windSpeed: speed }),
  setTargetWindSpeed: (speed: number) => set({ targetWindSpeed: speed }),
  setTimeOfDay: (time: TimeOfDay) => set({ timeOfDay: time }),
  setSelectedPart: (part: WindmillPartType | null) => set({ selectedPart: part, buildError: false }),
  assemblePart: (part: WindmillPartType) => {
    const state = get();
    const nextOrder = state.assembledParts.length;
    const partInfo = WINDMILL_PARTS.find((p) => p.type === part);
    if (!partInfo) return false;
    if (partInfo.order !== nextOrder) {
      set({ buildError: true });
      setTimeout(() => set({ buildError: false }), 800);
      return false;
    }
    const newAssembled = [...state.assembledParts, part];
    const isComplete = newAssembled.length === WINDMILL_PARTS.length;
    set({
      assembledParts: newAssembled,
      selectedPart: null,
      buildComplete: isComplete,
      buildError: false,
    });
    return true;
  },
  resetBuild: () =>
    set({
      assembledParts: [],
      selectedPart: null,
      buildComplete: false,
      buildError: false,
      draggingPart: null,
      isDragOverBuildZone: false,
    }),
  clearBuildError: () => set({ buildError: false }),
  removeLastPart: () => {
    const state = get();
    if (state.assembledParts.length > 0) {
      set({
        assembledParts: state.assembledParts.slice(0, -1),
        buildComplete: false,
      });
    }
  },
  startDrag: (part: WindmillPartType, origin: [number, number, number]) =>
    set({
      draggingPart: part,
      dragPosition: origin,
      selectedPart: null,
      isDragOverBuildZone: false,
    }),
  updateDragPosition: (pos: [number, number, number]) =>
    set({ dragPosition: pos }),
  setDragOverBuildZone: (over: boolean) =>
    set({ isDragOverBuildZone: over }),
  endDrag: () => {
    const state = get();
    const part = state.draggingPart;
    set({
      draggingPart: null,
      isDragOverBuildZone: false,
    });
    return part;
  },
}));
