import { useState } from 'react';
import { Smartphone, Tablet, Monitor, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const devices = [
  { id: 'mobile', icon: Smartphone, name: 'Mobile', width: 375, height: 667 },
  { id: 'tablet', icon: Tablet, name: 'Tablet', width: 768, height: 1024 },
  { id: 'desktop', icon: Monitor, name: 'Desktop', width: 1000, height: 600 }, // Scaled down desktop
];

export default function ResponsiveSimulator() {
  const [activeDevice, setActiveDevice] = useState(devices[2]);

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between px-6 py-4 bg-slate-900/80 border-b border-white/5">
        <div className="flex items-center gap-4">
          {devices.map((device) => (
            <button
              key={device.id}
              onClick={() => setActiveDevice(device)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                activeDevice.id === device.id 
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <device.icon className="w-3.5 h-3.5" />
              {device.name}
            </button>
          ))}
        </div>
        <button className="p-2 text-slate-500 hover:text-cyan-400 transition-colors">
          <RefreshCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 bg-slate-950 p-8 flex items-center justify-center overflow-auto relative bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDevice.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            style={{ 
              width: activeDevice.width, 
              height: activeDevice.height,
              maxHeight: '100%',
            }}
            className="bg-white rounded-xl shadow-2xl overflow-hidden border-4 border-slate-800 relative"
          >
            {/* Mock Content */}
            <div className="w-full h-full bg-slate-100 flex flex-col">
              <div className="h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between">
                <div className="w-24 h-4 bg-slate-200 rounded-md" />
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-slate-200" />
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="w-2/3 h-8 bg-slate-200 rounded-lg animate-pulse" />
                <div className="w-full h-40 bg-slate-200 rounded-xl animate-pulse" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 bg-slate-200 rounded-lg animate-pulse" />
                  <div className="h-24 bg-slate-200 rounded-lg animate-pulse" />
                </div>
              </div>
            </div>
            
            {/* Coordinates Overlay Simulation */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-[80px] left-[24px] w-[200px] h-[32px] border-2 border-dashed border-cyan-500 bg-cyan-500/10 flex items-start justify-start">
                <span className="bg-cyan-500 text-white text-[8px] px-1">h1#main-title</span>
              </div>
              <div className="absolute top-[128px] left-[24px] right-[24px] h-[160px] border-2 border-dashed border-blue-500 bg-blue-500/10 flex items-start justify-start">
                <span className="bg-blue-500 text-white text-[8px] px-1">div.hero-image</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      
      <div className="px-6 py-3 bg-slate-900/50 border-t border-white/5 flex items-center justify-between">
        <span className="text-[10px] font-mono text-slate-500">RESOLUTION: {activeDevice.width}x{activeDevice.height}</span>
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-emerald-500" />
           <span className="text-[10px] font-mono text-emerald-500">READY</span>
        </div>
      </div>
    </div>
  );
}
