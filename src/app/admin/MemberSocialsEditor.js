"use client";

import { useEffect, useState } from "react";
import { Plus, Share2, Trash2 } from "lucide-react";

const PLATFORM_OPTIONS = [
  { key: "instagram", label: "Instagram", placeholder: "@username atau https://instagram.com/..." },
  { key: "tiktok", label: "TikTok", placeholder: "@username atau https://tiktok.com/@..." },
  { key: "youtube", label: "YouTube", placeholder: "https://youtube.com/@..." },
  { key: "spotify", label: "Spotify", placeholder: "https://open.spotify.com/..." },
  { key: "x", label: "X / Twitter", placeholder: "@username atau https://x.com/..." },
  { key: "threads", label: "Threads", placeholder: "@username atau https://threads.net/@..." },
  { key: "website", label: "Website / Lainnya", placeholder: "https://..." },
];

function parseInitialSocials(raw) {
  let obj = {};
  try {
    obj = typeof raw === "string" ? JSON.parse(raw) : raw || {};
  } catch {
    obj = {};
  }

  const ig = obj.instagram || "";
  const tt = obj.tiktok || "";
  const extras = Object.entries(obj)
    .filter(([k, v]) => k !== "instagram" && k !== "tiktok" && v)
    .map(([k, v]) => ({ platform: k, value: String(v) }));

  return { ig, tt, extras };
}

export default function MemberSocialsEditor({ name = "social_links", defaultValue = "" }) {
  const initial = parseInitialSocials(defaultValue);
  const [ig, setIg] = useState(initial.ig);
  const [tt, setTt] = useState(initial.tt);
  const [extras, setExtras] = useState(initial.extras);

  useEffect(() => {
    const next = parseInitialSocials(defaultValue);
    setIg(next.ig);
    setTt(next.tt);
    setExtras(next.extras);
  }, [defaultValue]);

  const serialized = (() => {
    const out = { instagram: ig.trim(), tiktok: tt.trim() };
    for (const item of extras) {
      const key = item.platform?.trim();
      const val = item.value?.trim();
      if (key && val) {
        out[key] = val;
      }
    }
    return JSON.stringify(out);
  })();

  const addExtra = () => {
    const used = new Set(["instagram", "tiktok", ...extras.map((e) => e.platform)]);
    const nextDefault =
      PLATFORM_OPTIONS.find((p) => !used.has(p.key))?.key || "youtube";
    setExtras((prev) => [...prev, { platform: nextDefault, value: "" }]);
  };

  const updateExtra = (idx, field, val) => {
    setExtras((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: val } : item))
    );
  };

  const removeExtra = (idx) => {
    setExtras((prev) => prev.filter((_, i) => i !== idx));
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5 text-sm text-white placeholder-zinc-500 backdrop-blur-md outline-none transition focus:border-[#ff2a54]/60 focus:bg-white/[0.08]";

  return (
    <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5">
      <input type="hidden" name={name} value={serialized} />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Share2 className="h-4 w-4 text-[#ff4d70]" />
          <span className="text-xs font-semibold tracking-wider text-zinc-200 uppercase">
            Media Sosial
          </span>
        </div>
        <button
          type="button"
          onClick={addExtra}
          className="inline-flex items-center gap-1 rounded-full border border-[#ff2a54]/40 bg-[#ff2a54]/15 px-3 py-1 text-[11px] font-semibold text-[#ff8fa3] transition hover:bg-[#ff2a54] hover:text-white"
        >
          <Plus className="h-3 w-3" /> Tambah Medsos Lainnya
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
            Instagram (Opsional)
          </label>
          <input
            type="text"
            value={ig}
            onChange={(e) => setIg(e.target.value)}
            className={inputClass}
            placeholder="@aziz_wariso atau https://instagram.com/..."
          />
        </div>
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
            TikTok (Opsional)
          </label>
          <input
            type="text"
            value={tt}
            onChange={(e) => setTt(e.target.value)}
            className={inputClass}
            placeholder="@aziz_wariso atau https://tiktok.com/@..."
          />
        </div>
      </div>

      {extras.length > 0 && (
        <div className="space-y-2.5 border-t border-white/10 pt-3">
          {extras.map((item, idx) => {
            const preset = PLATFORM_OPTIONS.find((p) => p.key === item.platform);
            return (
              <div
                key={idx}
                className="grid items-center gap-2.5 sm:grid-cols-12"
              >
                <div className="sm:col-span-4">
                  <select
                    value={preset ? item.platform : "website"}
                    onChange={(e) => updateExtra(idx, "platform", e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#121218] px-3 py-2.5 text-xs font-medium text-white outline-none focus:border-[#ff2a54]/60"
                  >
                    {PLATFORM_OPTIONS.filter(
                      (p) => p.key !== "instagram" && p.key !== "tiktok"
                    ).map((p) => (
                      <option key={p.key} value={p.key}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-7">
                  <input
                    type="text"
                    value={item.value}
                    onChange={(e) => updateExtra(idx, "value", e.target.value)}
                    placeholder={preset?.placeholder || "Link atau @username..."}
                    className={inputClass}
                  />
                </div>

                <div className="flex justify-end sm:col-span-1">
                  <button
                    type="button"
                    onClick={() => removeExtra(idx)}
                    title="Hapus medsos"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-red-500/25 bg-red-500/10 text-red-300 transition hover:bg-red-500 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
