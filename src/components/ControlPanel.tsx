import { useSceneStore } from '@/store/useSceneStore';
import { MIN_WIND_SPEED, MAX_WIND_SPEED } from '@/utils/constants';
import { Wind, Sun, Sunrise, Sunset } from 'lucide-react';
import { TimeOfDay } from '@/types';

const timeOptions: { value: TimeOfDay; label: string; icon: typeof Sun }[] = [
  { value: 'morning', label: '清晨', icon: Sunrise },
  { value: 'noon', label: '正午', icon: Sun },
  { value: 'dusk', label: '黄昏', icon: Sunset },
];

export default function ControlPanel() {
  const targetWindSpeed = useSceneStore((state) => state.targetWindSpeed);
  const windSpeed = useSceneStore((state) => state.windSpeed);
  const setTargetWindSpeed = useSceneStore((state) => state.setTargetWindSpeed);
  const timeOfDay = useSceneStore((state) => state.timeOfDay);
  const setTimeOfDay = useSceneStore((state) => state.setTimeOfDay);

  const handleWindSpeedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTargetWindSpeed(Number(e.target.value));
  };

  return (
    <div className="absolute left-6 bottom-6 z-10">
      <div className="bg-white/20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white/30">
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-3">
            <Wind className="w-5 h-5 text-white" />
            <span className="text-white font-medium text-sm">风速控制</span>
            <span className="ml-auto text-white/80 text-sm font-mono">
              {Math.round(windSpeed)}%
            </span>
          </div>
          <input
            type="range"
            min={MIN_WIND_SPEED}
            max={MAX_WIND_SPEED}
            value={targetWindSpeed}
            onChange={handleWindSpeedChange}
            className="w-64 h-2 bg-white/30 rounded-full appearance-none cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:w-5
              [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:bg-white
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:shadow-md
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-webkit-slider-thumb]:transition-transform
              [&::-webkit-slider-thumb]:hover:scale-110
              [&::-moz-range-thumb]:w-5
              [&::-moz-range-thumb]:h-5
              [&::-moz-range-thumb]:bg-white
              [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:border-none
              [&::-moz-range-thumb]:cursor-pointer
            "
          />
          <div className="flex justify-between mt-1 text-xs text-white/60">
            <span>微风</span>
            <span>大风</span>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sun className="w-5 h-5 text-white" />
            <span className="text-white font-medium text-sm">时间段</span>
          </div>
          <div className="flex gap-2">
            {timeOptions.map((option) => {
              const Icon = option.icon;
              const isActive = timeOfDay === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => setTimeOfDay(option.value)}
                  className={`
                    flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300
                    ${isActive
                      ? 'bg-white text-gray-800 shadow-lg scale-105'
                      : 'bg-white/20 text-white hover:bg-white/30'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
