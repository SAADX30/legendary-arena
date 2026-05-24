"use client";

import { useState, useTransition } from "react";
import { updateProfileAction } from "@/lib/arena-actions";

const TITLE_OPTIONS = [
  "Rookie",
  "Veteran",
  "Eternal Champion",
  "Void Stalker",
  "Blade of Neon",
  "Shadow Walker",
  "Sky Reaver",
  "Spellslinger",
  "Iron Phoenix",
];

export function ProfileEditForm({
  initialBio,
  initialTitle,
}: {
  initialBio: string;
  initialTitle: string;
}) {
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  function onSubmit(formData: FormData) {
    setMsg(null);
    startTransition(async () => {
      const r = await updateProfileAction(formData);
      if (r.ok) setMsg({ ok: true, text: r.message });
      else setMsg({ ok: false, text: r.error });
    });
  }

  return (
    <form action={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-xs font-mono uppercase tracking-widest text-white/60 mb-2">
          Title
        </label>
        <select id="title" name="title" defaultValue={initialTitle} className="input-field">
          {TITLE_OPTIONS.map((t) => (
            <option key={t} value={t} className="bg-black">
              {t}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="bio" className="block text-xs font-mono uppercase tracking-widest text-white/60 mb-2">
          Bio
        </label>
        <textarea
          id="bio"
          name="bio"
          defaultValue={initialBio}
          rows={3}
          maxLength={200}
          placeholder="A short legend about yourself..."
          className="input-field resize-none"
        />
      </div>
      <div className="flex items-center gap-3">
        <button type="submit" disabled={pending} className="btn-primary px-6 py-2.5 disabled:opacity-60">
          {pending ? "Saving..." : "Save profile"}
        </button>
        {msg && (
          <p
            className={`text-xs px-3 py-1.5 rounded-full border ${
              msg.ok ? "text-emerald-300 border-emerald-400/30 bg-emerald-400/5" : "text-rose-400 border-rose-500/30 bg-rose-500/5"
            }`}
          >
            {msg.text}
          </p>
        )}
      </div>
    </form>
  );
}
