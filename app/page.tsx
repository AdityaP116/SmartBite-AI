"use client";

import Link from "next/link";
import { useHistory } from "@/hooks/useHistory";
import { Utensils, BarChart2, ChevronRight, AlertCircle, CheckCircle } from "lucide-react";

export default function Home() {
  const { stats } = useHistory();

  return (
    <div className="flex flex-col flex-1 p-6 space-y-8">
      {/* Header */}
      <div className="space-y-2 text-center pt-8">
        <h1 className="text-3xl font-bold tracking-tight text-primary">SmartBite AI</h1>
        <p className="text-xl font-semibold leading-tight">
          Make Better Food Decisions — Instantly
        </p>
        <p className="text-slate-500 dark:text-slate-400">
          We analyze your choices and suggest smarter alternatives in seconds.
        </p>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-1 gap-4">
        <Link 
          href="/scan"
          className="flex items-center justify-between p-6 rounded-3xl bg-primary text-white shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-[0.98]"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-2xl">
              <Utensils size={32} />
            </div>
            <div className="text-left">
              <div className="text-lg font-bold">Scan Food</div>
              <div className="text-sm opacity-90">Analyze what you eat</div>
            </div>
          </div>
          <ChevronRight />
        </Link>

        <Link 
          href="/insights"
          className="flex items-center justify-between p-6 rounded-3xl glass shadow-sm hover:scale-[1.02] transition-transform active:scale-[0.98]"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-primary/10 rounded-2xl text-primary">
              <BarChart2 size={32} />
            </div>
            <div className="text-left">
              <div className="text-lg font-bold">View Insights</div>
              <div className="text-sm text-slate-500">Track your progress</div>
            </div>
          </div>
          <ChevronRight className="text-slate-400" />
        </Link>
      </div>

      {/* Recent Choices section */}
      <div className="flex-1 space-y-4">
        <h2 className="text-lg font-bold px-1">Your Recent Choices</h2>
        
        {stats.recent.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border-2 border-dashed border-slate-200 dark:border-slate-700 text-center space-y-3">
            <div className="p-4 bg-white dark:bg-slate-800 rounded-full shadow-sm">
              <AlertCircle className="text-slate-300" size={32} />
            </div>
            <div>
              <p className="font-medium text-slate-500">No decisions yet.</p>
              <p className="text-sm text-slate-400">Start by scanning your food.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {stats.recent.map((item) => (
              <div 
                key={item.id}
                className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm"
              >
                <div className="flex items-center space-x-3">
                  {item.isHealthy ? (
                    <CheckCircle className="text-success" size={24} />
                  ) : (
                    <AlertCircle className="text-danger" size={24} />
                  )}
                  <div>
                    <div className="font-bold">{item.name}</div>
                    <div className="text-xs text-slate-400">
                      {item.isHealthy ? "Healthy Choice" : item.accepted ? "Switched to Healthy" : "Ignored Warning"}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-300">
                   {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
