"use client";

import { useState } from "react";

const NOTIFICATIONS = [
  { id: "n1", title: "Tournament starts in 2h", body: "Cyber Cup VIII Semi-Finals · You have prediction picks pending.", emoji: "🏆", accent: "text-gold" },
  { id: "n2", title: "Quest complete", body: "First Blood — claim your +500 XP.", emoji: "⚔️", accent: "text-cyan" },
  { id: "n3", title: "Squad invite", body: "PixelWolf invited you to their party.", emoji: "🐺", accent: "text-magenta" },
  { id: "n4", title: "New Mythic drop", body: "Void Reaper skin is now in the Store.", emoji: "💀", accent: "text-violet" },
];

export function NotificationsButton() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Notifications"
        onClick={() => setOpen((v) => !v)}
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] hover:border-cyan/50 transition-colors"
      >
        <span className="text-lg">🔔</span>
        <span className="absolute -top-1 -right-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-magenta text-[10px] font-bold text-white px-1">
          {NOTIFICATIONS.length}
        </span>
      </button>
      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-white/10 bg-black/95 backdrop-blur-xl shadow-2xl z-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
              <p className="font-display text-sm font-bold tracking-wider uppercase">Notifications</p>
              <span className="text-[10px] font-mono text-white/40">{NOTIFICATIONS.length} new</span>
            </div>
            <ul className="max-h-96 overflow-y-auto">
              {NOTIFICATIONS.map((n) => (
                <li key={n.id} className="px-4 py-3 border-b border-white/5 hover:bg-white/[0.03] cursor-pointer">
                  <div className="flex items-start gap-3">
                    <span className={`text-xl ${n.accent}`}>{n.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{n.title}</p>
                      <p className="text-xs text-white/50 mt-0.5">{n.body}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="px-4 py-2.5 border-t border-white/5 text-center">
              <button className="text-xs text-cyan hover:underline" onClick={() => setOpen(false)}>
                Mark all as read
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
