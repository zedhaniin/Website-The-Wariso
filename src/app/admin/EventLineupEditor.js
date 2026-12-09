"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, Plus, Trash2, UploadCloud, Users } from "lucide-react";
import { cn } from "@/lib/utils";

function parseInitialLineup(defaultValue) {
  if (!defaultValue) return [];
  if (Array.isArray(defaultValue)) return defaultValue;
  try {
    const parsed = JSON.parse(defaultValue);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function EventLineupEditor({
  name = "lineup",
  defaultValue = "",
  availableMembers = [],
  onUploadingChange,
}) {
  const [items, setItems] = useState(() => parseInitialLineup(defaultValue));
  const [uploadingIdx, setUploadingIdx] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setItems(parseInitialLineup(defaultValue));
    setErrorMsg("");
  }, [defaultValue]);

  const toggleMember = (m) => {
    const exists = items.some(
      (item) =>
        (item.id && item.id === m.id) ||
        item.name?.toLowerCase() === m.name?.toLowerCase()
    );
    if (exists) {
      setItems((prev) =>
        prev.filter(
          (item) =>
            !(
              (item.id && item.id === m.id) ||
              item.name?.toLowerCase() === m.name?.toLowerCase()
            )
        )
      );
    } else {
      setItems((prev) => [
        ...prev,
        {
          id: m.id,
          name: m.name,
          role: m.role,
          photo_url: m.photo_url || "/images/wariso.jpeg",
        },
      ]);
    }
  };

  const addAllMembers = () => {
    setItems((prev) => {
      const next = [...prev];
      for (const m of availableMembers) {
        const exists = next.some(
          (item) =>
            (item.id && item.id === m.id) ||
            item.name?.toLowerCase() === m.name?.toLowerCase()
        );
        if (!exists) {
          next.push({
            id: m.id,
            name: m.name,
            role: m.role,
            photo_url: m.photo_url || "/images/wariso.jpeg",
          });
        }
      }
      return next;
    });
  };

  const addManualMember = () => {
    setItems((prev) => [
      ...prev,
      { name: "", role: "", photo_url: "" },
    ]);
  };

  const updateItem = (idx, field, value) => {
    setItems((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
    );
  };

  const removeItem = (idx) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const handlePhotoUpload = async (idx, file) => {
    if (!file || !file.type.startsWith("image/")) {
      setErrorMsg("File foto lineup harus berupa gambar.");
      return;
    }
    setErrorMsg("");
    setUploadingIdx(idx);
    onUploadingChange?.(true);

    try {
      const signRes = await fetch("/api/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder: "the-wariso/events" }),
      });
      if (!signRes.ok) throw new Error("Gagal mendapatkan izin upload Cloudinary.");

      const { signature, timestamp, cloudName, apiKey, folder } =
        await signRes.json();

      const fd = new FormData();
      fd.append("file", file);
      fd.append("api_key", apiKey);
      fd.append("timestamp", String(timestamp));
      fd.append("signature", signature);
      fd.append("folder", folder);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        { method: "POST", body: fd }
      );
      if (!uploadRes.ok) throw new Error("Upload foto lineup gagal.");
      const data = await uploadRes.json();
      updateItem(idx, "photo_url", data.secure_url);
    } catch (err) {
      setErrorMsg(err.message || "Gagal mengunggah foto.");
    } finally {
      setUploadingIdx(null);
      onUploadingChange?.(false);
    }
  };

  return (
    <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5">
      <input type="hidden" name={name} value={JSON.stringify(items)} />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-[#ff4d70]" />
          <label className="text-xs font-semibold tracking-wider text-zinc-200 uppercase">
            Lineup Panggung ({items.length})
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          {availableMembers.length > 0 && (
            <button
              type="button"
              onClick={addAllMembers}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-zinc-200 transition hover:border-white/30 hover:bg-white/10"
            >
              + Pilih Semua Member
            </button>
          )}
          <button
            type="button"
            onClick={addManualMember}
            className="inline-flex items-center gap-1 rounded-full border border-[#ff2a54]/40 bg-[#ff2a54]/15 px-3 py-1 text-[11px] font-semibold text-[#ff8fa3] transition hover:bg-[#ff2a54] hover:text-white"
          >
            <Plus className="h-3 w-3" /> Tambah Manual
          </button>
        </div>
      </div>

      {/* Quick toggle existing members */}
      {availableMembers.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {availableMembers.map((m) => {
            const active = items.some(
              (item) =>
                (item.id && item.id === m.id) ||
                item.name?.toLowerCase() === m.name?.toLowerCase()
            );
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => toggleMember(m)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition",
                  active
                    ? "border-[#ff2a54]/60 bg-[#ff2a54]/20 text-white"
                    : "border-white/10 bg-white/[0.04] text-zinc-400 hover:border-white/25 hover:text-white"
                )}
              >
                <img
                  src={m.photo_url || "/images/wariso.jpeg"}
                  alt={m.name}
                  className="h-5 w-5 rounded-full object-cover"
                />
                <span>{m.name}</span>
                {active && <Check className="h-3.5 w-3.5 text-[#ff4d70]" />}
              </button>
            );
          })}
        </div>
      )}

      {errorMsg && <p className="text-xs text-red-400">{errorMsg}</p>}

      {/* Editable lineup rows (allows per-event role & photo override) */}
      {items.length > 0 ? (
        <div className="space-y-2.5 pt-1">
          {items.map((item, idx) => (
            <div
              key={`${item.id ?? "custom"}-${idx}`}
              className="grid items-center gap-3 rounded-xl border border-white/10 bg-black/30 p-3 sm:grid-cols-12"
            >
              {/* Photo thumb + upload trigger */}
              <div className="flex items-center gap-3 sm:col-span-3">
                <label className="group relative h-12 w-12 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-white/5">
                  {item.photo_url ? (
                    <img
                      src={item.photo_url}
                      alt={item.name || "Lineup"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-zinc-500">
                      <UploadCloud className="h-4 w-4" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "absolute inset-0 flex items-center justify-center bg-black/65 transition-opacity",
                      uploadingIdx === idx
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    )}
                  >
                    {uploadingIdx === idx ? (
                      <Loader2 className="h-4 w-4 animate-spin text-[#ff4d70]" />
                    ) : (
                      <UploadCloud className="h-3.5 w-3.5 text-white" />
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handlePhotoUpload(idx, e.target.files[0]);
                      }
                    }}
                  />
                </label>

                <input
                  type="text"
                  placeholder="Nama"
                  value={item.name}
                  onChange={(e) => updateItem(idx, "name", e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-[#ff2a54]/60"
                />
              </div>

              {/* Role at this event */}
              <div className="sm:col-span-4">
                <input
                  type="text"
                  placeholder="Role saat pentas (misal: Vocalist)"
                  value={item.role}
                  onChange={(e) => updateItem(idx, "role", e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-[#ff2a54]/60"
                />
              </div>

              {/* Photo URL fallback */}
              <div className="sm:col-span-4">
                <input
                  type="text"
                  placeholder="URL foto (opsional)"
                  value={item.photo_url || ""}
                  onChange={(e) => updateItem(idx, "photo_url", e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-300 placeholder-zinc-500 outline-none focus:border-[#ff2a54]/60"
                />
              </div>

              <div className="flex justify-end sm:col-span-1">
                <button
                  type="button"
                  onClick={() => removeItem(idx)}
                  title="Hapus dari lineup"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-500/25 bg-red-500/10 text-red-300 transition hover:bg-red-500 hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-zinc-500">
          Belum ada lineup dipilih untuk event ini (akan memakai lineup utama secara default jika dikosongkan).
        </p>
      )}
    </div>
  );
}
