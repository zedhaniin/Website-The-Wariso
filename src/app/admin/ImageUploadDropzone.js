"use client";

import { useState, useEffect, useRef } from "react";
import { Camera, Loader2, UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ImageUploadDropzone({
  name = "photo",
  defaultValue = "",
  label = "Foto / Gambar",
  folder = "the-wariso",
  onUploadingChange,
}) {
  const [imageUrl, setImageUrl] = useState(defaultValue);
  const [localPreview, setLocalPreview] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    setImageUrl(defaultValue || "");
    setLocalPreview("");
    setUploadError("");
  }, [defaultValue]);

  useEffect(() => {
    return () => {
      if (localPreview) {
        URL.revokeObjectURL(localPreview);
      }
    };
  }, [localPreview]);

  const setUploadingState = (uploading) => {
    setIsUploading(uploading);
    if (typeof onUploadingChange === "function") {
      onUploadingChange(uploading);
    }
  };

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setUploadError("File harus berupa gambar (JPG, PNG, WEBP, dll).");
      return;
    }

    setUploadError("");
    const objectUrl = URL.createObjectURL(file);
    setLocalPreview(objectUrl);
    setUploadingState(true);

    try {
      const signRes = await fetch("/api/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder }),
      });

      if (!signRes.ok) {
        const errBody = await signRes.json().catch(() => ({}));
        throw new Error(errBody.error || "Gagal mendapatkan izin upload Cloudinary.");
      }

      const { signature, timestamp, cloudName, apiKey, folder: signedFolder } =
        await signRes.json();

      const uploadData = new FormData();
      uploadData.append("file", file);
      uploadData.append("api_key", apiKey);
      uploadData.append("timestamp", String(timestamp));
      uploadData.append("signature", signature);
      uploadData.append("folder", signedFolder);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: uploadData,
        }
      );

      if (!uploadRes.ok) {
        const errBody = await uploadRes.json().catch(() => ({}));
        throw new Error(errBody?.error?.message || "Upload ke Cloudinary gagal.");
      }

      const result = await uploadRes.json();
      setImageUrl(result.secure_url);
      setLocalPreview("");
    } catch (err) {
      setUploadError(err.message || "Terjadi kesalahan saat mengunggah gambar.");
      setLocalPreview("");
    } finally {
      setUploadingState(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const displaySrc = localPreview || imageUrl;

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
        {label}
      </label>

      {/* Hidden Input to store Cloudinary / Image URL for Server Actions */}
      <input type="hidden" name={name} value={imageUrl} />

      {/* Glassmorphic Drag & Drop Box */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => !isUploading && inputRef.current?.click()}
        className={cn(
          "group relative flex min-h-[160px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed bg-white/[0.03] backdrop-blur-xl transition-all duration-300",
          isDragging
            ? "border-[#ff2a54] bg-[#ff2a54]/10"
            : "border-white/15 hover:border-white/30 hover:bg-white/[0.05]"
        )}
      >
        <input
          ref={inputRef}
          id={`file-input-${name}-${folder}`}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleInputChange}
        />

        {displaySrc ? (
          <div className="relative h-48 w-full">
            <img
              src={displaySrc}
              alt="Preview"
              className="h-full w-full object-cover"
            />
            <div
              className={cn(
                "absolute inset-0 flex items-center justify-center gap-2 bg-black/65 text-sm font-semibold text-white backdrop-blur-xs transition-opacity duration-300",
                isUploading ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )}
            >
              {isUploading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#ff4d70]" />
                  <span>Mengunggah ke Cloudinary...</span>
                </>
              ) : (
                <>
                  <Camera className="h-4 w-4 text-[#ff4d70]" />
                  <span>Klik atau drag foto ke sini untuk mengganti</span>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 p-6 text-center text-zinc-400">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#ff4d70]">
              {isUploading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <UploadCloud className="h-5 w-5" />
              )}
            </div>
            <p className="text-sm font-semibold text-white">
              {isUploading
                ? "Mengunggah ke Cloudinary..."
                : "Drag & Drop foto ke sini"}
            </p>
            <p className="text-xs text-zinc-400">
              atau{" "}
              <span className="font-semibold text-[#ff4d70] underline">
                klik untuk pilih file
              </span>
            </p>
          </div>
        )}
      </div>

      {uploadError && (
        <p className="text-xs font-medium text-red-400">{uploadError}</p>
      )}

      {/* Paste URL Option */}
      <input
        type="text"
        placeholder="Atau paste URL Foto (misal: https://res.cloudinary.com/...)"
        value={imageUrl}
        onChange={(e) => {
          setLocalPreview("");
          setImageUrl(e.target.value);
        }}
        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 backdrop-blur-md outline-none transition focus:border-[#ff2a54]/60 focus:bg-white/[0.08]"
      />
    </div>
  );
}
