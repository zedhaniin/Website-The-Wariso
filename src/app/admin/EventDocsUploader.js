"use client";

import { useEffect, useRef, useState } from "react";
import { Images, Loader2, Plus, UploadCloud, X } from "lucide-react";
import { cn } from "@/lib/utils";

function parseInitialDocs(defaultValue) {
  if (!defaultValue) return [];
  if (Array.isArray(defaultValue)) return defaultValue;
  try {
    const parsed = JSON.parse(defaultValue);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function EventDocsUploader({
  name = "documentation",
  defaultValue = "",
  onUploadingChange,
}) {
  const [urls, setUrls] = useState(() => parseInitialDocs(defaultValue));
  const [urlInput, setUrlInput] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    setUrls(parseInitialDocs(defaultValue));
    setErrorMsg("");
  }, [defaultValue]);

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) =>
      f.type.startsWith("image/")
    );
    if (files.length === 0) {
      setErrorMsg("Pilih file gambar (JPG, PNG, WEBP, dll).");
      return;
    }

    setErrorMsg("");
    setIsUploading(true);
    onUploadingChange?.(true);

    try {
      const signRes = await fetch("/api/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder: "the-wariso/events" }),
      });

      if (!signRes.ok) {
        throw new Error("Gagal mendapatkan izin upload Cloudinary.");
      }

      const { signature, timestamp, cloudName, apiKey, folder } =
        await signRes.json();

      const uploadedUrls = [];
      for (const file of files) {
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

        if (!uploadRes.ok) {
          throw new Error(`Gagal mengunggah ${file.name} ke Cloudinary.`);
        }

        const data = await uploadRes.json();
        uploadedUrls.push(data.secure_url);
      }

      setUrls((prev) => [...prev, ...uploadedUrls]);
    } catch (err) {
      setErrorMsg(err.message || "Gagal mengunggah foto dokumentasi.");
    } finally {
      setIsUploading(false);
      onUploadingChange?.(false);
    }
  };

  const addUrlManually = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setUrls((prev) => [...prev, trimmed]);
    setUrlInput("");
  };

  const removeUrl = (idx) => {
    setUrls((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5">
      <input type="hidden" name={name} value={JSON.stringify(urls)} />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Images className="h-4 w-4 text-[#ff4d70]" />
          <label className="text-xs font-semibold tracking-wider text-zinc-200 uppercase">
            Foto Dokumentasi Event ({urls.length})
          </label>
        </div>
        <span className="text-[11px] text-zinc-400">
          Bisa pilih banyak foto sekaligus
        </span>
      </div>

      {/* Multi-file Dropzone */}
      <div
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (e.dataTransfer.files?.length) handleFiles(e.dataTransfer.files);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onClick={() => !isUploading && fileInputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed p-5 text-center transition",
          isDragging
            ? "border-[#ff2a54] bg-[#ff2a54]/10"
            : "border-white/15 bg-black/25 hover:border-white/30 hover:bg-black/35"
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) {
              handleFiles(e.target.files);
              e.target.value = "";
            }
          }}
        />
        {isUploading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin text-[#ff4d70]" />
            <span className="text-xs font-semibold text-white">
              Mengunggah foto dokumentasi ke Cloudinary...
            </span>
          </>
        ) : (
          <>
            <UploadCloud className="h-5 w-5 text-[#ff4d70]" />
            <span className="text-xs font-semibold text-white">
              Drag &amp; Drop atau klik untuk upload foto dokumentasi
            </span>
          </>
        )}
      </div>

      {/* Paste URL manually */}
      <div className="flex gap-2">
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addUrlManually();
            }
          }}
          placeholder="Atau paste URL foto dokumentasi..."
          className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-[#ff2a54]/60"
        />
        <button
          type="button"
          onClick={addUrlManually}
          className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
        >
          <Plus className="h-3.5 w-3.5" />
          Tambah
        </button>
      </div>

      {errorMsg && <p className="text-xs text-red-400">{errorMsg}</p>}

      {/* Documentation Preview Grid */}
      {urls.length > 0 && (
        <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
          {urls.map((url, idx) => (
            <div
              key={`${url}-${idx}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/12 bg-black/40"
            >
              <img
                src={url}
                alt={`Dokumentasi ${idx + 1}`}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-1.5 left-1.5 rounded-md bg-black/65 px-1.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                #{idx + 1}
              </span>
              <button
                type="button"
                onClick={() => removeUrl(idx)}
                title="Hapus foto ini"
                className="absolute top-1.5 right-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white opacity-90 transition hover:bg-red-500"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
