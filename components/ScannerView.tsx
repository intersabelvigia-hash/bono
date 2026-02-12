
import React, { useState, useRef } from 'react';
import { Camera, Search, QrCode } from 'lucide-react';

interface ScannerViewProps {
  onScan: (code: string) => void;
}

const ScannerView: React.FC<ScannerViewProps> = ({ onScan }) => {
  const [manualCode, setManualCode] = useState('');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const startCamera = async () => {
    setIsCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access error:", err);
      setIsCameraActive(false);
      alert("Error de acceso a cámara. Ingrese el código manualmente.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsCameraActive(false);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualCode.trim()) onScan(manualCode.trim());
  };

  return (
    <div className="flex flex-col items-center space-y-12 animate-fade-in max-w-xl mx-auto py-10">
      <div className="w-full bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-slate-200">
        <div className="p-16 text-center bg-slate-50 relative border-b border-slate-100">
          <QrCode className="w-24 h-24 mx-auto mb-8 text-red-600 drop-shadow-lg" />
          <h2 className="text-4xl font-black tracking-tighter uppercase text-black">Validar Canje</h2>
          <p className="text-slate-400 mt-4 font-bold uppercase tracking-[0.2em] text-[10px]">Identificación mediante QR o código manual</p>
        </div>

        <div className="p-14 space-y-12">
          {isCameraActive ? (
            <div className="relative aspect-square bg-black rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group">
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover brightness-110 contrast-125" />
              <div className="absolute inset-0 border-[6px] border-dashed border-red-600/40 m-16 rounded-[2rem] pointer-events-none" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-full h-1.5 bg-red-600 shadow-[0_0_30px_rgba(220,38,38,1)] animate-pulse" />
              </div>
              <button 
                onClick={stopCamera}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black text-white px-10 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 transition-all"
              >
                Detener Cámara
              </button>
            </div>
          ) : (
            <button 
              onClick={startCamera}
              className="w-full py-28 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[3.5rem] flex flex-col items-center justify-center hover:bg-red-50 hover:border-red-600/30 transition-all group"
            >
              <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-xl mb-8 group-hover:scale-110 transition-transform">
                <Camera className="w-10 h-10 text-slate-300 group-hover:text-red-600 transition-colors" />
              </div>
              <span className="text-slate-400 group-hover:text-black font-black uppercase tracking-[0.3em] text-[10px]">Activar Lector QR</span>
            </button>
          )}

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100"></span></div>
            <div className="relative flex justify-center text-[10px] uppercase">
              <span className="bg-white px-8 text-slate-300 font-black tracking-[0.4em]">Alternativa Manual</span>
            </div>
          </div>

          <form onSubmit={handleManualSubmit} className="flex flex-col gap-5">
            <div className="relative flex-1">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-300" />
              <input 
                type="text" 
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value)}
                placeholder="Ingresar Código..."
                className="w-full pl-16 pr-6 py-6 bg-slate-50 border-2 border-transparent focus:border-red-600/20 rounded-[2.5rem] outline-none font-black text-xl text-black transition-all placeholder:text-slate-200"
              />
            </div>
            <button 
              type="submit"
              className="w-full py-7 bg-red-600 text-white rounded-[2.5rem] font-black uppercase text-xs tracking-widest hover:bg-black active:scale-95 transition-all shadow-xl shadow-red-900/10"
            >
              Consultar Bono
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ScannerView;
