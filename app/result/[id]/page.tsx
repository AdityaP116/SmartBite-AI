"use client";

import { use, useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { foodData } from "@/lib/foodData";
import { useHistory } from "@/hooks/useHistory";
import { ChevronLeft, AlertTriangle, CheckCircle2, ArrowRight, X, Check } from "lucide-react";

export default function Result({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const { addDecision } = useHistory();
  const [showFeedback, setShowFeedback] = useState(false);
  const [decision, setDecision] = useState<"accepted" | "ignored" | null>(null);

  const food = foodData[id];

  if (!food) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 p-6 space-y-4">
        <p>Food not found</p>
        <button onClick={() => router.push("/")} className="text-primary font-bold">Return Home</button>
      </div>
    );
  }

  const handleDecision = (accepted: boolean) => {
    setDecision(accepted ? "accepted" : "ignored");
    addDecision(food.id, food.name, food.isHealthy ? true : accepted, accepted);
    setShowFeedback(true);
  };

  if (showFeedback) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 p-8 text-center space-y-6 animate-in">
        <div className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center text-success animate-bounce">
          <Check size={48} strokeWidth={3} />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Smart move!</h1>
          <p className="text-slate-500">This improves your daily score.</p>
          <p className="text-sm text-slate-400">Small changes like this lead to better habits</p>
        </div>
        <button
          onClick={() => router.push("/")}
          className="w-full py-4 rounded-2xl bg-slate-900 dark:bg-slate-700 text-white font-bold shadow-lg active:scale-95 transition-transform"
        >
          Continue
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 animate-in">
      {/* Hero Header */}
      <div className={`p-8 pb-12 flex flex-col items-center relative overflow-hidden ${food.isHealthy ? 'bg-success/10' : 'bg-danger/10'}`}>
        <button 
          onClick={() => router.back()}
          className="absolute top-6 left-6 p-2 rounded-xl bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 active:scale-90 transition-transform z-10"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="relative w-48 h-48 rounded-full overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 mt-4">
          <Image src={food.image} alt={food.name} fill className="object-cover" />
        </div>

        <div className="mt-6 text-center space-y-2">
           <div className={`inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider ${food.isHealthy ? 'bg-success text-white' : 'bg-danger text-white'}`}>
            {food.isHealthy ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
            <span>{food.statusText}</span>
          </div>
          <h1 className="text-3xl font-black">{food.isHealthy ? "Good Choice" : "Not the Best Choice"}</h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-xs">{food.reason}</p>
        </div>
      </div>

      <div className="flex-1 p-6 space-y-8 bg-white dark:bg-slate-900 rounded-t-[40px] -mt-8 shadow-2xl">
        {food.isHealthy ? (
          <div className="space-y-6 pt-4">
            <div className="p-6 rounded-3xl bg-success/5 border border-success/10 space-y-2">
               <h3 className="font-bold text-success text-lg">Great work!</h3>
               <p className="text-slate-600 dark:text-slate-400">Nutrient-rich and balanced — great for your goals</p>
            </div>
            <button
              onClick={() => {
                addDecision(food.id, food.name, true, false);
                router.push("/");
              }}
              className="w-full py-4 rounded-2xl bg-success text-white font-bold shadow-lg shadow-success/20 active:scale-95 transition-transform"
            >
              Continue
            </button>
          </div>
        ) : (
          <div className="space-y-6 pt-4">
            <div className="space-y-4">
              <h2 className="text-lg font-black uppercase tracking-tight text-slate-400">Try This Instead</h2>
              <div className="p-6 rounded-3xl border-2 border-primary/20 bg-primary/5 flex items-center justify-between group">
                <div className="space-y-1">
                  <div className="text-xl font-black text-primary">{food.suggestion?.name}</div>
                  <div className="text-sm text-slate-500 leading-tight">{food.suggestion?.benefit}</div>
                </div>
                <div className="p-3 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20">
                  <ArrowRight size={20} />
                </div>
              </div>
            </div>

            <div className="flex flex-col space-y-3">
              <button
                onClick={() => handleDecision(true)}
                className="w-full py-4 rounded-2xl bg-primary text-white font-bold shadow-lg shadow-primary/20 flex items-center justify-center space-x-2 active:scale-95 transition-transform"
              >
                <Check size={20} strokeWidth={3} />
                <span>Accept Better Option</span>
              </button>
              <button
                onClick={() => handleDecision(false)}
                className="w-full py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold flex items-center justify-center space-x-2 active:scale-95 transition-transform"
              >
                <X size={20} strokeWidth={3} />
                <span>Ignore for Now</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
