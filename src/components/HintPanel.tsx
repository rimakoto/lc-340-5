import { Mouse, Move, ZoomIn } from 'lucide-react';

export default function HintPanel() {
  return (
    <div className="absolute right-6 bottom-6 z-10">
      <div className="bg-white/15 backdrop-blur-md rounded-xl p-4 text-white/80 text-xs space-y-2 border border-white/20">
        <div className="flex items-center gap-2">
          <Mouse className="w-4 h-4" />
          <span>拖拽旋转视角</span>
        </div>
        <div className="flex items-center gap-2">
          <ZoomIn className="w-4 h-4" />
          <span>滚轮缩放远近</span>
        </div>
        <div className="flex items-center gap-2">
          <Move className="w-4 h-4" />
          <span>右键平移画面</span>
        </div>
      </div>
    </div>
  );
}
