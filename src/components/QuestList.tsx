"use client";

import { useState, useTransition } from "react";
import { claimQuestAction } from "@/lib/arena-actions";
import type { Quest } from "@/lib/games";

export function QuestList({ quests }: { quests: Quest[] }) {
  const [pending, startTransition] = useTransition();
  const [claimed, setClaimed] = useState<Record<string, true>>({});
  const [activeQuest, setActiveQuest] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  function claim(q: Quest) {
    setActiveQuest(q.id);
    setToast(null);
    startTransition(async () => {
      const xp = parseInt(q.reward.match(/\+(\d+)\s*XP/)?.[1] ?? "0", 10);
      const r = await claimQuestAction(q.title, xp, 100);
      if (r.ok) {
        setClaimed((c) => ({ ...c, [q.id]: true }));
        setToast(r.message);
      } else {
        setToast(r.error);
      }
      setActiveQuest(null);
      setTimeout(() => setToast(null), 4000);
    });
  }

  return (
    <>
      <ul className="space-y-3">
        {quests.map((q) => {
          const pct = (q.progress / q.total) * 100;
          const done = q.progress >= q.total;
          const isClaimed = claimed[q.id];
          return (
            <li
              key={q.id}
              className={`flex items-center gap-4 rounded-xl border p-4 transition ${
                isClaimed
                  ? "border-violet/30 bg-violet/5 opacity-60"
                  : done
                  ? "border-emerald-400/30 bg-emerald-400/5"
                  : "border-white/5 bg-white/[0.02]"
              }`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-medium">{q.title}</p>
                  {done && !isClaimed && (
                    <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300">
                      ✓ Ready
                    </span>
                  )}
                  {isClaimed && (
                    <span className="text-[10px] font-mono uppercase tracking-widest text-violet">
                      Claimed
                    </span>
                  )}
                </div>
                <p className="text-xs text-white/50 mt-0.5">{q.description}</p>
                <div className="mt-3 h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan via-violet to-magenta"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
              <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                <p className="text-xs font-mono text-white/40">
                  {q.progress}/{q.total}
                </p>
                <p className="text-xs font-semibold text-gold">{q.reward}</p>
                {done && !isClaimed && (
                  <button
                    onClick={() => claim(q)}
                    disabled={pending && activeQuest === q.id}
                    className="text-[11px] font-mono uppercase tracking-wider rounded-full border border-cyan/50 bg-cyan/10 hover:bg-cyan/20 text-cyan px-3 py-1 transition disabled:opacity-50"
                  >
                    {pending && activeQuest === q.id ? "Claiming..." : "Claim"}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl border border-cyan/50 bg-black/80 backdrop-blur px-4 py-3 text-sm shadow-lg shadow-cyan/20 animate-in fade-in slide-in-from-bottom-2">
          <span className="text-cyan">✓</span> {toast}
        </div>
      )}
    </>
  );
}
