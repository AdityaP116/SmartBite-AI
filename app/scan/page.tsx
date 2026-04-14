"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { foodList } from "@/lib/foodData";
import { ChevronLeft, Info, Camera as CameraIcon, List } from "lucide-react";
import Scanner from "@/components/Scanner";

export default function Scan() {
  const router = useRouter();
  const [mode, setMode] = useState<"manual" | "camera">("manual");

  if (mode === "camera") {
    return <Scanner />;
  }

  return (
    <div className="flex flex-col flex-1 p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => router.push("/")}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 active:scale-90 transition-transform"
          >
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl font-bold">Select Your Food</h1>
            <p className="text-sm text-slate-500">Choose what you’re about to eat</p>
          </div>
        </div>
      </div>

      {/* Mode Toggle */}
      <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
        <button
          onClick={() => setMode("manual")}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl font-bold transition-all ${mode === "manual" ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500'}`}
        >
          <List size={20} />
          <span>Manual</span>
        </button>
        <button
          onClick={() => setMode("camera")}
          className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl font-bold transition-all text-slate-500"
        >
          <CameraIcon size={20} />
          <span>Camera</span>
        </button>
      </div>

      {/* Manual Selection Grid */}
      <div className="grid grid-cols-2 gap-4 animate-in">
        {foodList.map((food) => (
          <button
            key={food.id}
            onClick={() => router.push(`/result/${food.id}`)}
            className="flex flex-col rounded-3xl overflow-hidden glass food-card text-left focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <div className="relative h-32 w-full overflow-hidden">
              <Image 
                src={food.image} 
                alt={food.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </div>
            <div className="p-4 flex flex-col items-center text-center">
              <span className="font-bold text-lg">{food.name}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Hint */}
      <div className="flex items-center space-x-3 p-4 rounded-2xl bg-primary/5 text-primary">
        <Info size={20} className="shrink-0" />
        <p className="text-sm font-medium">Capture or tap an item to analyze</p>
      </div>

      {/* Floating Camera Button (Optional for quick access) */}
      <button 
        onClick={() => setMode("camera")}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-primary text-white shadow-2xl shadow-primary/40 flex items-center justify-center active:scale-90 transition-transform md:hidden"
      >
        <CameraIcon size={32} />
      </button>
    </div>
  );
}
