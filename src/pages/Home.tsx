import Scene from '@/components/Scene';
import ControlPanel from '@/components/ControlPanel';
import HintPanel from '@/components/HintPanel';
import BuildingPanel from '@/components/BuildingPanel';

export default function Home() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-sky-300">
      <Scene />
      <ControlPanel />
      <HintPanel />
      <BuildingPanel />

      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10">
        <h1 className="text-white text-2xl font-light tracking-widest drop-shadow-lg">
          风车田野
        </h1>
      </div>
    </div>
  );
}
