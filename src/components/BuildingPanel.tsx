import { useSceneStore } from '@/store/useSceneStore';
import { WINDMILL_PARTS } from '@/utils/constants';
import { Hammer, Check, RotateCcw, Sparkles, Undo2, Hand } from 'lucide-react';

export default function BuildingPanel() {
  const assembledParts = useSceneStore((state) => state.assembledParts);
  const draggingPart = useSceneStore((state) => state.draggingPart);
  const isDragOverBuildZone = useSceneStore((state) => state.isDragOverBuildZone);
  const buildComplete = useSceneStore((state) => state.buildComplete);
  const buildError = useSceneStore((state) => state.buildError);
  const resetBuild = useSceneStore((state) => state.resetBuild);
  const removeLastPart = useSceneStore((state) => state.removeLastPart);

  const nextOrder = assembledParts.length;
  const expectedPart = WINDMILL_PARTS.find((p) => p.order === nextOrder);
  const draggingPartInfo = draggingPart
    ? WINDMILL_PARTS.find((p) => p.type === draggingPart)
    : null;

  const progress = (assembledParts.length / WINDMILL_PARTS.length) * 100;
  const isCorrectDrag = draggingPart === expectedPart?.type && isDragOverBuildZone;
  const isWrongDrag = draggingPart !== expectedPart?.type && isDragOverBuildZone;

  return (
    <div className="absolute top-6 right-6 z-10">
      <div className="bg-white/20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white/30 w-80">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/80 flex items-center justify-center shadow-md">
            <Hammer className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">亲手搭风车</h2>
            <p className="text-white/60 text-xs">拖动零件到左边空地</p>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between mb-1.5">
            <span className="text-white/80 text-xs font-medium">装配进度</span>
            <span className="text-white font-mono text-xs">
              {assembledParts.length} / {WINDMILL_PARTS.length}
            </span>
          </div>
          <div className="w-full h-2.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                buildComplete
                  ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                  : buildError
                  ? 'bg-gradient-to-r from-red-400 to-red-500 animate-pulse'
                  : 'bg-gradient-to-r from-amber-400 to-orange-500'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {buildComplete ? (
          <div className="bg-gradient-to-br from-green-500/30 to-emerald-500/20 rounded-xl p-4 border border-green-400/40 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-green-300" />
              <span className="text-white font-bold">风车搭建完成！</span>
            </div>
            <p className="text-white/70 text-xs leading-relaxed">
              你的风车已经完整拼好啦，调整风速看看叶片转得怎么样吧～
            </p>
          </div>
        ) : (
          <>
            <div
              className={`rounded-xl p-4 mb-4 border transition-all duration-300 ${
                buildError
                  ? 'bg-red-500/25 border-red-400/50'
                  : isCorrectDrag
                  ? 'bg-green-500/25 border-green-400/40'
                  : isWrongDrag
                  ? 'bg-orange-500/20 border-orange-400/40'
                  : 'bg-white/10 border-white/20'
              }`}
            >
              {buildError ? (
                <div>
                  <div className="text-red-300 font-semibold text-sm mb-1">顺序不对！</div>
                  <p className="text-white/70 text-xs">
                    拼错了，应该先装「{expectedPart?.name}」。按正确顺序重新拖哦～
                  </p>
                </div>
              ) : isCorrectDrag ? (
                <div>
                  <div className="text-green-300 font-semibold text-sm mb-1">放对啦！</div>
                  <p className="text-white/70 text-xs">松开鼠标确认放置「{draggingPartInfo?.name}」</p>
                </div>
              ) : isWrongDrag ? (
                <div>
                  <div className="text-orange-300 font-semibold text-sm mb-1">顺序不对</div>
                  <p className="text-white/70 text-xs">
                    当前应该先装「{expectedPart?.name}」，换个零件试试吧
                  </p>
                </div>
              ) : draggingPart ? (
                <div className="flex items-center gap-2">
                  <Hand className="w-5 h-5 text-amber-300" />
                  <div>
                    <div className="text-white/60 text-xs">正在拖动</div>
                    <div className="text-white font-semibold text-sm">
                      {draggingPartInfo?.name}
                    </div>
                  </div>
                </div>
              ) : expectedPart ? (
                <div>
                  <div className="text-white/60 text-xs mb-1">下一步</div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/80 flex items-center justify-center text-white font-bold text-sm">
                      {expectedPart.order + 1}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">{expectedPart.name}</div>
                      <div className="text-white/60 text-xs">{expectedPart.description}</div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            {!draggingPart && !buildError && (
              <div className="bg-white/10 rounded-xl p-3 mb-4 border border-white/20">
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <Hand className="w-3.5 h-3.5 text-amber-300" />
                  <span>从右边零件堆按住零件，拖到左边绿色圆圈里</span>
                </div>
              </div>
            )}
          </>
        )}

        <div className="mb-4">
          <div className="text-white/60 text-xs mb-2 font-medium">装配顺序</div>
          <div className="space-y-1.5">
            {WINDMILL_PARTS.map((part) => {
              const isDone = assembledParts.includes(part.type);
              const isCurrent = part.order === nextOrder && !buildComplete;
              const isDragging = draggingPart === part.type;
              return (
                <div
                  key={part.type}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                    isDone
                      ? 'bg-green-500/20 border border-green-400/30'
                      : isDragging && isDragOverBuildZone
                      ? part.type === expectedPart?.type
                        ? 'bg-green-500/25 border border-green-400/40 scale-[1.02]'
                        : 'bg-orange-500/20 border border-orange-400/40 scale-[1.02]'
                      : isDragging
                      ? 'bg-amber-500/25 border border-amber-400/40 scale-[1.02]'
                      : isCurrent
                      ? 'bg-white/15 border border-white/30'
                      : 'bg-white/5 border border-white/10'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      isDone
                        ? 'bg-green-500 text-white'
                        : isCurrent
                        ? 'bg-amber-500 text-white'
                        : 'bg-white/20 text-white/60'
                    }`}
                  >
                    {isDone ? <Check className="w-3.5 h-3.5" /> : part.order + 1}
                  </div>
                  <span
                    className={`text-sm ${
                      isDone ? 'text-green-200' : isCurrent ? 'text-white' : 'text-white/50'
                    }`}
                  >
                    {part.name}
                  </span>
                  {isDone && <Check className="w-3.5 h-3.5 text-green-400 ml-auto" />}
                  {isCurrent && !isDone && (
                    <div className="ml-auto">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={removeLastPart}
            disabled={assembledParts.length === 0 || !!draggingPart}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl
              bg-white/15 text-white/80 text-sm font-medium
              hover:bg-white/25 disabled:opacity-40 disabled:cursor-not-allowed
              transition-all duration-200 border border-white/20"
          >
            <Undo2 className="w-4 h-4" />
            拆一步
          </button>
          <button
            onClick={resetBuild}
            disabled={!!draggingPart}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl
              bg-red-500/30 text-white text-sm font-medium
              hover:bg-red-500/50 disabled:opacity-40 disabled:cursor-not-allowed
              transition-all duration-200 border border-red-400/30"
          >
            <RotateCcw className="w-4 h-4" />
            拆了重来
          </button>
        </div>
      </div>
    </div>
  );
}
