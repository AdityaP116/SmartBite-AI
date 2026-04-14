"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { foodList } from "@/lib/foodData";
import { Camera, X, RefreshCw, Loader2, Sparkles } from "lucide-react";

export default function Scanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const router = useRouter();
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setError(null);
    } catch (err) {
      console.error("Camera error:", err);
      setError("Unable to access camera. Please check permissions.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const handleScan = () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis for 2.5 seconds
    setTimeout(() => {
      // Pick a random food from our list for the demo
      const randomFood = foodList[Math.floor(Math.random() * foodList.length)];
      router.push(`/result/${randomFood.id}`);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center animate-in">
      {/* Viewport */}
      <div className="relative w-full h-full max-w-md mx-auto overflow-hidden">
        {error ? (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center text-white space-y-4">
            <X size={64} className="text-danger" />
            <h2 className="text-xl font-bold">{error}</h2>
            <button 
              onClick={startCamera}
              className="px-6 py-3 bg-primary rounded-2xl font-bold flex items-center space-x-2"
            >
              <RefreshCw size={20} />
              <span>Try Again</span>
            </button>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover grayscale-[30%]"
            />
            
            {/* Scanning Overlay */}
            <div className="absolute inset-0 border-[40px] border-black/40 flex flex-col items-center justify-center">
              <div className="relative w-64 h-64 border-2 border-primary rounded-3xl overflow-hidden">
                {/* Scanning Line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-primary/80 shadow-[0_0_15px_rgba(59,130,246,0.8)] animate-[scanLine_2s_linear_infinite]" />
              </div>
            </div>

            {/* Analysis Overlay */}
            {isAnalyzing && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white space-y-4 animate-in">
                <div className="relative">
                  <Loader2 size={64} className="animate-spin text-primary" />
                  <Sparkles className="absolute -top-1 -right-1 text-warning animate-pulse" />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-black italic tracking-tighter">AI ANALYZING...</h3>
                  <p className="text-slate-300 text-sm">Identifying nutrients & health markers</p>
                </div>
              </div>
            )}

            {/* Controls */}
            <div className="absolute bottom-12 left-0 right-0 flex justify-center items-center space-x-8">
               <button 
                onClick={() => router.back()}
                className="p-4 rounded-full bg-white/10 text-white backdrop-blur-md active:scale-90 transition-transform"
              >
                <X size={28} />
              </button>

              <button 
                onClick={handleScan}
                disabled={isAnalyzing}
                className={`p-1 w-20 h-20 rounded-full border-4 border-white flex items-center justify-center active:scale-90 transition-all ${isAnalyzing ? 'opacity-50 scale-90' : 'hover:scale-110'}`}
              >
                <div className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center">
                   <div className="w-14 h-14 rounded-full border-2 border-slate-200" />
                </div>
              </button>

              <div className="w-14" /> {/* Spacer */}
            </div>
          </>
        )}
      </div>

      <style jsx global>{`
        @keyframes scanLine {
          0% { transform: translateY(0); }
          50% { transform: translateY(256px); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
