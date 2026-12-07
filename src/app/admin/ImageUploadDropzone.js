"use client";

import { useState, useEffect, useRef } from "react";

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
    <div className="form-group">
      <label>{label}</label>

      {/* Hidden Input to store Cloudinary / Image URL for Server Actions */}
      <input type="hidden" name={name} value={imageUrl} />

      {/* Interactive Drag & Drop Box */}
      <div
        className={`dropzone-box ${isDragging ? "dragging" : ""}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => !isUploading && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          id={`file-input-${name}-${folder}`}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleInputChange}
        />

        {displaySrc ? (
          <div className="dropzone-preview">
            <img src={displaySrc} alt="Preview" />
            <div
              className="dropzone-overlay"
              style={isUploading ? { opacity: 1 } : undefined}
            >
              <span>
                {isUploading
                  ? "⏳ Mengunggah ke Cloudinary..."
                  : "📷 Klik / Drag foto di sini untuk mengganti"}
              </span>
            </div>
          </div>
        ) : (
          <div className="dropzone-placeholder">
            <div className="dropzone-icon">{isUploading ? "⏳" : "📁"}</div>
            <strong>
              {isUploading ? "Mengunggah ke Cloudinary..." : "Drag & Drop foto ke sini"}
            </strong>
            <span>
              atau <span className="browse-text">klik untuk pilih foto dari File Explorer</span>
            </span>
          </div>
        )}
      </div>

      {uploadError && (
        <p style={{ color: "#ff4d4d", fontSize: "0.85rem", marginTop: "0.4rem" }}>
          {uploadError}
        </p>
      )}

      {/* Paste URL Option */}
      <div style={{ marginTop: "0.5rem" }}>
        <input
          type="text"
          className="admin-input"
          placeholder="Atau paste URL Foto (misal: https://res.cloudinary.com/...)"
          value={imageUrl}
          onChange={(e) => {
            setLocalPreview("");
            setImageUrl(e.target.value);
          }}
          style={{ fontSize: "0.85rem", padding: "0.6rem 0.9rem" }}
        />
      </div>
    </div>
  );
}
